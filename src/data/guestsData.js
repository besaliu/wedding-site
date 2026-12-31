/**
 * Invited guest list for RSVP search.
 * Names only — no addresses. Chinese characters are stored separately
 * and shown beside the English/pinyin name.
 * Grouped by side: Ben, Cristalyn, or Ben & Cristalyn.
 *
 * Placeholder entries omitted until real names are provided:
 * Kid 1, Kid 2, and Esposo (spouse) listings.
 */

export const guestList = [
  // Ben
  { id: "guest-sam-liu", name: "Sam Liu", side: "Ben" },
  { id: "guest-jinny-liu", name: "Jinny Liu", side: "Ben" },
  { id: "guest-philip-liu", name: "Philip Liu", side: "Ben" },
  { id: "guest-sheryl-liu-philo", name: "Sheryl Liu-Philo", side: "Ben" },
  { id: "guest-jerry-philo", name: "Jerry Philo", side: "Ben" },
  { id: "guest-tony-liu", name: "Tony Liu", side: "Ben" },
  { id: "guest-sarah-liu", name: "Sarah Liu", side: "Ben" },
  { id: "guest-raymond-liu", name: "Raymond Liu", side: "Ben" },
  { id: "guest-brian-liu", name: "Brian Liu", side: "Ben" },
  { id: "guest-jenny-wong", name: "Jenny Wong", side: "Ben" },
  { id: "guest-moon-wong", name: "Moon Wong", side: "Ben" },
  { id: "guest-nicholas-wong", name: "Nicholas Wong", side: "Ben" },
  { id: "guest-jamie-wong", name: "Jamie Wong", side: "Ben" },
  { id: "guest-zhenhe-chen", name: "ZhenHe Chen", side: "Ben" },
  { id: "guest-may-hui", name: "May Hui", side: "Ben" },
  { id: "guest-colleen-hui", name: "Colleen Hui", side: "Ben" },
  { id: "guest-carolyn-chen", name: "Carolyn Chen", side: "Ben" },
  { id: "guest-zuo-sheng-chen", name: "Zuo Sheng Chen", chineseName: "作生陈", side: "Ben" },
  { id: "guest-huiling-huang", name: "Huiling Huang", chineseName: "黄惠玲", side: "Ben" },
  { id: "guest-xiaoting-chen", name: "XiaoTing Chen", side: "Ben" },
  { id: "guest-zuo-hu-chen-1", name: "Zuo Hu Chen", chineseName: "作胡陈", side: "Ben" },
  { id: "guest-jiahui-chen", name: "JiaHui Chen", side: "Ben" },
  { id: "guest-zuo-hu-chen-2", name: "Zuo Hu Chen", chineseName: "作护陈", side: "Ben" },
  { id: "guest-qihao-lin", name: "QiHao Lin", chineseName: "齐好林", side: "Ben" },
  { id: "guest-ming-chen", name: "Ming Chen", side: "Ben" },
  { id: "guest-derek-yu", name: "Derek Yu", side: "Ben" },
  { id: "guest-cuiting-chen", name: "CuiTing Chen", side: "Ben" },
  { id: "guest-wenki-yu", name: "WenKi Yu", side: "Ben" },
  { id: "guest-venus-yu", name: "Venus Yu", side: "Ben" },
  { id: "guest-melody-ng", name: "Melody Ng", side: "Ben" },
  { id: "guest-vic-ng", name: "Vic Ng", side: "Ben" },
  { id: "guest-joshua-ng", name: "Joshua Ng", side: "Ben" },
  { id: "guest-alan-cross", name: "Alan Cross", side: "Ben" },
  { id: "guest-erika-cross", name: "Erika Cross", side: "Ben" },
  { id: "guest-kieran-cross", name: "Kieran Cross", side: "Ben" },
  { id: "guest-caelan-cross", name: "Caelan Cross", side: "Ben" },
  { id: "guest-peyton-cross", name: "Peyton Cross", side: "Ben" },
  { id: "guest-rachel-cross", name: "Rachel Cross", side: "Ben" },
  { id: "guest-priscilla-kim", name: "Priscilla Kim", side: "Ben" },
  { id: "guest-danny-kim", name: "Danny Kim", side: "Ben" },
  { id: "guest-steve-moulyn", name: "Steve Moulyn", side: "Ben" },
  { id: "guest-crissie-moulyn", name: "Crissie Moulyn", side: "Ben" },
  { id: "guest-camille-franchevich", name: "Camille Franchevich", side: "Ben" },
  { id: "guest-solomae-pinto", name: "Solomae Pinto", side: "Ben" },
  { id: "guest-juan-pinto", name: "Juan Pinto", side: "Ben" },
  { id: "guest-alex-pinto", name: "Alex Pinto", side: "Ben" },
  { id: "guest-jaynie", name: "Jaynie", side: "Ben" },
  { id: "guest-rona-hansen", name: "Rona Hansen", side: "Ben" },
  { id: "guest-joy-castillo", name: "Joy Castillo", side: "Ben" },
  { id: "guest-seun-akognon", name: "Seun Akognon", side: "Ben" },
  { id: "guest-david-guerrero-pantoja", name: "David Guerrero-Pantoja", side: "Ben" },
  { id: "guest-zach-babel", name: "Zach Babel", side: "Ben" },
  { id: "guest-ethan-jones", name: "Ethan Jones", side: "Ben" },
  { id: "guest-landon-nguyen", name: "Landon Nguyen", side: "Ben" },
  { id: "guest-tanvi-herwadkar", name: "Tanvi Herwadkar", side: "Ben" },
  { id: "guest-clara-almeida", name: "Clara Almeida", side: "Ben" },
  { id: "guest-cole-saulnier", name: "Cole Saulnier", side: "Ben" },
  { id: "guest-gordon-ung", name: "Gordon Ung", side: "Ben" },
  { id: "guest-milan-moslehi", name: "Milan Moslehi", side: "Ben" },
  { id: "guest-ari-ortega", name: "Ari Ortega", side: "Ben" },
  { id: "guest-anna-schow", name: "Anna Schow", side: "Ben" },
  { id: "guest-bladen-fuller", name: "Bladen Fuller", side: "Ben" },
  { id: "guest-trinity-salus", name: "Trinity Salus", side: "Ben" },
  { id: "guest-john-salus", name: "John Salus", side: "Ben" },
  { id: "guest-mandy-salus", name: "Mandy Salus", side: "Ben" },
  { id: "guest-allen-phoung", name: "Allen Phoung", side: "Ben" },
  // Cristalyn
  { id: "guest-sandra-maldonado", name: "Sandra Maldonado", side: "Cristalyn" },
  { id: "guest-jose-francisco-maldonado", name: "Jose Francisco Maldonado", side: "Cristalyn" },
  { id: "guest-christopher-anthony-murray-sr", name: "Christopher Anthony Murray Sr.", side: "Cristalyn" },
  { id: "guest-christopher-murray", name: "Christopher Murray", side: "Cristalyn" },
  { id: "guest-jesus-murray", name: "Jesus Murray", side: "Cristalyn" },
  { id: "guest-helen-murray", name: "Helen Murray", side: "Cristalyn" },
  { id: "guest-london-goldstone", name: "London Goldstone", side: "Cristalyn" },
  { id: "guest-matthew-goldstone", name: "Matthew Goldstone", side: "Cristalyn" },
  { id: "guest-laverne-goldstone", name: "Laverne Goldstone", side: "Cristalyn" },
  { id: "guest-jay-goldstone", name: "Jay Goldstone", side: "Cristalyn" },
  { id: "guest-marie-goldstone", name: "Marie Goldstone", side: "Cristalyn" },
  { id: "guest-andy-hallak", name: "Andy Hallak", side: "Cristalyn" },
  { id: "guest-lolo-hallak", name: "Lolo Hallak", side: "Cristalyn" },
  { id: "guest-alexis-cruz", name: "Alexis Cruz", side: "Cristalyn" },
  { id: "guest-alexandra-guerrero", name: "Alexandra Guerrero", side: "Cristalyn" },
  { id: "guest-katie-munoz", name: "Katie Munoz", side: "Cristalyn" },
  { id: "guest-tessa-gilbert", name: "Tessa Gilbert", side: "Cristalyn" },
  { id: "guest-teresa-vidrio", name: "Teresa Vidrio", side: "Cristalyn" },
  { id: "guest-briana-rojas", name: "Briana Rojas", side: "Cristalyn" },
  { id: "guest-alondra-vazquez", name: "Alondra Vazquez", side: "Cristalyn" },
  { id: "guest-stefani-yanez", name: "Stefani Yanez", side: "Cristalyn" },
  { id: "guest-jessica-1", name: "Jessica", side: "Cristalyn" },
  { id: "guest-jhezzie", name: "Jhezzie", side: "Cristalyn" },
  { id: "guest-jaun", name: "Jaun", side: "Cristalyn" },
  { id: "guest-ada-patricia-lopez-aparicio", name: "Ada Patricia Lopez-Aparicio", side: "Cristalyn" },
  { id: "guest-juan-aparicio", name: "Juan Aparicio", side: "Cristalyn" },
  { id: "guest-josue-aparicio", name: "Josue Aparicio", side: "Cristalyn" },
  { id: "guest-jimena-aparicio", name: "Jimena Aparicio", side: "Cristalyn" },
  { id: "guest-pastor-raul-castro", name: "Pastor Raul Castro", side: "Cristalyn" },
  { id: "guest-silvia-castro", name: "Silvia Castro", side: "Cristalyn" },
  { id: "guest-raul-castro-jr", name: "Raul Castro Jr.", side: "Cristalyn" },
  { id: "guest-abril-castro", name: "Abril Castro", side: "Cristalyn" },
  { id: "guest-glenda-villeda", name: "Glenda Villeda", side: "Cristalyn" },
  { id: "guest-eduardo-villeda", name: "Eduardo Villeda", side: "Cristalyn" },
  { id: "guest-cielo-villeda", name: "Cielo Villeda", side: "Cristalyn" },
  { id: "guest-josue-villeda", name: "Josue Villeda", side: "Cristalyn" },
  { id: "guest-manuel-rodriguez", name: "Manuel Rodriguez", side: "Cristalyn" },
  { id: "guest-wendy-rodriguez", name: "Wendy Rodriguez", side: "Cristalyn" },
  { id: "guest-ceasar-villeda", name: "Ceasar Villeda", side: "Cristalyn" },
  { id: "guest-giancarlos-montoya", name: "GianCarlos Montoya", side: "Cristalyn" },
  { id: "guest-adonai-maldonado", name: "Adonai Maldonado", side: "Cristalyn" },
  { id: "guest-griselda-hernandez", name: "Griselda Hernandez", side: "Cristalyn" },
  { id: "guest-edgar-galicia", name: "Edgar Galicia", side: "Cristalyn" },
  { id: "guest-kevin-galicia", name: "Kevin Galicia", side: "Cristalyn" },
  { id: "guest-giovanni-galicia", name: "Giovanni Galicia", side: "Cristalyn" },
  { id: "guest-marze-hernandez", name: "Marze Hernandez", side: "Cristalyn" },
  { id: "guest-zoe-mendez", name: "Zoe Mendez", side: "Cristalyn" },
  { id: "guest-daniela-montiel", name: "Daniela Montiel", side: "Cristalyn" },
  { id: "guest-vale-montiel", name: "Vale Montiel", side: "Cristalyn" },
  { id: "guest-citlali-gamez", name: "Citlali Gamez", side: "Cristalyn" },
  { id: "guest-josue-gamez", name: "Josue Gamez", side: "Cristalyn" },
  { id: "guest-virginia-pena", name: "Virginia Pena", side: "Cristalyn" },
  { id: "guest-cornelio-pena", name: "Cornelio Pena", side: "Cristalyn" },
  { id: "guest-bella-lemus", name: "Bella Lemus", side: "Cristalyn" },
  { id: "guest-kaylee-del-valle", name: "Kaylee Del Valle", side: "Cristalyn" },
  { id: "guest-cindy-ibarra", name: "Cindy Ibarra", side: "Cristalyn" },
  { id: "guest-oscar-ibarra", name: "Oscar Ibarra", side: "Cristalyn" },
  { id: "guest-samuel-ibarra", name: "Samuel Ibarra", side: "Cristalyn" },
  { id: "guest-gianna-ibarra", name: "Gianna Ibarra", side: "Cristalyn" },
  { id: "guest-timothy-murray", name: "Timothy Murray", side: "Cristalyn" },
  { id: "guest-rebecca-murray", name: "Rebecca Murray", side: "Cristalyn" },
  { id: "guest-carmen-viruete-guerrero", name: "Carmen Viruete Guerrero", side: "Cristalyn" },
  { id: "guest-hiram-guerrero-sr", name: "Hiram Guerrero Sr.", side: "Cristalyn" },
  { id: "guest-hiram-guerrero-jr", name: "Hiram Guerrero Jr.", side: "Cristalyn" },
  { id: "guest-antonio", name: "Antonio", side: "Cristalyn" },
  { id: "guest-rebecca", name: "Rebecca", side: "Cristalyn" },
  { id: "guest-juan-rodriguez", name: "Juan Rodriguez", side: "Cristalyn" },
  { id: "guest-lidia-rodriguez", name: "Lidia Rodriguez", side: "Cristalyn" },
  { id: "guest-jorge-ossorio", name: "Jorge Ossorio", side: "Cristalyn" },
  { id: "guest-lourdes-ossorio", name: "Lourdes Ossorio", side: "Cristalyn" },
  { id: "guest-guadalupe", name: "Guadalupe", side: "Cristalyn" },
  { id: "guest-elvia", name: "Elvia", side: "Cristalyn" },
  { id: "guest-rafael", name: "Rafael", side: "Cristalyn" },
  { id: "guest-araceli", name: "Araceli", side: "Cristalyn" },
  { id: "guest-anna-maria", name: "Anna Maria", side: "Cristalyn" },
  { id: "guest-daniel", name: "Daniel", side: "Cristalyn" },
  { id: "guest-victoria", name: "Victoria", side: "Cristalyn" },
  { id: "guest-jessica-2", name: "Jessica", side: "Cristalyn" },
  { id: "guest-carlos", name: "Carlos", side: "Cristalyn" },
  { id: "guest-melissa", name: "Melissa", side: "Cristalyn" },
  { id: "guest-luis", name: "Luis", side: "Cristalyn" },
  { id: "guest-fernando", name: "Fernando", side: "Cristalyn" },
  { id: "guest-erica", name: "Erica", side: "Cristalyn" },
  { id: "guest-gloria-vantassel", name: "Gloria Vantassel", side: "Cristalyn" },
  { id: "guest-john-vantassel", name: "John Vantassel", side: "Cristalyn" },
  { id: "guest-veronica-veltran", name: "Veronica Veltran", side: "Cristalyn" },
  { id: "guest-maria-ochoa", name: "Maria Ochoa", side: "Cristalyn" },
  { id: "guest-jesus-ochoa", name: "Jesus Ochoa", side: "Cristalyn" },
  { id: "guest-maribel-campos", name: "Maribel Campos", side: "Cristalyn" },
  { id: "guest-marlene", name: "Marlene", side: "Cristalyn" },
  { id: "guest-maria-campos", name: "Maria Campos", side: "Cristalyn" },
  { id: "guest-gerardo-malorquine", name: "Gerardo Malorquine", side: "Cristalyn" },
  { id: "guest-blanca", name: "Blanca", side: "Cristalyn" },
  { id: "guest-anayeli-chino", name: "Anayeli Chino", side: "Cristalyn" },
  { id: "guest-edgar-chino", name: "Edgar Chino", side: "Cristalyn" },
  { id: "guest-humberto-chino", name: "Humberto Chino", side: "Cristalyn" },
  { id: "guest-lucina-chino", name: "Lucina Chino", side: "Cristalyn" },
  { id: "guest-griselda-chino", name: "Griselda Chino", side: "Cristalyn" },
  { id: "guest-antonio-hernandez", name: "Antonio Hernandez", side: "Cristalyn" },
  { id: "guest-don-jose", name: "Don Jose", side: "Cristalyn" },
  { id: "guest-letty", name: "Letty", side: "Cristalyn" },
  { id: "guest-hernan", name: "Hernan", side: "Cristalyn" },
  { id: "guest-mariaeugenia", name: "Mariaeugenia", side: "Cristalyn" },
  { id: "guest-jocelyn-malorquine", name: "Jocelyn Malorquine", side: "Cristalyn" },
  { id: "guest-david", name: "David", side: "Cristalyn" },
  { id: "guest-norma", name: "Norma", side: "Cristalyn" },
  { id: "guest-david-jr", name: "David Jr.", side: "Cristalyn" },
  { id: "guest-camilla", name: "Camilla", side: "Cristalyn" },
  { id: "guest-adriana", name: "Adriana", side: "Cristalyn" },
  { id: "guest-susana", name: "Susana", side: "Cristalyn" },
  { id: "guest-sonia", name: "Sonia", side: "Cristalyn" },
  { id: "guest-sara", name: "Sara", side: "Cristalyn" },
  // Ben & Cristalyn
  { id: "guest-aubrey-grimes", name: "Aubrey Grimes", side: "Ben & Cristalyn" },
  { id: "guest-taylor-grimes", name: "Taylor Grimes", side: "Ben & Cristalyn" },
  { id: "guest-landon-holtzclaw", name: "Landon Holtzclaw", side: "Ben & Cristalyn" },
  { id: "guest-megan-anderson", name: "Megan Anderson", side: "Ben & Cristalyn" },
  { id: "guest-nic-friedley", name: "Nic Friedley", side: "Ben & Cristalyn" },
  { id: "guest-sarah-baker", name: "Sarah Baker", side: "Ben & Cristalyn" },
  { id: "guest-landon-baker", name: "Landon Baker", side: "Ben & Cristalyn" },
];

