import { NextResponse } from "next/server";

type ITunesResult = { trackName?: string; artistName?: string; previewUrl?: string };
type DeezerResult = { title?: string; artist?: { name?: string }; preview?: string; album?: { title?: string } };

const MANUAL: Record<number, { q: string; artistMust: string[] }> = {
  1:  { q: "Me Gustas Natural Eladio Carrion Rels B", artistMust: ["eladio"] },
  2:  { q: "Dembow Danny Ocean", artistMust: ["danny"] },
  3:  { q: "Amor Amarillo Gustavo Cerati", artistMust: ["cerati"] },
  4:  { q: "Chinita Linda Alvaro Diaz", artistMust: ["alvaro"] },
  5:  { q: "LOVE Kendrick Lamar Zacari", artistMust: ["kendrick"] },
  6:  { q: "Otra Piel Gustavo Cerati", artistMust: ["cerati"] },
  7:  { q: "Persona Favorita Romeo Santos", artistMust: ["romeo", "jesse"] },
  8:  { q: "Reina Pepiada Alvaro Diaz", artistMust: ["alvaro"] },
  9:  { q: "Paseo Inmoral Gustavo Cerati", artistMust: ["cerati"] },
  10: { q: "My Kind of Woman Mac DeMarco", artistMust: ["mac", "demarco"] },
  11: { q: "1000CANCIONES Alvaro Diaz", artistMust: ["alvaro"] },
  12: { q: "Cuando Me Acerco a Ti Danny Ocean", artistMust: ["danny"] },
  13: { q: "Puente Gustavo Cerati", artistMust: ["cerati"] },
  14: { q: "Problemon Alvaro Diaz Rauw Alejandro", artistMust: ["alvaro"] },
  15: { q: "La Cosa Mas Bella Eros Ramazzotti", artistMust: ["eros"] },
  16: { q: "Yoko Alvaro Diaz", artistMust: ["alvaro"] },
  17: { q: "Y Solo Se Me Ocurre Amarte Alejandro Sanz", artistMust: ["sanz"] },
  18: { q: "Tan Enamorados CNCO", artistMust: ["cnco"] },
  19: { q: "Bendita Tu Luz Mana Juan Luis Guerra", artistMust: ["mana"] },
  20: { q: "Amarte Es un Placer Luis Miguel", artistMust: ["luis"] },
  21: { q: "Tuyo Mora", artistMust: ["mora"] },
  22: { q: "Committed Rauw Alejandro Pharrell Williams", artistMust: ["rauw"] },
  23: { q: "Congratulations Mac Miller Bilal", artistMust: ["mac", "miller"] },
  24: { q: "Bien o Mal Trueno", artistMust: ["trueno"] },
  25: { q: "Columbia Quevedo", artistMust: ["quevedo"] },
  26: { q: "Adan y Eva Paulo Londra", artistMust: ["paulo", "londra"] },
  27: { q: "ME JALO Fuerza Regida Grupo Frontera", artistMust: ["fuerza", "frontera"] },
  28: { q: "MARGIELA Omar Courtz", artistMust: ["omar", "courtz"] },
  29: { q: "Por Esos Ojos Fuerza Regida", artistMust: ["fuerza"] },
  30: { q: "Especial Eladio Carrion", artistMust: ["eladio"] },
  31: { q: "Zona de Promesas Gustavo Cerati", artistMust: ["cerati", "soda"] },
};

function norm(s: string) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9. ]+/g, " ").replace(/\s+/g, " ").trim();
}

function scoreTitle(track: string, wanted: string) {
  const t = norm(track); const w = norm(wanted);
  if (!t || !w) return 0;
  if (t === w) return 8;
  if (t.includes(w) || w.includes(t)) return 5;
  const wt = new Set(w.split(" ").filter(Boolean));
  let hit = 0; for (const tok of t.split(" ")) if (wt.has(tok)) hit++;
  return hit;
}

async function searchDeezer(title: string, artist: string, day: number): Promise<string> {
  const m = MANUAL[day];
  const q = m?.q || (title + " " + artist);
  const url = "https://api.deezer.com/search?q=" + encodeURIComponent(q) + "&limit=8";
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return "";
  const data = await res.json() as { data?: DeezerResult[] };
  const items = (data.data || []).filter((x) => x.preview);
  const wantTitle = norm(title);
  const artistMust = (m?.artistMust || artist.split(/[,/&]+/).map((s) => norm(s))).filter(Boolean);
  let best: DeezerResult | undefined;
  let bestScore = -1;
  for (const it of items) {
    const a = norm(it.artist?.name || "");
    const t = norm(it.title || "");
    const artistOk = artistMust.length === 0 || artistMust.some((tok) => a.includes(tok));
    const sc = (artistOk ? 10 : 0) + scoreTitle(t, wantTitle);
    if (sc > bestScore) { bestScore = sc; best = it; }
  }
  if (best && bestScore >= 8) return best.preview || "";
  // relaxed: artist match only
  const byArtist = items.find((it) => artistMust.some((tok) => norm(it.artist?.name || "").includes(tok)));
  return byArtist?.preview || "";
}

async function searchItunes(title: string, artist: string, day: number): Promise<string> {
  const m = MANUAL[day];
  const q = encodeURIComponent(m?.q || (title + " " + artist));
  const res = await fetch("https://itunes.apple.com/search?term=" + q + "&entity=song&limit=10", { cache: "no-store" });
  if (!res.ok) return "";
  const data = await res.json() as { results?: ITunesResult[] };
  const items = (data.results || []).filter((x) => x.previewUrl);
  const wantTitle = norm(title);
  const artistMust = (m?.artistMust || artist.split(/[,/&]+/).map((s) => norm(s))).filter(Boolean);
  let best: ITunesResult | undefined;
  let bestScore = -1;
  for (const it of items) {
    const a = norm(it.artistName || "");
    const t = norm(it.trackName || "");
    const artistOk = artistMust.length === 0 || artistMust.some((tok) => a.includes(tok));
    const sc = (artistOk ? 10 : 0) + scoreTitle(t, wantTitle);
    if (sc > bestScore) { bestScore = sc; best = it; }
  }
  if (best && bestScore >= 8) return best.previewUrl || "";
  const byArtist = items.find((it) => artistMust.some((tok) => norm(it.artistName || "").includes(tok)) && scoreTitle(it.trackName || "", wantTitle) >= 2);
  return byArtist?.previewUrl || "";
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") || "";
  const artist = searchParams.get("artist") || "";
  const day = Number(searchParams.get("day") || "0");
  if (!title) return NextResponse.json({ previewUrl: "" });

  // Try Deezer first (usually correct catalog), then iTunes
  try {
    const deezer = await searchDeezer(title, artist, day);
    if (deezer) return NextResponse.json({ previewUrl: deezer, source: "deezer" });
  } catch {}
  try {
    const it = await searchItunes(title, artist, day);
    if (it) return NextResponse.json({ previewUrl: it, source: "itunes" });
  } catch {}
  return NextResponse.json({ previewUrl: "" });
}
