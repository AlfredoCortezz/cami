export type DayTheme = "flowers" | "ballet" | "turtle" | "sushi" | "architecture" | "snoopy" | "wine" | "cheese" | "crown";

export type GameKind = "turtle" | "architecture" | "plans" | "helmet" | "flowers" | "sushi" | "ballet" | "snoopy";

export type MemoryDay = {
  id: string;
  day: number;
  dateLabel: string;
  /** Path under /public (e.g. /fotos/1.jpeg) or a data URL / blob URL set at runtime */
  photo: string | null;
  /** Original bundled photo path, used to restore defaults */
  defaultPhoto: string | null;
  /** Mensaje personalizado mostrado cuando la tarjeta está desbloqueada */
  message: string;
  /** Dedicatoria larga personalizada del recuerdo */
  slowMessage: string;
  /** Pista romántica para la tarjeta bloqueada (no revela el recuerdo) */
  teaser: string;
  theme: DayTheme;
  /** Spotify track URL (official) */
  spotifyUrl: string;
  /** Spotify track id for embed */
  spotifyTrackId: string;
  songTitle: string;
  songArtist: string;
  /** seconds to start playback in preview fallback (0 = from start) */
  chorusStart: number;
  /** iTunes/Apple preview URL (30s) for the exact track when available */
  previewUrl: string;
  /** Cover art URL */
  coverUrl: string;
  /** Personal label for the highlighted moment */
  highlightLabel: string;
  /** Suggested start second for the special moment */
  highlightStartSeconds: number;
  /** Whether the highlight timestamp was manually verified */
  highlightVerified: boolean;
  /** Short personal dedication for this song */
  musicDedication: string;
  accentColor: string;
  accentSoft: string;
  /** Config del minijuego para esta tarjeta */
  game: {
    character: GameKind;
    collectible: string;
    intro: string;
    winMessage: string;
    rewardHint: string;
  };
};

export type SiteConfig = {
  coupleNames: string;
  title: string;
  subtitle: string;
  heroPhrase: string;
  cta: string;
  footerNote: string;
  finalMessage: string;
  finalAdventure: string;
  letterTitle: string;
  letterText: string;
  startDate: string;
  endDate: string;
  timezone: string;
  days: MemoryDay[];
};