const SIDE_LABELS = {
  Ben: "Ben's guest",
  Cristalyn: "Cristalyn's guest",
  'Ben & Cristalyn': "Ben & Cristalyn's guest",
};

function normalize(value) {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u3400-\u9fff]+/g, ' ')
    .trim();
}

function tokens(value) {
  return normalize(value).split(/\s+/).filter(Boolean);
}

function guestHaystack(guest) {
  return normalize([guest.name, guest.chineseName].filter(Boolean).join(' '));
}

function matchScore(guest, cleanQuery, queryTokens) {
  const haystack = guestHaystack(guest);
  const name = normalize(guest.name);
  if (name === cleanQuery || haystack === cleanQuery) return 4;
  if (name.startsWith(cleanQuery) || haystack.startsWith(cleanQuery)) return 3;
  if (queryTokens.every((token) => name.split(' ').some((part) => part.startsWith(token)))) return 2;
  return 1;
}

export function hasCjk(value) {
  return /[\u3400-\u9fff]/.test(value || '');
}

export function canSearchQuery(query) {
  const trimmed = (query || '').trim();
  if (!trimmed) return false;
  return hasCjk(trimmed) || trimmed.length >= 2;
}

export function getGuestDisplayName(guest) {
  return guest.chineseName ? `${guest.name} ${guest.chineseName}` : guest.name;
}

