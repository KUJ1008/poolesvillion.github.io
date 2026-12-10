export type Answer = { answer: string; aliases?: string[]; points: number; tier: string };
export type Question = { id: string; category: string; prompt: string; examples: string; answers: Answer[] };

export const bank: Question[] = [
  {
    id: 'maryland-towns',
    category: 'MARYLAND · PLACES',
    prompt: 'Name a town or city in Maryland.',
    examples: 'Baltimore, Rockville, Cumberland, or Crisfield',
    answers: [
      { answer: 'Baltimore', points: 10, tier: 'COMMON' },
      { answer: 'Rockville', points: 10, tier: 'COMMON' },
      { answer: 'Bethesda', points: 10, tier: 'COMMON' },
      { answer: 'Gaithersburg', points: 30, tier: 'UNCOMMON' },
      { answer: 'Frederick', points: 30, tier: 'UNCOMMON' },
      { answer: 'Annapolis', points: 30, tier: 'UNCOMMON' },
      { answer: 'Hagerstown', points: 30, tier: 'UNCOMMON' },
      { answer: 'Easton', points: 60, tier: 'RARE' },
      { answer: 'Frostburg', points: 60, tier: 'RARE' },
      { answer: 'Crisfield', points: 85, tier: 'ULTRA RARE' },
      { answer: 'Lonaconing', points: 85, tier: 'ULTRA RARE' },
      { answer: 'Westernport', points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'national-parks',
    category: 'NATURE · NATIONAL PARKS',
    prompt: 'Name a U.S. national park.',
    examples: 'Yellowstone, Acadia, Congaree, or Great Basin',
    answers: [
      { answer: 'Yellowstone', points: 10, tier: 'COMMON' },
      { answer: 'Yosemite', points: 10, tier: 'COMMON' },
      { answer: 'Grand Canyon', points: 10, tier: 'COMMON' },
      { answer: 'Zion', points: 30, tier: 'UNCOMMON' },
      { answer: 'Acadia', points: 30, tier: 'UNCOMMON' },
      { answer: 'Everglades', points: 30, tier: 'UNCOMMON' },
      { answer: 'Pinnacles', points: 60, tier: 'RARE' },
      { answer: 'Congaree', points: 60, tier: 'RARE' },
      { answer: 'Great Basin', points: 85, tier: 'ULTRA RARE' },
      { answer: 'Guadalupe Mountains', points: 85, tier: 'ULTRA RARE' },
      { answer: 'Isle Royale', points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'african-countries',
    category: 'WORLD · GEOGRAPHY',
    prompt: 'Name a country in Africa.',
    examples: 'Nigeria, Kenya, Lesotho, or São Tomé and Príncipe',
    answers: [
      { answer: 'Nigeria', points: 10, tier: 'COMMON' },
      { answer: 'Egypt', points: 10, tier: 'COMMON' },
      { answer: 'South Africa', points: 10, tier: 'COMMON' },
      { answer: 'Kenya', points: 10, tier: 'COMMON' },
      { answer: 'Morocco', points: 30, tier: 'UNCOMMON' },
      { answer: 'Ghana', points: 30, tier: 'UNCOMMON' },
      { answer: 'Botswana', points: 60, tier: 'RARE' },
      { answer: 'Lesotho', points: 60, tier: 'RARE' },
      { answer: 'Eswatini', aliases: ['Swaziland'], points: 85, tier: 'ULTRA RARE' },
      { answer: 'Comoros', points: 85, tier: 'ULTRA RARE' },
      { answer: 'São Tomé and Príncipe', aliases: ['Sao Tome and Principe'], points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'maryland-rivers',
    category: 'MARYLAND · GEOGRAPHY',
    prompt: 'Name a river in Maryland.',
    examples: 'Potomac, Patuxent, Youghiogheny, or Wicomico',
    answers: [
      { answer: 'Potomac', aliases: ['Potomac River'], points: 10, tier: 'COMMON' },
      { answer: 'Patuxent', aliases: ['Patuxent River'], points: 30, tier: 'UNCOMMON' },
      { answer: 'Susquehanna', aliases: ['Susquehanna River'], points: 30, tier: 'UNCOMMON' },
      { answer: 'Choptank', aliases: ['Choptank River'], points: 30, tier: 'UNCOMMON' },
      { answer: 'Monocacy', aliases: ['Monocacy River'], points: 60, tier: 'RARE' },
      { answer: 'Gunpowder', aliases: ['Gunpowder River'], points: 60, tier: 'RARE' },
      { answer: 'Youghiogheny', aliases: ['Youghiogheny River'], points: 85, tier: 'ULTRA RARE' },
      { answer: 'Wicomico', aliases: ['Wicomico River'], points: 85, tier: 'ULTRA RARE' },
      { answer: 'Pocomoke', aliases: ['Pocomoke River'], points: 85, tier: 'ULTRA RARE' },
      { answer: 'Nanticoke', aliases: ['Nanticoke River'], points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'maryland-colleges',
    category: 'MARYLAND · EDUCATION',
    prompt: 'Name a college or university in Maryland.',
    examples: 'UMD, Johns Hopkins, St. Mary’s College, or Hood College',
    answers: [
      { answer: 'University of Maryland', aliases: ['UMD', 'University of Maryland College Park'], points: 10, tier: 'COMMON' },
      { answer: 'Johns Hopkins', aliases: ['Johns Hopkins University', 'JHU'], points: 10, tier: 'COMMON' },
      { answer: 'Towson', aliases: ['Towson University'], points: 30, tier: 'UNCOMMON' },
      { answer: 'UMBC', aliases: ['University of Maryland Baltimore County'], points: 30, tier: 'UNCOMMON' },
      { answer: 'Salisbury University', aliases: ['Salisbury'], points: 30, tier: 'UNCOMMON' },
      { answer: 'St. Mary’s College of Maryland', aliases: ['St Marys College of Maryland', 'St Marys College'], points: 60, tier: 'RARE' },
      { answer: 'Hood College', aliases: ['Hood'], points: 60, tier: 'RARE' },
      { answer: 'Washington College', points: 85, tier: 'ULTRA RARE' },
      { answer: 'McDaniel College', aliases: ['McDaniel'], points: 85, tier: 'ULTRA RARE' },
      { answer: 'Bowie State University', aliases: ['Bowie State'], points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'bird-species',
    category: 'NATURE · BIRDS',
    prompt: 'Name a bird species found in Maryland.',
    examples: 'American robin, osprey, bobolink, or prothonotary warbler',
    answers: [
      { answer: 'American robin', aliases: ['Robin'], points: 10, tier: 'COMMON' },
      { answer: 'Bald eagle', points: 10, tier: 'COMMON' },
      { answer: 'Blue jay', points: 10, tier: 'COMMON' },
      { answer: 'Osprey', points: 30, tier: 'UNCOMMON' },
      { answer: 'Great blue heron', points: 30, tier: 'UNCOMMON' },
      { answer: 'Northern cardinal', aliases: ['Cardinal'], points: 60, tier: 'RARE' },
      { answer: 'Bobolink', points: 60, tier: 'RARE' },
      { answer: 'Prothonotary warbler', points: 85, tier: 'ULTRA RARE' },
      { answer: 'Cerulean warbler', points: 85, tier: 'ULTRA RARE' },
      { answer: 'Red knot', points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'phs-activities',
    category: 'POOLesVILLE · SCHOOL LIFE',
    prompt: 'Name a type of extracurricular activity a student can take part in at a high school.',
    examples: 'Robotics, Science Olympiad, debate, or yearbook',
    answers: [
      { answer: 'Student government', aliases: ['SGA', 'student council'], points: 10, tier: 'COMMON' },
      { answer: 'Basketball', points: 10, tier: 'COMMON' },
      { answer: 'Drama', aliases: ['theater', 'theatre'], points: 10, tier: 'COMMON' },
      { answer: 'Debate', points: 30, tier: 'UNCOMMON' },
      { answer: 'Robotics', points: 30, tier: 'UNCOMMON' },
      { answer: 'Science Olympiad', points: 60, tier: 'RARE' },
      { answer: 'Model United Nations', aliases: ['MUN'], points: 60, tier: 'RARE' },
      { answer: 'Academic team', points: 60, tier: 'RARE' },
      { answer: 'Envirothon', points: 85, tier: 'ULTRA RARE' },
      { answer: 'Science Bowl', points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  }
];