const photoDays: Record<number, { photo: string; message: string; teaser: string }> = {
  1: {
    photo: "/fotos/recuerdos/1.jpeg",
    message: "Mi Camilita pequeña ya tenía una ternura capaz de alegrar cualquier lugar. Si pudiera viajar a ese día, te daría un abrazo y te prometería cuidarte siempre.",
    teaser: "Una pequeñita muy especial guarda aquí una sonrisa para ti.",
  },
  2: {
    photo: "/fotos/recuerdos/2.jpeg",
    message: "Ver esta foto de los dos me recuerda lo afortunado que soy de compartir momentos contigo. A tu lado, hasta un instante sencillo se vuelve de mis favoritos.",
    teaser: "Una foto nuestra guarda un momento que me encanta revivir.",
  },
  3: {
    photo: "/fotos/recuerdos/3.jpeg",
    message: "Cuando miro a esa Cami chiquita, me dan ganas de protegerla de todo lo triste y recordarle lo muchísimo que merece ser querida.",
    teaser: "Un recuerdo de tu infancia espera con mucho cariño.",
  },
  4: {
    photo: "/fotos/recuerdos/4.jpeg",
    message: "Nuestra tortuguita también se ganó un lugarcito en esta historia. Me encanta que un recuerdo tan pequeño pueda sacarme una sonrisa y hacerme pensar en ti.",
    teaser: "Una tortuguita especial se asoma en este recuerdo.",
  },
  5: {
    photo: "/fotos/recuerdos/5.jpeg",
    message: "Mi Camilita de esta foto me despierta unas ganas enormes de abrazarla y decirle que siempre voy a estar aquí para cuidarla.",
    teaser: "La pequeña Cami tiene algo dulce que contarte.",
  },
  6: {
    photo: "/fotos/recuerdos/6.jpg",
    message: "Mi reina, verte en tu coronación me llena de orgullo. Brillabas con una elegancia única, pero para mí tu corazón siempre ha sido tu corona más bonita.",
    teaser: "La reina de esta historia brilla con luz propia.",
  },
  7: {
    photo: "/fotos/recuerdos/7.jpeg",
    message: "Qué linda eras de chiquita, mi Cami. Ojalá pudiera abrazar a esa niña y decirle que nunca tendrá que enfrentar sola lo que venga.",
    teaser: "Un abrazo para tu yo pequeñita te espera aquí.",
  },
  8: {
    photo: "/fotos/recuerdos/8.jpeg",
    message: "Esta versión pequeñita de ti me parece un tesoro. Si pudiera hablarle, le diría que su futuro está lleno de amor y que yo voy a cuidarla con todo mi corazón.",
    teaser: "Una pequeña Cami, un recuerdo enorme para mí.",
  },
  9: {
    photo: "/fotos/recuerdos/9.jpeg",
    message: "Tu carita de niña me enternece muchísimo. Me gustaría envolver a esa Camilita en un abrazo y recordarle que siempre merece sentirse segura y querida.",
    teaser: "Un recuerdo pequeñito que merece un abrazo grande.",
  },
  10: {
    photo: "/fotos/recuerdos/10.jpeg",
    message: "Qué bonito es encontrarnos en una foto y guardar este pedacito de nuestra historia. Ojalá sigamos llenando muchos álbumes con momentos así, juntitos.",
    teaser: "Hay un momento nuestro que quiero volver a mirar contigo.",
  },
  11: {
    photo: "/fotos/recuerdos/11.jpeg",
    message: "Mi Camilita niña tenía una luz que todavía acompaña a la mujer increíble que eres. Yo quiero estar cerquita para protegerla y verla brillar.",
    teaser: "La luz de tu infancia todavía brilla en esta foto.",
  },
  12: {
    photo: "/fotos/recuerdos/12.jpeg",
    message: "A esa niña de la foto le diría que puede seguir soñando tranquila: aquí estoy yo, feliz de acompañar a la mujer en la que se convirtió y de cuidarla mucho.",
    teaser: "Un sueño de tu niñez sigue vivo en esta imagen.",
  },
  13: {
    photo: "/fotos/recuerdos/13.jpeg",
    message: "Me encanta tener este recuerdo de los dos. Cada momento que compartimos se vuelve una pieza bonita de la vida que quiero seguir construyendo contigo.",
    teaser: "Un pedacito de nuestra historia quedó guardado aquí.",
  },
  14: {
    photo: "/fotos/recuerdos/14.jpeg",
    message: "Mi Camilita pequeñita, me dan ganas de aparecer en esta foto para tomarte de la mano y decirte que siempre voy a cuidarte con muchísimo amor.",
    teaser: "Una Cami pequeñita guarda una historia tierna.",
  },
  15: {
    photo: "/fotos/recuerdos/15.jpg",
    message: "En tu coronación estabas preciosa, mi reina. Me llena de orgullo verte alcanzar cosas tan lindas y quiero aplaudirte en cada sueño que todavía te falta cumplir.",
    teaser: "Un día de reina que merece aplausos y flores.",
  },
  16: {
    photo: "/fotos/recuerdos/16.jpeg",
    message: "Me encanta verte compartiendo y sonriendo con tus amigas. Qué suerte tener personas que celebran tu alegría y acompañan tantos momentos de tu vida.",
    teaser: "Una sonrisa compartida con tus amigas te espera aquí.",
  },
  17: {
    photo: "/fotos/recuerdos/17.jpeg",
    message: "Eras una niña preciosa, mi amor. Quiero que cada vez que mires esta foto recuerdes que esa pequeña merece toda la paciencia, el cariño y la protección del mundo.",
    teaser: "Un recuerdo de cuando eras una niña muy querida.",
  },
  18: {
    photo: "/fotos/recuerdos/18.jpeg",
    message: "Esta foto me deja conocer un poquito más a la niña que fuiste. Me nace cuidarla, agradecerle por crecer y querer tanto a la mujer que hoy tengo a mi lado.",
    teaser: "Una etapa de tu historia que guardo con ternura.",
  },
  19: {
    photo: "/fotos/recuerdos/19.jpeg",
    message: "A esa Camilita de la foto le mandaría un abrazo bien fuerte. Quiero que sepa que nunca tiene que dudar de lo valiosa que es ni de cuánto merece que la cuiden.",
    teaser: "Un abrazo imaginario viaja hasta tu infancia.",
  },
  20: {
    photo: "/fotos/recuerdos/20.jpeg",
    message: "Los dos en esta foto somos uno de mis recuerdos favoritos. Gracias por hacer que compartir la vida contigo se sienta tan cálido, tan nuestro y tan bonito.",
    teaser: "Una foto de los dos conserva algo que adoro.",
  },
  21: {
    photo: "/fotos/recuerdos/21.jpeg",
    message: "Mi pequeña Cami, cada recuerdo tuyo me hace imaginar cuántas cosas lindas merecías vivir. Hoy quiero darte todo el cariño y la calma que pueda.",
    teaser: "Tu yo pequeñita tiene otro recuerdo para compartir.",
  },
  22: {
    photo: "/fotos/recuerdos/22.jpeg",
    message: "Este instante juntos me recuerda que no necesito un plan enorme para ser feliz: me basta con tenerte cerca, compartir una sonrisa y seguir eligiéndonos.",
    teaser: "Un instante de los dos espera que lo revivamos.",
  },
  23: {
    photo: "/fotos/recuerdos/23.jpeg",
    message: "Me enternece pensar en ti de chiquita, con toda una vida por descubrir. Si pudiera, le diría a esa niña que aquí siempre tendrá un lugar seguro conmigo.",
    teaser: "Una niña llena de historias aparece en este recuerdo.",
  },
  24: {
    photo: "/fotos/recuerdos/24.jpeg",
    message: "Qué alegría compartir este recuerdo contigo. Estar juntos en esta foto me hace pensar en todo lo que hemos vivido y en los miles de momentos que aún nos esperan.",
    teaser: "Un recuerdo juntos abre la puerta a muchos más.",
  },
  25: {
    photo: "/fotos/recuerdos/25.jpg",
    message: "Mi reina, verte con tu corona me llena de admiración. Tu belleza deslumbra, pero lo que más me hace sentir orgulloso es la fuerza y bondad que llevas dentro.",
    teaser: "La reina Cami vuelve a brillar con su corona.",
  },
  26: {
    photo: "/fotos/recuerdos/26.jpeg",
    message: "Verte con tus amigas me alegra el corazón: mereces estar rodeada de gente que te quiera, te haga reír y celebre lo maravillosa que eres.",
    teaser: "Un recuerdo alegre junto a tus amigas quedó guardado.",
  },
  27: {
    photo: "/fotos/recuerdos/27.jpeg",
    message: "Me conmueve ver a mi Camilita de pequeña. Ojalá pueda regalarle siempre a esa niña los abrazos, la paciencia y el amor que merece.",
    teaser: "Un recuerdo de tu niñez que quiero cuidar mucho.",
  },
  28: {
    photo: "/fotos/recuerdos/28.jpeg",
    message: "Qué ganas de abrazar a esa niña tan linda y decirle que su historia importa. Cada etapa tuya me parece valiosa y quiero acompañarte con mucho cuidado.",
    teaser: "Tu historia de pequeña tiene un lugar en mi corazón.",
  },
  29: {
    photo: "/fotos/recuerdos/29.jpeg",
    message: "Mi amor, en esta foto veo a una Cami pequeñita a quien protegería con todo mi corazón. Gracias por dejarme querer cada parte de tu historia.",
    teaser: "Un retrato pequeño guarda mucho amor para ti.",
  },
  30: {
    photo: "/fotos/recuerdos/30.jpeg",
    message: "Esta foto de nosotros me recuerda cuánto te amo y lo feliz que me hace tenerte en mi vida. Quiero seguir creando recuerdos contigo, uno por uno.",
    teaser: "Un recuerdo de los dos, hecho para volver a sonreír.",
  },
  31: {
    photo: "/fotos/recuerdos/31.mp4",
    message: "Este video es demasiado especial para mí porque guarda un pedacito de nosotros que quiero atesorar siempre. Te amo muchísimo, mi Cami, y quiero compartir miles de años a tu lado, llenos de abrazos, risas y recuerdos juntos.",
    teaser: "El último recuerdo de diciembre es un video muy nuestro.",
  },
};