function duplicateNameCounts(list = guestList) {
  const counts = {};
  list.forEach((guest) => {
    counts[guest.name] = (counts[guest.name] || 0) + 1;
  });
  return counts;
}

/**
 * Human-readable label that keeps duplicate names distinguishable.
 */
export function getGuestLabel(guest, list = guestList) {
  const displayName = getGuestDisplayName(guest);
  const counts = duplicateNameCounts(list);
  if (counts[guest.name] === 1 || guest.chineseName) {
    return displayName;
  }

  const sameName = list.filter((entry) => entry.name === guest.name && !entry.chineseName && entry.side === guest.side);
  if (sameName.length > 1) {
    const index = sameName.findIndex((entry) => entry.id === guest.id) + 1;
    return `${displayName} (${SIDE_LABELS[guest.side] || guest.side} ${index})`;
  }

  return `${displayName} (${SIDE_LABELS[guest.side] || guest.side})`;
}

export function getGuestHint(guest, list = guestList) {
  const counts = duplicateNameCounts(list);
  if (counts[guest.name] > 1 && !guest.chineseName) {
    const sameName = list.filter((entry) => entry.name === guest.name && !entry.chineseName && entry.side === guest.side);
    if (sameName.length > 1) {
      const index = sameName.findIndex((entry) => entry.id === guest.id) + 1;
      return `${SIDE_LABELS[guest.side] || guest.side} ${index}`;
    }
  }

  return SIDE_LABELS[guest.side] || guest.side;
}

/**
 * Search invited guests by English/pinyin name or Chinese characters.
 * Partial character input such as 惠玲 matches 黄惠玲.
 * Multi-word queries match even when a middle name sits between them,
 * so "Jose Maldonado" finds Jose Francisco Maldonado.
 */
export function searchGuests(query) {
  if (!canSearchQuery(query)) return [];

  const cleanQuery = normalize(query);
  const queryTokens = tokens(query);

  return guestList
    .filter((guest) => {
      const haystack = guestHaystack(guest);
      if (haystack.includes(cleanQuery)) return true;
      return queryTokens.length > 0 && queryTokens.every((token) => haystack.includes(token));
    })
    .sort((a, b) => matchScore(b, cleanQuery, queryTokens) - matchScore(a, cleanQuery, queryTokens));
}
