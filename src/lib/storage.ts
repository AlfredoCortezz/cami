import { DEFAULT_CONFIG, type SiteConfig, type MemoryDay } from "./config";

const DB_NAME = "cami-recuerdos";
const STORE_NAME = "state";
const STORAGE_KEY = "cami-recuerdos-v1";

export type StoredState = { config: SiteConfig };

async function getDb() {
  const { openDB } = await import("idb");
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
    },
  });
}

async function idbGet<T>(key: string): Promise<T | undefined> {
  const db = await getDb();
  return db.get(STORE_NAME, key) as Promise<T | undefined>;
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  const db = await getDb();
  await db.put(STORE_NAME, value, key);
}

function mergeDays(defaultDays: MemoryDay[], savedDays: MemoryDay[] | undefined): MemoryDay[] {
  const savedById = new Map((savedDays ?? []).map((d) => [d.id, d]));
  const merged = defaultDays.map((d) => {
    const s = savedById.get(d.id);
    if (!s) return d;
    return {
      ...d,
      ...s,
      defaultPhoto: d.defaultPhoto,
      day: d.day,
      id: d.id,
      theme: d.theme,
      // always take canonical content/music/game from config to avoid stale/wrong data
      message: d.message,
      slowMessage: d.slowMessage,
      teaser: d.teaser,
      spotifyUrl: d.spotifyUrl,
      spotifyTrackId: d.spotifyTrackId,
      songTitle: d.songTitle,
      songArtist: d.songArtist,
      chorusStart: d.chorusStart,
      game: d.game,
      // Keep explicitly uploaded images, but replace stale bundled paths with current defaults.
      photo: s.photo?.startsWith("data:") ? s.photo : d.photo,
    };
  });
  const defaultIds = new Set(defaultDays.map((d) => d.id));
  const extras = (savedDays ?? []).filter((d) => !defaultIds.has(d.id));
  return [...merged, ...extras].sort((a, b) => a.day - b.day);
}

export function mergeConfig(saved: SiteConfig | undefined): SiteConfig {
  if (!saved) return DEFAULT_CONFIG;
  return {
    ...DEFAULT_CONFIG,
    ...saved,
    // canonical content fields
    finalMessage: DEFAULT_CONFIG.finalMessage,
    finalAdventure: DEFAULT_CONFIG.finalAdventure,
    timezone: DEFAULT_CONFIG.timezone,
    startDate: DEFAULT_CONFIG.startDate,
    endDate: DEFAULT_CONFIG.endDate,
    days: mergeDays(DEFAULT_CONFIG.days, saved.days),
  };
}

export async function loadState(): Promise<SiteConfig> {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const stored = await idbGet<StoredState>(STORAGE_KEY);
    return mergeConfig(stored?.config);
  } catch {
    return DEFAULT_CONFIG;
  }
}

export async function saveState(config: SiteConfig): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    await idbSet(STORAGE_KEY, { config });
  } catch {
    // ignore persistence errors (private mode/quota); UI still works in-memory
  }
}

export async function resetState(): Promise<SiteConfig> {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try { await idbSet(STORAGE_KEY, { config: DEFAULT_CONFIG }); } catch {}
  return DEFAULT_CONFIG;
}