const slowReadMessages: Record<number, string> = {
  1: "Mi Camilita, al mirar esta foto imagino a esa niña descubriendo el mundo con toda su dulzura. Si pudiera visitarla, la abrazaría fuerte y le diría que siempre merece sentirse segura, querida y acompañada.",
  2: "Quiero guardar este instante de los dos como una pequeña prueba de lo bonito que es coincidir contigo. Ojalá la vida nos regale muchísimas fotos más, con nuevas historias y la misma alegría de estar juntitos.",
  3: "A tu versión pequeñita le diría que no tiene que hacerse grande de prisa: merece jugar, soñar y recibir todo el cariño del mundo. Hoy yo la abrazo con ternura desde aquí.",
  4: "Nuestra tortuguita tiene su propio lugar en este álbum y me hace sonreír cada vez que aparece. Qué lindo que hasta un recuerdo así pueda llevarme de vuelta a ti.",
  5: "Veo a mi Camilita niña y me nace cuidarla con todo el amor que tengo. Ojalá pudiera contarle que un día crecería para convertirse en una mujer admirable y muy amada.",
  6: "Tu coronación fue un momento precioso, mi reina. Me encanta verte brillar y celebrar cada paso que das; tu corona es hermosa, pero tu forma de ser es lo que más admiro.",
  7: "En esta foto hay una niña a quien quisiera proteger de cualquier tristeza y llenar de abrazos. Gracias por confiarme también estos pedacitos tan tuyos de tu historia.",
  8: "Qué ternura me da imaginar todo lo que pasaba por tu cabecita en esta etapa. Me gustaría sentarme a tu lado, escucharte y recordarte que siempre puedes contar conmigo.",
  9: "Mi Cami pequeñita merece un abrazo enorme y palabras bonitas todos los días. Al verla aquí, pienso en lo afortunado que soy de poder quererla en cada etapa de su vida.",
  10: "Este recuerdo de nosotros me hace agradecer el camino que nos juntó. Me gusta pensar que todavía nos esperan tantos días compartidos que ni siquiera cabrían en un solo álbum.",
  11: "La niña de esta foto ya llevaba dentro algo de la luz que hoy ilumina mis días. Quiero acompañarte con paciencia, cuidarte mucho y celebrar siempre esa luz tuya.",
  12: "Me conmueve conocer las historias que te trajeron hasta aquí. A tu yo de niña le diría que siga siendo curiosa, que sus sueños importan y que nunca le faltará mi cariño.",
  13: "Qué bonito poder decir “aquí estamos, juntos” y guardar este instante para volver a él cuando queramos. Tú haces que los recuerdos sencillos se sientan extraordinarios.",
  14: "A esa Camilita chiquita le daría la mano y le prometería que no está sola. Hoy quiero seguir cuidándote con delicadeza, respetando cada parte de la historia que te hizo ser tú.",
  15: "En tu coronación todos podían ver a una reina, y yo también veo a una mujer valiente, generosa y llena de sueños. Me siento orgulloso de ti y feliz de poder aplaudirte.",
  16: "Me encanta que tengas amigas con quienes compartir risas y momentos especiales. Deseo que siempre tengas cerca personas que te celebren y te quieran tan bonito como mereces.",
  17: "Si pudiera hablar con la niña de esta foto, le diría que su manera de ser es valiosa y que merece que la traten con muchísimo amor. Yo quiero ofrecerle ese refugio cada día.",
  18: "Cada etapa tuya cuenta y me alegra que me dejes conocerla. La pequeña de esta foto merece ternura; la mujer de hoy merece saber cuánto la admiro y cuánto la quiero.",
  19: "Me gustaría cuidar a esa Cami chiquita y recordarle que puede crecer a su ritmo, sin dejar de ser ella. Hoy celebro a esa niña y a todo lo bonito que vive en ti.",
  20: "Cuando miro esta foto nuestra, me dan ganas de detener el tiempo un ratito para disfrutar de tenerte cerquita. Gracias por hacer que tantos momentos cotidianos se vuelvan especiales.",
  21: "A tu yo pequeñita le mando un abrazo que cruce los años. Ojalá sienta que alguien la escucha, la cuida y cree en todos los sueños que guarda en el corazón.",
  22: "Este pedacito de nuestra historia me recuerda que mi lugar favorito es donde puedo compartir contigo. Sigamos sumando momentos, cuidándonos y eligiéndonos con cariño.",
  23: "Qué lindo poder mirar hacia atrás y encontrar a la niña que un día serías tú. Quiero que sepas que cada versión tuya merece amor, paciencia y un abrazo cuando lo necesite.",
  24: "Tener este recuerdo de los dos me llena de ilusión por todo lo que aún podemos vivir. Quiero seguir caminando a tu lado y que nunca nos falten motivos para sonreír juntos.",
  25: "Mi reina, esta imagen me recuerda lo orgulloso que estoy de ti. Que nunca se te olvide que puedes alcanzar lo que sueñas y que siempre tendrás a alguien aplaudiendo desde tu esquina.",
  26: "Verte rodeada de tus amigas me recuerda cuánto mereces disfrutar y reír. Espero que este recuerdo te devuelva un poquito de esa alegría cada vez que lo vuelvas a mirar.",
  27: "A mi Camilita de esta foto la envolvería en una manta y en un abrazo, y le diría que todo lo que siente importa. Hoy sigo queriendo proteger su ternura.",
  28: "Esta imagen guarda una parte de tu infancia que ahora también puedo querer. Gracias por compartir conmigo tus recuerdos y dejarme acompañarte con cuidado y cariño.",
  29: "Me dan ganas de decirle a esa niña que puede confiar en sí misma y que su sonrisa merece ser cuidada. Yo voy a quererla con paciencia en cada etapa que venga.",
  30: "Este recuerdo juntos me hace soñar con una vida llena de pequeños momentos a tu lado: conversaciones, paseos, risas y abrazos que siempre queramos repetir.",
  31: "Este video ocupa un lugar muy especial en mi corazón. Te amo muchísimo, mi Cami; deseo compartir miles de años contigo y seguir creando recuerdos tan nuestros como este.",
};

