export type Answer = { answer: string; aliases?: string[]; points: number; tier: string };
export type Question = { id: string; category: string; prompt: string; examples: string; answers: Answer[] };

export const bank: Question[] = [
  {
    id: 'maryland-towns',
    category: 'MARYLAND · PLACES',
    prompt: 'Name a town or city in Maryland.',
    examples: 'Baltimore, Rockville, Cumberland, or Crisfield',
    answers: [
      { answer: 'Baltimore', points: 8, tier: 'COMMON' },
      { answer: 'Rockville', points: 14, tier: 'COMMON' },
      { answer: 'Bethesda', points: 16, tier: 'COMMON' },
      { answer: 'Gaithersburg', points: 22, tier: 'FAMILIAR' },
      { answer: 'Frederick', points: 24, tier: 'FAMILIAR' },
      { answer: 'Annapolis', points: 26, tier: 'FAMILIAR' },
      { answer: 'Hagerstown', points: 35, tier: 'UNCOMMON' },
      { answer: 'Easton', points: 48, tier: 'UNCOMMON' },
      { answer: 'Frostburg', points: 62, tier: 'RARE' },
      { answer: 'Crisfield', points: 76, tier: 'VERY RARE' },
      { answer: 'Lonaconing', points: 90, tier: 'ULTRA RARE' },
      { answer: 'Westernport', points: 100, tier: 'ULTRA RARE' }
    ]
  },
  {
    id: 'national-parks',
    category: 'NATURE · NATIONAL PARKS',
    prompt: 'Name a U.S. national park.',
    examples: 'Yellowstone, Acadia, Congaree, or Great Basin',
    answers: [
      { answer: 'Yellowstone', points: 8, tier: 'COMMON' },
      { answer: 'Yosemite', points: 12, tier: 'COMMON' },
      { answer: 'Grand Canyon', points: 14, tier: 'COMMON' },
      { answer: 'Zion', points: 20, tier: 'FAMILIAR' },
      { answer: 'Acadia', points: 28, tier: 'UNCOMMON' },
      { answer: 'Everglades', points: 32, tier: 'UNCOMMON' },
      { answer: 'Pinnacles', points: 56, tier: 'RARE' },
      { answer: 'Congaree', points: 68, tier: 'RARE' },
      { answer: 'Great Basin', points: 78, tier: 'VERY RARE' },
      { answer: 'Guadalupe Mountains', points: 88, tier: 'ULTRA RARE' },
      { answer: 'Isle Royale', points: 100, tier: 'ULTRA RARE' }
    ]
  },
  {
    id: 'african-countries',
    category: 'WORLD · GEOGRAPHY',
    prompt: 'Name a country in Africa.',
    examples: 'Nigeria, Kenya, Lesotho, or São Tomé and Príncipe',
    answers: [
      { answer: 'Nigeria', points: 8, tier: 'COMMON' },
      { answer: 'Egypt', points: 10, tier: 'COMMON' },
      { answer: 'South Africa', points: 12, tier: 'COMMON' },
      { answer: 'Kenya', points: 18, tier: 'FAMILIAR' },
      { answer: 'Morocco', points: 22, tier: 'FAMILIAR' },
      { answer: 'Ghana', points: 30, tier: 'UNCOMMON' },
      { answer: 'Botswana', points: 42, tier: 'UNCOMMON' },
      { answer: 'Lesotho', points: 68, tier: 'RARE' },
      { answer: 'Eswatini', aliases: ['Swaziland'], points: 78, tier: 'VERY RARE' },
      { answer: 'Comoros', points: 88, tier: 'ULTRA RARE' },
      { answer: 'São Tomé and Príncipe', aliases: ['Sao Tome and Principe'], points: 100, tier: 'ULTRA RARE' }
    ]
  },
  {
    id: 'maryland-rivers',
    category: 'MARYLAND · GEOGRAPHY',
    prompt: 'Name a river in Maryland.',
    examples: 'Potomac, Patuxent, Youghiogheny, or Wicomico',
    answers: [
      { answer: 'Potomac', aliases: ['Potomac River'], points: 8, tier: 'COMMON' },
      { answer: 'Patuxent', aliases: ['Patuxent River'], points: 20, tier: 'FAMILIAR' },
      { answer: 'Susquehanna', aliases: ['Susquehanna River'], points: 24, tier: 'FAMILIAR' },
      { answer: 'Choptank', aliases: ['Choptank River'], points: 34, tier: 'UNCOMMON' },
      { answer: 'Monocacy', aliases: ['Monocacy River'], points: 42, tier: 'UNCOMMON' },
      { answer: 'Gunpowder', aliases: ['Gunpowder River'], points: 54, tier: 'RARE' },
      { answer: 'Youghiogheny', aliases: ['Youghiogheny River'], points: 72, tier: 'VERY RARE' },
      { answer: 'Wicomico', aliases: ['Wicomico River'], points: 82, tier: 'VERY RARE' },
      { answer: 'Pocomoke', aliases: ['Pocomoke River'], points: 92, tier: 'ULTRA RARE' },
      { answer: 'Nanticoke', aliases: ['Nanticoke River'], points: 100, tier: 'ULTRA RARE' }
    ]
  },
  {
    id: 'maryland-colleges',
    category: 'MARYLAND · EDUCATION',
    prompt: 'Name a college or university in Maryland.',
    examples: 'UMD, Johns Hopkins, St. Mary’s College, or Hood College',
    answers: [
      { answer: 'University of Maryland', aliases: ['UMD', 'University of Maryland College Park'], points: 8, tier: 'COMMON' },
      { answer: 'Johns Hopkins', aliases: ['Johns Hopkins University', 'JHU'], points: 12, tier: 'COMMON' },
      { answer: 'Towson', aliases: ['Towson University'], points: 20, tier: 'FAMILIAR' },
      { answer: 'UMBC', aliases: ['University of Maryland Baltimore County'], points: 24, tier: 'FAMILIAR' },
      { answer: 'Salisbury University', aliases: ['Salisbury'], points: 34, tier: 'UNCOMMON' },
      { answer: 'St. Mary’s College of Maryland', aliases: ['St Marys College of Maryland', 'St Marys College'], points: 52, tier: 'RARE' },
      { answer: 'Hood College', aliases: ['Hood'], points: 62, tier: 'RARE' },
      { answer: 'Washington College', points: 76, tier: 'VERY RARE' },
      { answer: 'McDaniel College', aliases: ['McDaniel'], points: 88, tier: 'ULTRA RARE' },
      { answer: 'Bowie State University', aliases: ['Bowie State'], points: 100, tier: 'ULTRA RARE' }
    ]
  },
  {
    id: 'bird-species',
    category: 'NATURE · BIRDS',
    prompt: 'Name a bird species found in Maryland.',
    examples: 'American robin, osprey, bobolink, or prothonotary warbler',
    answers: [
      { answer: 'American robin', aliases: ['Robin'], points: 8, tier: 'COMMON' },
      { answer: 'Bald eagle', points: 12, tier: 'COMMON' },
      { answer: 'Blue jay', points: 18, tier: 'FAMILIAR' },
      { answer: 'Osprey', points: 26, tier: 'FAMILIAR' },
      { answer: 'Great blue heron', points: 36, tier: 'UNCOMMON' },
      { answer: 'Northern cardinal', aliases: ['Cardinal'], points: 40, tier: 'UNCOMMON' },
      { answer: 'Bobolink', points: 68, tier: 'RARE' },
      { answer: 'Prothonotary warbler', points: 84, tier: 'VERY RARE' },
      { answer: 'Cerulean warbler', points: 94, tier: 'ULTRA RARE' },
      { answer: 'Red knot', points: 100, tier: 'ULTRA RARE' }
    ]
  },
  {
    id: 'phs-activities',
    category: 'POOLesVILLE · SCHOOL LIFE',
    prompt: 'Name a type of extracurricular activity a student can take part in at a high school.',
    examples: 'Robotics, Science Olympiad, debate, or yearbook',
    answers: [
      { answer: 'Student government', aliases: ['SGA', 'student council'], points: 10, tier: 'COMMON' },
      { answer: 'Basketball', points: 12, tier: 'COMMON' },
      { answer: 'Drama', aliases: ['theater', 'theatre'], points: 18, tier: 'FAMILIAR' },
      { answer: 'Debate', points: 24, tier: 'FAMILIAR' },
      { answer: 'Robotics', points: 32, tier: 'UNCOMMON' },
      { answer: 'Science Olympiad', points: 42, tier: 'UNCOMMON' },
      { answer: 'Model United Nations', aliases: ['MUN'], points: 54, tier: 'RARE' },
      { answer: 'Academic team', points: 66, tier: 'RARE' },
      { answer: 'Envirothon', points: 82, tier: 'VERY RARE' },
      { answer: 'Science Bowl', points: 100, tier: 'ULTRA RARE' }
    ]
  }
];