const dayThemes: DayTheme[] = [
  "snoopy", "wine", "turtle", "turtle", "sushi", "crown", "ballet", "cheese",
  "snoopy", "wine", "architecture", "turtle", "sushi", "snoopy", "crown",
  "cheese", "ballet", "snoopy", "turtle", "wine", "architecture", "cheese",
  "snoopy", "wine", "crown", "cheese", "turtle", "architecture", "ballet",
  "wine", "snoopy",
];

// Verified Spotify track links and curated preview metadata.
// highlightStartSeconds are suggested moments (not manually audio-verified in Spotify's player).
const daySongs: { title: string; artist: string; chorusStart: number; spotifyUrl: string; trackId: string; previewUrl: string; coverUrl: string; highlightLabel: string; highlightStartSeconds: number; highlightVerified: boolean; musicDedication: string; accentColor: string; accentSoft: string }[] = [
  { title: "Me Gustas Natural", artist: "Eladio Carrión, Rels B", chorusStart: 45, spotifyUrl: "https://open.spotify.com/track/1Sym1HsTqsa2pYKhYL1j15", trackId: "1Sym1HsTqsa2pYKhYL1j15", previewUrl: "", coverUrl: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0202b1465a8e6b21d3308c18f4", highlightLabel: "Nuestro momento natural", highlightStartSeconds: 45, highlightVerified: false, musicDedication: "Me encanta lo fácil que se siente quererte cuando somos nosotros, sin poses y de verdad.", accentColor: "#c47a88", accentSoft: "#fbf1f3" },
  { title: "Dembow", artist: "Danny Ocean", chorusStart: 40, spotifyUrl: "https://open.spotify.com/search/Dembow%20Danny%20Ocean", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0a/3e/58/0a3e58f9-2f2a-8a8a-5e6d-9f7b1d0d5f4b/5054197992991.jpg/300x300bb.jpg", highlightLabel: "El brillo que contagias", highlightStartSeconds: 40, highlightVerified: false, musicDedication: "Esta tiene la alegría bonita que tú me provocas hasta en los días simples.", accentColor: "#d48a78", accentSoft: "#fbf3ef" },
  { title: "Amor Amarillo", artist: "Gustavo Cerati", chorusStart: 60, spotifyUrl: "https://open.spotify.com/track/0HX8RMVq75HxkY29P0mfWn", trackId: "0HX8RMVq75HxkY29P0mfWn", previewUrl: "", coverUrl: "https://i.scdn.co/image/ab67616d00001e02a2ec3791d9fd51ad343cc885", highlightLabel: "El coro que me ilumina", highlightStartSeconds: 60, highlightVerified: false, musicDedication: "Tu amor se me siente así: cálido, suave y capaz de iluminarlo todo.", accentColor: "#d1a24f", accentSoft: "#fbf7ea" },
  { title: "Chinita Linda", artist: "Álvaro Díaz", chorusStart: 45, spotifyUrl: "https://open.spotify.com/search/Chinita%20Linda%20Alvaro%20Diaz", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/1b/2e/30/1b2e30a2-5e2e-6b43-5d5f-5e5c1d9c2f3a/22UMGIM00001.rgb.jpg/300x300bb.jpg", highlightLabel: "Tu ternura en canción", highlightStartSeconds: 45, highlightVerified: false, musicDedication: "Esta me recuerda a tu dulzura y a lo bonito que se siente mirarte.", accentColor: "#d39aa8", accentSoft: "#fbf2f4" },
  { title: "LOVE.", artist: "Kendrick Lamar, Zacari", chorusStart: 55, spotifyUrl: "https://open.spotify.com/search/LOVE.%20Kendrick%20Lamar%20Zacari", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/86/c9/bb/86c9bb30-fe3d-442e-3d96-d2c6f81a3740/17UMGIM88776.rgb.jpg/300x300bb.jpg", highlightLabel: "Lo que se siente contigo", highlightStartSeconds: 55, highlightVerified: false, musicDedication: "Porque quererte se siente sincero, bonito y profundamente real.", accentColor: "#8a8fa8", accentSoft: "#f4f4f8" },
  { title: "Otra Piel", artist: "Gustavo Cerati", chorusStart: 50, spotifyUrl: "https://open.spotify.com/search/Otra%20Piel%20Gustavo%20Cerati", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2e/18/5d/2e185d07-b357-d7f9-2a65-30a7e57f4f1b/886445793200.jpg/300x300bb.jpg", highlightLabel: "Piel con piel en el alma", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Hay una cercanía tuya que me cambia por dentro de la manera más bonita.", accentColor: "#9a8fae", accentSoft: "#f6f3f9" },
  { title: "Persona Favorita", artist: "Romeo Santos, Jesse Baez", chorusStart: 60, spotifyUrl: "https://open.spotify.com/search/Persona%20Favorita%20Romeo%20Santos%20Jesse%20Baez", trackId: "", previewUrl: "", coverUrl: "", highlightLabel: "Mi persona favorita", highlightStartSeconds: 60, highlightVerified: false, musicDedication: "No hay duda: entre tanta gente, tú sigues siendo mi lugar favorito.", accentColor: "#c58aa0", accentSoft: "#fbf1f5" },
  { title: "Reina Pepiada", artist: "Álvaro Díaz", chorusStart: 50, spotifyUrl: "https://open.spotify.com/search/Reina%20Pepiada%20Alvaro%20Diaz", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/4f/39/2d4f393b-9a7f-3f2f-8db0-8f4b0a3b6f7f/25UM1IM16065.rgb.jpg/300x300bb.jpg", highlightLabel: "Mi reina bonita", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Me gusta cómo esta canción suena a antojo bonito, como tú.", accentColor: "#d08e74", accentSoft: "#fbf3ef" },
  { title: "Paseo Inmoral", artist: "Gustavo Cerati", chorusStart: 60, spotifyUrl: "https://open.spotify.com/search/Paseo%20Inmoral%20Gustavo%20Cerati", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2e/18/5d/2e185d07-b357-d7f9-2a65-30a7e57f4f1b/886445793200.jpg/300x300bb.jpg", highlightLabel: "La aventura de nosotros", highlightStartSeconds: 60, highlightVerified: false, musicDedication: "Contigo hasta lo inesperado se siente como un plan perfecto.", accentColor: "#7f9a8f", accentSoft: "#f2f7f5" },
  { title: "My Kind of Woman", artist: "Mac DeMarco", chorusStart: 55, spotifyUrl: "https://open.spotify.com/search/My%20Kind%20of%20Woman%20Mac%20DeMarco", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9c/31/30/9c3130f6-7f2a-9b9a-0e2a-7e5f5f0d0f4b/067003087059.png/300x300bb.jpg", highlightLabel: "Mi tipo de persona", highlightStartSeconds: 55, highlightVerified: false, musicDedication: "Eres exactamente el tipo de amor que mi corazón siempre quiso encontrar.", accentColor: "#b29a86", accentSoft: "#f8f4f1" },
  { title: "1000CANCIONES", artist: "Álvaro Díaz", chorusStart: 50, spotifyUrl: "https://open.spotify.com/search/1000CANCIONES%20Alvaro%20Diaz", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7f/4e/4a/7f4e4a8a-8e1a-6c2a-8d2a-7b9d7a3a4a2a/24UM1IM12929.rgb.jpg/300x300bb.jpg", highlightLabel: "Mil canciones y tú", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Si tuviera mil canciones, igual todas terminarían hablándome de ti.", accentColor: "#c98aa2", accentSoft: "#fbf1f5" },
  { title: "Cuando Me Acerco a Ti", artist: "Danny Ocean", chorusStart: 50, spotifyUrl: "https://open.spotify.com/search/Cuando%20Me%20Acerco%20a%20Ti%20Danny%20Ocean", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/8b/8b/298b8b3a-5f4e-4d3c-8b2a-1a2b3c4d5e6f/075679666589.jpg/300x300bb.jpg", highlightLabel: "Cuando estoy cerca de ti", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Me pasa eso: cuando me acerco a ti, todo en mí se pone en paz.", accentColor: "#7ea7c9", accentSoft: "#f1f6fa" },
  { title: "Puente", artist: "Gustavo Cerati", chorusStart: 65, spotifyUrl: "https://open.spotify.com/track/2fng6TyqF5I8jz8s0V8j2E", trackId: "2fng6TyqF5I8jz8s0V8j2E", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9f/0a/0c/9f0a0c2a-8b7c-6d5e-4f3a-2b1c0d9e8f7a/886445793194.jpg/300x300bb.jpg", highlightLabel: "Nuestro puente", highlightStartSeconds: 65, highlightVerified: false, musicDedication: "Tú eres ese puente bonito entre lo que soy y lo que sueño.", accentColor: "#8ea58f", accentSoft: "#f3f7f2" },
  { title: "Problemón", artist: "Álvaro Díaz, Rauw Alejandro", chorusStart: 45, spotifyUrl: "https://open.spotify.com/search/Problemon%20Alvaro%20Diaz%20Rauw%20Alejandro", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4b/8a/3d/4b8a3d5c-6e7f-8a9b-0c1d-2e3f4a5b6c7d/21UM1IM38940.rgb.jpg/300x300bb.jpg", highlightLabel: "Mi problema favorito", highlightStartSeconds: 45, highlightVerified: false, musicDedication: "Si amar así es un problema, que suerte la mía tenerte.", accentColor: "#c97d93", accentSoft: "#fbf1f4" },
  { title: "La Cosa Más Bella", artist: "Eros Ramazzotti", chorusStart: 75, spotifyUrl: "https://open.spotify.com/search/La%20Cosa%20Mas%20Bella%20Eros%20Ramazzotti", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5e/6f/7a/5e6f7a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b/743214805724.jpg/300x300bb.jpg", highlightLabel: "Lo más bonito", highlightStartSeconds: 75, highlightVerified: false, musicDedication: "Porque de verdad eres una de las cosas más bonitas que me pasó.", accentColor: "#d2a06a", accentSoft: "#fbf6ef" },
  { title: "Yoko", artist: "Álvaro Díaz", chorusStart: 40, spotifyUrl: "https://open.spotify.com/search/Yoko%20Alvaro%20Diaz", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7a/8b/9c/7a8b9c0d-1e2f-3a4b-5c6d-7e8f9a0b1c2d/22UM1IM01152.rgb.jpg/300x300bb.jpg", highlightLabel: "Nuestra complicidad", highlightStartSeconds: 40, highlightVerified: false, musicDedication: "Me gusta lo nuestro porque se siente cómplice, ligero y especial.", accentColor: "#b88aa4", accentSoft: "#f9f2f6" },
  { title: "Y Solo Se Me Ocurre Amarte", artist: "Alejandro Sanz", chorusStart: 70, spotifyUrl: "https://open.spotify.com/search/Y%20Solo%20Se%20Me%20Ocurre%20Amarte%20Alejandro%20Sanz", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0a/1b/2c/0a1b2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d/825646902103.jpg/300x300bb.jpg", highlightLabel: "Solo amarte", highlightStartSeconds: 70, highlightVerified: false, musicDedication: "A veces no hay plan complicado: solo se me ocurre amarte.", accentColor: "#cc8f86", accentSoft: "#fbf3f2" },
  { title: "Tan Enamorados", artist: "CNCO", chorusStart: 60, spotifyUrl: "https://open.spotify.com/search/Tan%20Enamorados%20CNCO", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/8c/9d/0e/8c9d0e1f-2a3b-4c5d-6e7f-8a9b0c1d2e3f/886446888383.jpg/300x300bb.jpg", highlightLabel: "Tan nosotros", highlightStartSeconds: 60, highlightVerified: false, musicDedication: "Esta me suena a lo bonito que es estar enamorados a nuestra manera.", accentColor: "#d79aa6", accentSoft: "#fbf2f4" },
  { title: "Bendita Tu Luz", artist: "Maná, Juan Luis Guerra", chorusStart: 65, spotifyUrl: "https://open.spotify.com/search/Bendita%20Tu%20Luz%20Mana%20Juan%20Luis%20Guerra", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/2b/3c/1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d/190295211073.jpg/300x300bb.jpg", highlightLabel: "Bendita tu luz", highlightStartSeconds: 65, highlightVerified: false, musicDedication: "Tu luz llegó bonito a mi vida, y desde entonces todo se siente distinto.", accentColor: "#d0a45b", accentSoft: "#fbf7ee" },
  { title: "Amarte Es un Placer", artist: "Luis Miguel", chorusStart: 75, spotifyUrl: "https://open.spotify.com/search/Amarte%20Es%20un%20Placer%20Luis%20Miguel", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2b/3c/4d/2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e/5099747992552.jpg/300x300bb.jpg", highlightLabel: "Amarte es bonito", highlightStartSeconds: 75, highlightVerified: false, musicDedication: "Amarte no pesa: se siente dulce, fácil y lleno de paz.", accentColor: "#b99286", accentSoft: "#f8f3f1" },
  { title: "Tuyo", artist: "Mora", chorusStart: 45, spotifyUrl: "https://open.spotify.com/search/Tuyo%20Mora", trackId: "", previewUrl: "", coverUrl: "", highlightLabel: "Tuyo, con cariño", highlightStartSeconds: 45, highlightVerified: false, musicDedication: "Hay cosas de mí que ya te pertenecen sin remedio, y me encanta.", accentColor: "#8ca7b8", accentSoft: "#f2f6f8" },
  { title: "Committed", artist: "Rauw Alejandro, Pharrell Williams", chorusStart: 50, spotifyUrl: "https://open.spotify.com/track/7xdRj1wA4XzYnXynPmtmnq", trackId: "7xdRj1wA4XzYnXynPmtmnq", previewUrl: "", coverUrl: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a6224f2f93c0ab4b2e01b44b", highlightLabel: "Elegirte a diario", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Me gusta quererte así: con ganas, con intención y con el corazón puesto.", accentColor: "#89a2c8", accentSoft: "#f2f5fa" },
  { title: "Congratulations", artist: "Mac Miller, Bilal", chorusStart: 55, spotifyUrl: "https://open.spotify.com/search/Congratulations%20Mac%20Miller%20Bilal", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/4c/5d/6e/4c5d6e7f-8a9b-0c1d-2e3f-4a5b6c7d8e9f/093624919604.jpg/300x300bb.jpg", highlightLabel: "Un amor que celebra", highlightStartSeconds: 55, highlightVerified: false, musicDedication: "Contigo aprendí que el amor también se celebra en lo cotidiano.", accentColor: "#c7a1b6", accentSoft: "#f9f3f6" },
  { title: "Bien o Mal", artist: "Trueno", chorusStart: 50, spotifyUrl: "https://open.spotify.com/search/Bien%20o%20Mal%20Trueno", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5d/6e/7f/5d6e7f8a-9b0c-1d2e-3f4a-5b6c7d8e9f0a/197188046929.jpg/300x300bb.jpg", highlightLabel: "Contigo en todo", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Bien o mal, lo bonito es saber que quiero caminarlo contigo.", accentColor: "#8fa6a0", accentSoft: "#f2f7f6" },
  { title: "Columbia", artist: "Quevedo", chorusStart: 55, spotifyUrl: "https://open.spotify.com/search/Columbia%20Quevedo", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6e/7f/8a/6e7f8a9b-0c1d-2e3f-4a5b-6c7d8e9f0a1b/197188954309.jpg/300x300bb.jpg", highlightLabel: "La chispa que me das", highlightStartSeconds: 55, highlightVerified: false, musicDedication: "Esta tiene esa vibra de noche bonita que me recuerda a nosotros.", accentColor: "#7fa0c0", accentSoft: "#f1f6fa" },
  { title: "Adán y Eva", artist: "Paulo Londra", chorusStart: 55, spotifyUrl: "https://open.spotify.com/search/Adan%20y%20Eva%20Paulo%20Londra", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/7f/8a/9b/7f8a9b0c-1d2e-3f4a-5b6c-7d8e9f0a1b2c/190295474999.jpg/300x300bb.jpg", highlightLabel: "Nuestra historia", highlightStartSeconds: 55, highlightVerified: false, musicDedication: "Me gusta pensar en nosotros como una historia que se fue dando bonito.", accentColor: "#b7a07a", accentSoft: "#f8f5ef" },
  { title: "ME JALO", artist: "Fuerza Regida, Grupo Frontera", chorusStart: 50, spotifyUrl: "https://open.spotify.com/track/3D24ErT1MMmUfXWotSj2A2", trackId: "3D24ErT1MMmUfXWotSj2A2", previewUrl: "", coverUrl: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0204874856f3c501181d060128", highlightLabel: "Me jalo contigo", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Si es contigo, yo me apunto a cualquier plan sin pensarlo dos veces.", accentColor: "#c59a7a", accentSoft: "#faf4ef" },
  { title: "MARGIELA", artist: "Omar Courtz", chorusStart: 30, spotifyUrl: "https://open.spotify.com/track/1ZdYFgk6ZA2xqCJS5eADGC", trackId: "1ZdYFgk6ZA2xqCJS5eADGC", previewUrl: "", coverUrl: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028234709115b76aebf0a2bce7", highlightLabel: "Nuestro momento cool", highlightStartSeconds: 30, highlightVerified: false, musicDedication: "Porque contigo hasta lo más casual se siente especial y con estilo.", accentColor: "#8f98b0", accentSoft: "#f3f4f8" },
  { title: "Por Esos Ojos", artist: "Fuerza Regida", chorusStart: 50, spotifyUrl: "https://open.spotify.com/track/77pDO4WZPIdkwFve0iHWnb", trackId: "77pDO4WZPIdkwFve0iHWnb", previewUrl: "", coverUrl: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a2e90fbdec84b25e46573469", highlightLabel: "Esos ojos tuyos", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Tus ojos tienen una forma peligrosa y bonita de desarmarme.", accentColor: "#c48a8a", accentSoft: "#fbf2f2" },
  { title: "Especial", artist: "Eladio Carrión, Luka Bona", chorusStart: 45, spotifyUrl: "https://open.spotify.com/search/Especial%20Eladio%20Carrion%20Luka%20Bona", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2f/3a/4b/2f3a4b5c-6d7e-8f9a-0b1c-2d3e4f5a6b7c/195081304760.jpg/300x300bb.jpg", highlightLabel: "Lo especial que eres", highlightStartSeconds: 45, highlightVerified: false, musicDedication: "Porque no hay otra forma de decirlo: tú eres especial para mí en todo sentido.", accentColor: "#c98695", accentSoft: "#fbf1f3" },
  { title: "Zona de Promesas", artist: "Gustavo Cerati", chorusStart: 50, spotifyUrl: "https://open.spotify.com/search/Zona%20de%20Promesas%20Gustavo%20Cerati", trackId: "", previewUrl: "", coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/4f/5a/6b/4f5a6b7c-8d9e-0f1a-2b3c-4d5e6f7a8b9c/886446142682.jpg/300x300bb.jpg", highlightLabel: "Nuestras promesas", highlightStartSeconds: 50, highlightVerified: false, musicDedication: "Contigo me dan ganas de prometer cosas bonitas y cumplirlas de verdad.", accentColor: "#8a9f91", accentSoft: "#f3f7f4" },
];

const dayGames: { character: GameKind; collectible: string; intro: string; winMessage: string; rewardHint: string }[] = [
  { character: "flowers", collectible: "pétalos", intro: "Ayuda a la flor a recoger pétalos antes de que se esconda el recuerdo.", winMessage: "¡Floreció! Encontraste la llave de este día.", rewardHint: "Pista: este recuerdo sabe a un comienzo suave y bonito." },
  { character: "ballet", collectible: "lazos", intro: "Baila por el laberinto y recoge los lazos perdidos.", winMessage: "¡Bravo! Tu baile encontré la llave.", rewardHint: "Pista: hay una sonrisa aquí que me derrite." },
  { character: "turtle", collectible: "estrellitas de mar", intro: "Guía a la tortuguita por el camino y recoge estrellitas.", winMessage: "¡La tortuguita llegó! La llave es tuya.", rewardHint: "Pista: lo simple se vuelve mágico contigo." },
  { character: "sushi", collectible: "rollitos", intro: "Recoge los rollitos y encuentra la salida del sushi-maze.", winMessage: "¡Delicioso! Conseguiste la llave.", rewardHint: "Pista: una risa nuestra vive en este recuerdo." },
  { character: "architecture", collectible: "planitos", intro: "Recorre el plano y recoge los bocetos para abrir la puerta.", winMessage: "¡Plano completo! La llave apareció.", rewardHint: "Pista: aquí hay un pedacito de nuestra historia." },
  { character: "snoopy", collectible: "corazoncitos", intro: "Acompaña al perrito tierno a recoger corazoncitos.", winMessage: "¡Guau! Encontraste la llave secreta.", rewardHint: "Pista: este día sabe a paz y aventura." },
  { character: "flowers", collectible: "flores", intro: "Recoge un ramito por el jardín-laberinto.", winMessage: "¡Qué ramo tan lindo! La llave es tuya.", rewardHint: "Pista: un pedacito de nosotros te va a abrazar." },
  { character: "ballet", collectible: "notas de música", intro: "Sigue el compás y recoge las notas del camino.", winMessage: "¡Aplausos! La llave salió al escenario.", rewardHint: "Pista: un plan nuestro, real y bonito." },
  { character: "turtle", collectible: "hojitas", intro: "La tortuguita quiere llegar al estanque. ¡Ayúdala!", winMessage: "¡Meta alcanzada! Llave encontrada.", rewardHint: "Pista: elegirte siempre se siente fácil." },
  { character: "sushi", collectible: "sushis", intro: "Atrapa los sushis antes de llegar a la meta.", winMessage: "¡Ñam! Llave desbloqueada como premio.", rewardHint: "Pista: hay un pedacito de tu historia aquí." },
  { character: "architecture", collectible: "reglas", intro: "Diseña la ruta perfecta y recoge las reglas.", winMessage: "¡Diseño perfecto! Aquí está la llave.", rewardHint: "Pista: tu luz de siempre aparece en este día." },
  { character: "flowers", collectible: "tulipanes", intro: "Junta los tulipanes del jardín secreto.", winMessage: "¡Jardín completo! La llave floreció.", rewardHint: "Pista: un detalle tuyo que me enamora." },
  { character: "snoopy", collectible: "huesitos", intro: "El perrito quiere sus huesitos. Guíalo por el laberinto.", winMessage: "¡Buen chico! Encontró la llave.", rewardHint: "Pista: un camino tuyo que me encanta." },
  { character: "ballet", collectible: "estrellas", intro: "Gira y salta por el laberinto recogiendo estrellas.", winMessage: "¡Ovación! Te ganaste la llave.", rewardHint: "Pista: una sonrisa tuya que viaja en el tiempo." },
  { character: "turtle", collectible: "conchitas", intro: "Lleva a la tortuga a la orilla recogiendo conchitas.", winMessage: "¡Llegaste a la orilla! Llave conseguida.", rewardHint: "Pista: un momento tuyo que quiero abrazar." },
  { character: "flowers", collectible: "rosas", intro: "Recoge las rosas sin perderte en el jardín.", winMessage: "¡Ramo listo! Aquí va la llave.", rewardHint: "Pista: un tesoro de tu historia." },
  { character: "sushi", collectible: "nigiris", intro: "Sigue el camino y junta los nigiris.", winMessage: "¡Chef perfecto! Llave ganada.", rewardHint: "Pista: siempre has sido especial." },
  { character: "helmet", collectible: "casquitos", intro: "Con casco y todo, recoge los cascos de obra en la ruta.", winMessage: "¡Obra terminada! La llave es tuya.", rewardHint: "Pista: tu pasado también me enamora." },
  { character: "ballet", collectible: "moños", intro: "Recoge moñitos y llega al escenario.", winMessage: "¡Función perfecta! Llave conseguida.", rewardHint: "Pista: algo que te hizo ser tú vive aquí." },
  { character: "snoopy", collectible: "sobres", intro: "Ayuda al perrito mensajero a recoger cartitas.", winMessage: "¡Carta entregada! Encontraste la llave.", rewardHint: "Pista: tu ternura de siempre asoma por aquí." },
  { character: "turtle", collectible: "burbujas", intro: "Nada por el laberinto recogiendo burbujas.", winMessage: "¡Burbujas atrapadas! Llave para ti.", rewardHint: "Pista: un pedacito de tu pasado cerca de mí." },
  { character: "flowers", collectible: "margaritas", intro: "Recoge margaritas y encuentra la salida.", winMessage: "¡Qué lindo! La llave apareció.", rewardHint: "Pista: una historia tuya que quiero cuidar." },
  { character: "architecture", collectible: "ventanitas", intro: "Abre el camino recogiendo ventanitas de colores.", winMessage: "¡Casa lista! La llave está aquí.", rewardHint: "Pista: brillas bonito en cualquier etapa." },
  { character: "ballet", collectible: "perlas", intro: "Recoge perlas en el camino al gran final.", winMessage: "¡Gran final! Te ganaste la llave.", rewardHint: "Pista: tu camino me llena de ternura." },
  { character: "sushi", collectible: "onigiris", intro: "Junta onigiris y llega a la caja sorpresa.", winMessage: "¡Caja abierta! La llave es tuya.", rewardHint: "Pista: un regalito de tu historia para mí." },
  { character: "snoopy", collectible: "estrellas", intro: "Sigue las estrellas con el perrito soñador.", winMessage: "¡Sueño cumplido! Aquí está la llave.", rewardHint: "Pista: el pasado se siente cerca contigo." },
  { character: "turtle", collectible: "coralitos", intro: "La tortuga busca coralitos. ¡Acompáñala!", winMessage: "¡Arrecife completo! Llave encontrada.", rewardHint: "Pista: una versión tuya que me roba sonrisas." },
  { character: "flowers", collectible: "lirios", intro: "Recoge lirios por el sendero del jardín.", winMessage: "¡Sendero florecido! Llave tuya.", rewardHint: "Pista: tu historia y la mía se abrazan aquí." },
  { character: "ballet", collectible: "cristales", intro: "Brilla en el laberinto y recoge cristales.", winMessage: "¡Brillas! La llave apareció.", rewardHint: "Pista: un tesorito tuyo te espera." },
  { character: "architecture", collectible: "columnas", intro: "Construye el camino recogiendo columnas.", winMessage: "¡Estructura firme! Llave ganada.", rewardHint: "Pista: cada pedacito tuyo me acerca más a ti." },
  { character: "snoopy", collectible: "globos", intro: "Último día: recoge globos con el perrito y celebra.", winMessage: "¡Feliz final! La última llave es tuya.", rewardHint: "Pista: diciembre cierra con una promesa nuestra." },
];

function buildDecemberDays(): MemoryDay[] {
  const days: MemoryDay[] = [];
  for (let day = 1; day <= 31; day++) {
    const preset = photoDays[day];
    const song = daySongs[day - 1];
    const game = dayGames[day - 1];
    days.push({
      id: `day-${day}`,
      day,
      dateLabel: `${day} de diciembre`,
      photo: preset?.photo ?? null,
      defaultPhoto: preset?.photo ?? null,
      message: preset?.message ?? "Este recuerdo todavía está por florecer junto a nosotros.",
      slowMessage: slowReadMessages[day],
      teaser: preset?.teaser ?? "Hay una sorpresita esperándote detrás de este día.",
      theme: dayThemes[day - 1] ?? "flowers",
      spotifyUrl: song?.spotifyUrl ?? "",
      spotifyTrackId: song?.trackId ?? "",
      songTitle: song?.title ?? "",
      songArtist: song?.artist ?? "",
      chorusStart: song?.chorusStart ?? 0,
      previewUrl: song?.previewUrl ?? "",
      coverUrl: song?.coverUrl ?? "",
      highlightLabel: song?.highlightLabel ?? "",
      highlightStartSeconds: song?.highlightStartSeconds ?? 0,
      highlightVerified: song?.highlightVerified ?? false,
      musicDedication: song?.musicDedication ?? "",
      accentColor: song?.accentColor ?? "",
      accentSoft: song?.accentSoft ?? "",
      game,
    });
  }
  return days;
}

export const DEFAULT_CONFIG: SiteConfig = {
  coupleNames: "Para Camila",
  title: "Nuestro jardín de recuerdos",
  subtitle: "Un calendario de adviento hecho con amor para guardar cada momento de diciembre que florece cuando estamos juntos.",
  heroPhrase: "Cada día de diciembre contigo merece convertirse en un recuerdo que florezca para siempre.",
  cta: "Abrir el calendario",
  footerNote: "Hecho con todo mi amor, para ti, Camila.",
  finalMessage:
    "Nuestro jardín todavía tiene muchas flores por descubrir. Y nuestra historia, muchos recuerdos por crear. Te amo.",
  finalAdventure: "Quiero vivir mil y una aventuras de tu lado, mi princesa.",
  letterTitle: "Una carta para ti, Camila",
  letterText: "Hola, princesa:\n\nNunca he escrito una carta, pero como dicen por ahí, “siempre hay una primera vez”. Y como te amo tanto y no olvido tus palabras, quería que tú fueras mi primera vez en todo.\n\nEstos meses conociéndote han sido tan lindos. No solo por los momentos juntos, las experiencias, las conversaciones profundas, las peleas, las diferencias y todo lo que implica conocerte, sino por darme cuenta de que, desde que llegaste, todo fue tan espontáneo. No tuve que disimular lo mucho que me gustabas desde el día cero: desde esa salida, desde tus nervios, desde el primer beso, hasta estar juntitos como en el Día Alvarito.\n\nHoy solo quiero recordarte lo mucho que te amo y lo mucho que me importas. Te has convertido en mi persona favorita en este mundo, después de mi mami. Siempre le pedí a Dios algo así, y qué casualidad que te mandara en el momento indicado. Te juro que me perdería en esos ojos y quisiera que nunca dejaran de brillar. Me encanta cómo te ves de blanco, pero más me encanta tu manera tan única de ser conmigo.\n\nEres bella, hermosa, inteligente y atrevida, pero eso no es lo único que admiro de ti. También admiro tu corazón, tu forma de ser de familia y cómo das todo por las personas que quieres; eso habla de los valores tan bonitos con los que te educaron. Me impresiona cómo en cada lugar al que vas destacas, y saber que puedo estar a tu lado me hace muy feliz.\n\nGracias por llegar a mi vida, por tu paciencia, por tu cariño y por hacerme sentir en casa con solo estar cerca. Quiero seguir construyendo recuerdos contigo, aprender de ti, cuidarte y elegirte todos los días.\n\nTe amo siempre, mi Cami linda.",
  startDate: "2026-12-01",
  endDate: "2026-12-31",
  timezone: "America/El_Salvador",
  days: buildDecemberDays(),
};
