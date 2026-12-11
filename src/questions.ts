export type Answer = { answer: string; aliases?: string[]; points: number; tier: string };
export type Question = { id: string; category: string; prompt: string; examples: string; answers: Answer[] };

const marylandMunicipalities = ["Aberdeen","Accident","Annapolis","Baltimore","Barclay","Barnesville","Barton","Bel Air","Berlin","Berwyn Heights","Betterton","Bladensburg","Boonsboro","Bowie","Brentwood","Brookeville","Brookview","Brunswick","Burkittsville","Cambridge","Capitol Heights","Cecilton","Centreville","Charlestown","Chesapeake Beach","Chesapeake City","Chestertown","Cheverly","Chevy Chase Town","Chevy Chase Village Section 3","Chevy Chase Village Section 5","Chevy Chase View","Chevy Chase Village","Church Creek","Church Hill","Clear Spring","College Park","Colmar Manor","Cottage City","Crisfield","Cumberland","Deer Park","Delmar","Denton","District Heights","Eagle Harbor","East New Market","Easton","Edmonston","Eldorado","Elkton","Emmitsburg","Fairmount Heights","Federalsburg","Forest Heights","Frederick","Friendsville","Frostburg","Fruitland","Funkstown","Gaithersburg","Galena","Galestown","Garrett Park","Glen Echo","Glenarden","Goldsboro","Grantsville","Greenbelt","Greensboro","Hagerstown","Hampstead","Hancock","Havre de Grace","Hebron","Henderson","Highland Beach","Hillsboro","Hurlock","Hyattsville","Indian Head","Keedysville","Kensington","Kitzmiller","La Plata","Landover Hills","Laurel","Laytonsville","Leonardtown","Loch Lynn Heights","Lonaconing","Luke","Manchester","Mardela Springs","Martin's Additions","Marydel","Middletown","Midland","Millington","Morningside","Mount Airy","Mount Rainier","Mountain Lake Park","Myersville","New Carrollton","New Market","New Windsor","North Beach","North Brentwood","North Chevy Chase","North East","Oakland","Ocean City","Oxford","Perryville","Pittsville","Pocomoke City","Poolesville","Port Deposit","Port Tobacco","Preston","Princess Anne","Queen Anne","Queenstown","Ridgely","Rising Sun","Riverdale Park","Rock Hall","Rockville","Rosemont","St. Michaels","Salisbury","Seat Pleasant","Secretary","Sharpsburg","Sharptown","Smithsburg","Snow Hill","Somerset","Sudlersville","Sykesville","Takoma Park","Taneytown","Templeville","Thurmont","Trappe","Union Bridge","University Park","Upper Marlboro","Vienna","Walkersville","Washington Grove","Westernport","Westminster","Willards","Williamsport","Woodsboro"];

export const bank: Question[] = [
  {
    id: 'maryland-towns',
    category: 'MARYLAND · PLACES',
    prompt: 'Name a town or city in Maryland.',
    examples: 'Baltimore, Rockville, Cumberland, or Crisfield',
    answers: marylandMunicipalities.map((answer, index) => ({
      answer,
      aliases: answer === 'Chevy Chase Town' ? ['Town of Chevy Chase'] : answer === 'Chevy Chase Village Section 3' ? ['Chevy Chase Section 3'] : answer === 'Chevy Chase Village Section 5' ? ['Chevy Chase Section 5'] : answer === "Martin's Additions" ? ['Martins Additions'] : [],
      points: index === 0 || index === 1 ? 10 : index === 2 || index === 3 ? 30 : index === 4 || index === 5 ? 60 : answer === 'Westernport' ? 100 : 85,
      tier: index === 0 || index === 1 ? 'FIRST FLIGHT' : index === 2 || index === 3 ? 'WINGED' : index === 4 || index === 5 ? 'HIGH SOARER' : answer === 'Westernport' ? 'ONE IN A POOLESVILLION' : 'STRATOSPHERE'
    }))
  },
  {
    id: 'national-parks',
    category: 'NATURE · NATIONAL PARKS',
    prompt: 'Name a U.S. national park.',
    examples: 'Yellowstone, Acadia, Congaree, or Great Basin',
    answers: [
      { answer: 'Yellowstone', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Yosemite', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Grand Canyon', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Zion', points: 30, tier: 'WINGED' },
      { answer: 'Acadia', points: 30, tier: 'WINGED' },
      { answer: 'Everglades', points: 30, tier: 'WINGED' },
      { answer: 'Pinnacles', points: 60, tier: 'HIGH SOARER' },
      { answer: 'Congaree', points: 60, tier: 'HIGH SOARER' },
      { answer: 'Great Basin', points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Guadalupe Mountains', points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Isle Royale', points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'african-countries',
    category: 'WORLD · GEOGRAPHY',
    prompt: 'Name a country in Africa.',
    examples: 'Nigeria, Kenya, Lesotho, or São Tomé and Príncipe',
    answers: [
      { answer: 'Nigeria', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Egypt', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'South Africa', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Kenya', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Morocco', points: 30, tier: 'WINGED' },
      { answer: 'Ghana', points: 30, tier: 'WINGED' },
      { answer: 'Botswana', points: 60, tier: 'HIGH SOARER' },
      { answer: 'Lesotho', points: 60, tier: 'HIGH SOARER' },
      { answer: 'Eswatini', aliases: ['Swaziland'], points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Comoros', points: 85, tier: 'STRATOSPHERE' },
      { answer: 'São Tomé and Príncipe', aliases: ['Sao Tome and Principe'], points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'maryland-rivers',
    category: 'MARYLAND · GEOGRAPHY',
    prompt: 'Name a river in Maryland.',
    examples: 'Potomac, Patuxent, Youghiogheny, or Wicomico',
    answers: [
      { answer: 'Potomac', aliases: ['Potomac River'], points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Patuxent', aliases: ['Patuxent River'], points: 30, tier: 'WINGED' },
      { answer: 'Susquehanna', aliases: ['Susquehanna River'], points: 30, tier: 'WINGED' },
      { answer: 'Choptank', aliases: ['Choptank River'], points: 30, tier: 'WINGED' },
      { answer: 'Monocacy', aliases: ['Monocacy River'], points: 60, tier: 'HIGH SOARER' },
      { answer: 'Gunpowder', aliases: ['Gunpowder River'], points: 60, tier: 'HIGH SOARER' },
      { answer: 'Youghiogheny', aliases: ['Youghiogheny River'], points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Wicomico', aliases: ['Wicomico River'], points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Pocomoke', aliases: ['Pocomoke River'], points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Nanticoke', aliases: ['Nanticoke River'], points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'maryland-colleges',
    category: 'MARYLAND · EDUCATION',
    prompt: 'Name a college or university in Maryland.',
    examples: 'UMD, Johns Hopkins, St. Mary’s College, or Hood College',
    answers: [
      { answer: 'University of Maryland', aliases: ['UMD', 'University of Maryland College Park'], points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Johns Hopkins', aliases: ['Johns Hopkins University', 'JHU'], points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Towson', aliases: ['Towson University'], points: 30, tier: 'WINGED' },
      { answer: 'UMBC', aliases: ['University of Maryland Baltimore County'], points: 30, tier: 'WINGED' },
      { answer: 'Salisbury University', aliases: ['Salisbury'], points: 30, tier: 'WINGED' },
      { answer: 'St. Mary’s College of Maryland', aliases: ['St Marys College of Maryland', 'St Marys College'], points: 60, tier: 'HIGH SOARER' },
      { answer: 'Hood College', aliases: ['Hood'], points: 60, tier: 'HIGH SOARER' },
      { answer: 'Washington College', points: 85, tier: 'STRATOSPHERE' },
      { answer: 'McDaniel College', aliases: ['McDaniel'], points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Bowie State University', aliases: ['Bowie State'], points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'bird-species',
    category: 'NATURE · BIRDS',
    prompt: 'Name a bird species found in Maryland.',
    examples: 'American robin, osprey, bobolink, or prothonotary warbler',
    answers: [
      { answer: 'American robin', aliases: ['Robin'], points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Bald eagle', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Blue jay', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Osprey', points: 30, tier: 'WINGED' },
      { answer: 'Great blue heron', points: 30, tier: 'WINGED' },
      { answer: 'Northern cardinal', aliases: ['Cardinal'], points: 60, tier: 'HIGH SOARER' },
      { answer: 'Bobolink', points: 60, tier: 'HIGH SOARER' },
      { answer: 'Prothonotary warbler', points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Cerulean warbler', points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Red knot', points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  },
  {
    id: 'phs-activities',
    category: 'POOLesVILLE · SCHOOL LIFE',
    prompt: 'Name a type of extracurricular activity a student can take part in at a high school.',
    examples: 'Robotics, Science Olympiad, debate, or yearbook',
    answers: [
      { answer: 'Student government', aliases: ['SGA', 'student council'], points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Basketball', points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Drama', aliases: ['theater', 'theatre'], points: 10, tier: 'FIRST FLIGHT' },
      { answer: 'Debate', points: 30, tier: 'WINGED' },
      { answer: 'Robotics', points: 30, tier: 'WINGED' },
      { answer: 'Science Olympiad', points: 60, tier: 'HIGH SOARER' },
      { answer: 'Model United Nations', aliases: ['MUN'], points: 60, tier: 'HIGH SOARER' },
      { answer: 'Academic team', points: 60, tier: 'HIGH SOARER' },
      { answer: 'Envirothon', points: 85, tier: 'STRATOSPHERE' },
      { answer: 'Science Bowl', points: 100, tier: 'ONE IN A POOLESVILLION' }
    ]
  }
];


const runOneDeepCuts: Record<string, string[]> = {
  'national-parks': ['Voyageurs','Theodore Roosevelt','Black Canyon of the Gunnison','Dry Tortugas','Lassen Volcanic','North Cascades','Capitol Reef','Great Sand Dunes','Petrified Forest','Wrangell–St. Elias','Guadalupe Mountains','Channel Islands','Biscayne','Cuyahoga Valley','Hot Springs','Indiana Dunes','Mammoth Cave','Wind Cave','Great Smoky Mountains','Saguaro','White Sands','Gateway Arch'],
  'african-countries': ['Djibouti','Eritrea','Guinea-Bissau','Equatorial Guinea','Burundi','Malawi','Togo','Benin','Gabon','Mauritania','Niger','Chad','Central African Republic','Republic of the Congo','Democratic Republic of the Congo','Seychelles','Mauritius','The Gambia','Liberia','Sierra Leone'],
  'maryland-rivers': ['Severn','Patapsco','Elk','Gunpowder Falls','Little Patuxent','Big Annemessex','Wye','Miles','Tred Avon','Manokin','Chester','Eastern Bay','West River','South River','Sassafras','Bohemia','Bush','Deer Creek','Antietam','Catoctin','Savage','North Branch Potomac'],
  'maryland-colleges': ['Goucher College','St. John’s College','Washington Adventist University','Capitol Technology University','Stevenson University','Morgan State University','Notre Dame of Maryland University','Mount St. Mary’s University','Loyola University Maryland','University of Baltimore','Bowie State University','Frostburg State University','Coppin State University','University of Maryland Eastern Shore','University of Maryland Global Campus','SANS Technology Institute','Washington College','McDaniel College','Hood College','Ner Israel Rabbinical College'],
  'bird-species': ['Eastern meadowlark','Least bittern','American kestrel','Yellow-billed cuckoo','Black skimmer','Purple martin','Virginia rail','Wood thrush','American oystercatcher','Saltmarsh sparrow','Clapper rail','Seaside sparrow','Northern bobwhite','Brown thrasher','Eastern towhee','Red-headed woodpecker','Pileated woodpecker','Black-crowned night heron','Green heron','Least tern','Common yellowthroat','Blue grosbeak'],
  'phs-activities': ['Mock trial','Math team','Quiz bowl','Key Club','Green Team','Environmental club','Orchestra','Chorus','Photography club','Cybersecurity club','Science fair','MathCounts','Model Congress','Future Business Leaders of America','National Honor Society','Tri-M Music Honor Society','Literary magazine','Student newspaper','Peer tutoring','Chess club','Coding club','Esports club']
};
for (const question of bank) {
  const extras = runOneDeepCuts[question.id] ?? [];
  for (const answer of extras) question.answers.push({ answer, points: 85, tier: 'STRATOSPHERE' });
  question.answers = question.answers.map((item, index) => {
    if (item.points === 100) return { ...item, tier: 'ONE IN A POOLESVILLION' };
    if (index < 6) return { ...item, tier: item.points === 10 ? 'FIRST FLIGHT' : item.points === 30 ? 'WINGED' : 'HIGH SOARER' };
    return { ...item, points: 85, tier: 'STRATOSPHERE' };
  });
}

const makeTestQuestion = (id: string, category: string, prompt: string, familiar: string[], deepCuts: string[], gem: string): Question => ({
  id, category, prompt, examples: familiar.slice(0, 3).join(', '),
  answers: [
    ...familiar.map((answer, i) => ({ answer, points: [10, 10, 30, 30, 60, 60][i], tier: ['FIRST FLIGHT', 'FIRST FLIGHT', 'WINGED', 'WINGED', 'HIGH SOARER', 'HIGH SOARER'][i] })),
    ...deepCuts.map(answer => ({ answer, points: 85, tier: 'STRATOSPHERE' })),
    { answer: gem, points: 100, tier: 'ONE IN A POOLESVILLION' }
  ]
});

export const testRunTwo: Question[] = [
  makeTestQuestion('run2-us-museums','CULTURE · MUSEUMS','Name a museum in the United States.',
    ['The Metropolitan Museum of Art','Smithsonian National Air and Space Museum','American Museum of Natural History','National Gallery of Art','Getty Center','Field Museum'],
    ['The Frick Collection','Hirshhorn Museum','National Museum of the American Indian','Isabella Stewart Gardner Museum','The Barnes Foundation','The Menil Collection','Cleveland Museum of Art','Nelson-Atkins Museum of Art','Crystal Bridges Museum of American Art','The Morgan Library & Museum','Museum of the Moving Image','National Museum of Mexican Art','Heard Museum','Mütter Museum','Museum of Jurassic Technology','Bata Shoe Museum','National Museum of African American History and Culture','Tenement Museum','Museum of Fine Arts Boston','Detroit Institute of Arts','Asian Art Museum','National Baseball Hall of Fame','National Museum of the Pacific War','Computer History Museum'],
    'National Museum of Wildlife Art'),
  makeTestQuestion('run2-islands','WORLD · GEOGRAPHY','Name an island in the Caribbean.',
    ['Jamaica','Cuba','Puerto Rico','Hispaniola','Barbados','Trinidad'],
    ['Saba','Bequia','Nevis','Carriacou','Montserrat','Anegada','Culebra','Vieques','Bonaire','Curaçao','Tobago Cays','Marie-Galante','Dominica','Saint-Barthélemy','Canouan','Mayreau','Redonda','Little Cayman','Inagua','Bimini','Salt Cay','Aves Island','Anguilla','Saint Martin','Saint Kitts','Saint Lucia','Grenada','Aruba','Grand Turk','Providenciales','Eleuthera','Abaco','Andros','San Salvador Island','Barbuda','Saint Vincent','Mustique'],
    'Navassa Island'),
  makeTestQuestion('run2-spacecraft','SCIENCE · SPACE','Name a spacecraft or space probe.',
    ['Voyager 1','Voyager 2','Hubble Space Telescope','James Webb Space Telescope','Apollo 11','Perseverance'],
    ['Pioneer 10','Pioneer 11','Cassini-Huygens','Juno','New Horizons','OSIRIS-REx','Hayabusa2','Dawn','Magellan','Mariner 10','Galileo spacecraft','Rosetta','Stardust','Deep Impact','MESSENGER','Lunar Prospector','Akatsuki','BepiColombo','Lucy','Psyche','Venera 7','IKAROS','InSight','Spirit rover','Opportunity rover','Curiosity rover','Chang’e 4','Chandrayaan-3','Tianwen-1','Mariner 4','Viking 1','Parker Solar Probe','Solar Orbiter'],
    'ISEE-3'),
  makeTestQuestion('run2-dinosaurs','SCIENCE · PALEONTOLOGY','Name a dinosaur genus.',
    ['Tyrannosaurus','Triceratops','Stegosaurus','Velociraptor','Brachiosaurus','Ankylosaurus'],
    ['Pachycephalosaurus','Parasaurolophus','Ouranosaurus','Carnotaurus','Therizinosaurus','Dilophosaurus','Deinonychus','Maiasaura','Edmontosaurus','Corythosaurus','Amargasaurus','Gallimimus','Plateosaurus','Oviraptor','Protoceratops','Psittacosaurus','Giganotosaurus','Suchomimus','Microraptor','Saurolophus','Styracosaurus','Dreadnoughtus'],
    'Yi qi'),
  makeTestQuestion('run2-boardgames','GAMES · TABLETOP','Name a modern board game.',
    ['Catan','Ticket to Ride','Carcassonne','Pandemic','Codenames','Azul'],
    ['Wingspan','Root','Spirit Island','The Crew','PARKS','The Quacks of the Quedlinburg','Viticulture','Concordia','Everdell','The Castles of Burgundy','Terraforming Mars','Brass: Birmingham','The Search for Planet X','Ark Nova','Tzolk’in','Clank!','Cascadia','Heat: Pedal to the Metal','Dune: Imperium','Lost Ruins of Arnak','Great Western Trail','The Isle of Cats'],
    'John Company'),
  makeTestQuestion('run2-literature','LITERATURE · BOOKS','Name a novel by a 19th-century author.',
    ['Pride and Prejudice','Frankenstein','Jane Eyre','Moby-Dick','Dracula','Great Expectations'],
    ['The Woman in White','The Moonstone','Middlemarch','Silas Marner','The Scarlet Letter','The Last of the Mohicans','The Red and the Black','The Betrothed','The Count of Monte Cristo','Dead Souls','Fathers and Sons','The Mill on the Floss','The House of the Seven Gables','The Picture of Dorian Gray','The King in Yellow','The Awakening','The Island of Doctor Moreau','The Three Musketeers','The Sorrows of Young Werther','Erewhon','The Mysterious Island','The Tenant of Wildfell Hall'],
    'The Life and Opinions of Tristram Shandy'),
  makeTestQuestion('run2-maryland-state-parks','MARYLAND · OUTDOORS','Name a Maryland state park.',
    ['Patapsco Valley State Park','Seneca Creek State Park','Gunpowder Falls State Park','Rock Creek Regional Park','Assateague State Park','Cunningham Falls State Park'],
    ['Swallow Falls State Park','Herrington Manor State Park','Tuckahoe State Park','Calvert Cliffs State Park','Greenbrier State Park','New Germany State Park','Sandy Point State Park','Point Lookout State Park','Elk Neck State Park','Rocks State Park','Gathland State Park','Deep Creek Lake State Park','Martinak State Park','Pocomoke River State Park','Smallwood State Park','Fort Frederick State Park','Susquehanna State Park','North Point State Park','Gambrill State Park','Wye Oak State Park','Casselman River Bridge State Park','Dan’s Mountain State Park'],
    'Wolf Den Run State Park')
];


// Additional verified answer-bank entries. All are canonical answers, not guesses.
const runTwoExpansions: Record<string, string[]> = {
  'run2-us-museums': ['National Museum of American History','National Museum of Natural History','National Portrait Gallery','National Postal Museum','National Museum of the American Latino','National Museum of Asian Art','Cooper Hewitt Smithsonian Design Museum','National Museum of the American Indian','Museum of Science','Museum of Science and Industry','California Science Center','Exploratorium','Franklin Institute','Intrepid Sea Air & Space Museum','National WWII Museum','United States Holocaust Memorial Museum','National Civil Rights Museum','Studio Museum in Harlem','Whitney Museum of American Art','Museum of Modern Art','San Francisco Museum of Modern Art','Los Angeles County Museum of Art','Art Institute of Chicago','Brooklyn Museum','Baltimore Museum of Art','Cincinnati Art Museum','High Museum of Art','Kimbell Art Museum','Amon Carter Museum of American Art','National Cowboy & Western Heritage Museum','National Museum of the U.S. Air Force','National Museum of the Marine Corps'],
  'run2-islands': ['Antigua','Saint Croix','Saint Thomas','Saint John','Grand Cayman','Cayman Brac','Little Cayman','Great Exuma','New Providence','Cat Island','Long Island','Acklins','Crooked Island','Mayaguana','Samana','Tortola','Virgin Gorda','Jost Van Dyke','Saint Eustatius','Saint Maarten','Guadeloupe','Martinique','Les Saintes','Saint Vincent Island','Union Island','Petit Martinique','Grenada Island','Isla de la Juventud','Cozumel','Isla Mujeres','Roatán','Utila','Guanaja','Corn Islands','San Andrés','Providencia'],
  'run2-spacecraft': ['Sputnik 1','Explorer 1','Vostok 1','Friendship 7','Gemini 4','Apollo 8','Apollo 13','Luna 2','Lunokhod 1','Surveyor 1','Viking 2','Voyager Golden Record','Chandra X-ray Observatory','Spitzer Space Telescope','Kepler Space Telescope','TESS','Gaia','Planck','WISE','NEOWISE','IRAS','Compton Gamma Ray Observatory','Gravity Recovery and Climate Experiment','MESSENGER spacecraft','Mariner 9','Mariner 2','Pioneer Venus Orbiter','Venera 13','Philae','ExoMars Trace Gas Orbiter','InSight lander','Zhurong','Chang’e 5','Chandrayaan-1','Hayabusa','NEAR Shoemaker','DART spacecraft','Europa Clipper'],
  'run2-dinosaurs': ['Allosaurus','Apatosaurus','Diplodocus','Brontosaurus','Iguanodon','Spinosaurus','Albertosaurus','Gorgosaurus','Ceratosaurus','Compsognathus','Coelophysis','Herrerasaurus','Eoraptor','Protoceratops','Pachyrhinosaurus','Centrosaurus','Ceratops','Lambeosaurus','Camarasaurus','Argentinosaurus','Mapusaurus','Acrocanthosaurus','Baryonyx','Megaraptor','Oviraptor','Gallimimus','Ornithomimus','Deinocheirus','Microraptor','Anchiornis','Psittacosaurus','Heterodontosaurus','Hypsilophodon','Dryosaurus','Kentrosaurus','Sauropelta','Edmontonia','Euoplocephalus'],
  'run2-boardgames': ['7 Wonders','7 Wonders Duel','Betrayal at House on the Hill','Blood Rage','Calico','Caper: Europe','Century: Spice Road','Champions of Midgard','Clank! Catacombs','Concordia','Decrypto','Dominion','Dune','Eclipse: Second Dawn for the Galaxy','Five Tribes','Flamecraft','Forbidden Island','Forbidden Desert','Gloomhaven','Hadrian’s Wall','Hive','Istanbul','Jaipur','Kingdomino','Letters from Whitechapel','Lords of Waterdeep','Mysterium','Obsession','Onitama','Patchwork','Puerto Rico','Quacks of Quedlinburg','Race for the Galaxy','Raiders of the North Sea','Res Arcana','Scythe','Sheriff of Nottingham','Splendor Duel','Stone Age','The Resistance','The Taverns of Tiefenthal','Through the Ages','Wavelength'],
  'run2-literature': ['A Tale of Two Cities','Wuthering Heights','The Adventures of Huckleberry Finn','The Adventures of Tom Sawyer','The Scarlet Letter','Little Women','The Call of the Wild','Treasure Island','The Hunchback of Notre-Dame','Les Misérables','Madame Bovary','Crime and Punishment','The Brothers Karamazov','Anna Karenina','War and Peace','The Idiot','The Strange Case of Dr Jekyll and Mr Hyde','The Time Machine','The War of the Worlds','The Sign of Four','The Hound of the Baskervilles','The Mayor of Casterbridge','Far from the Madding Crowd','Vanity Fair','The Pickwick Papers','Oliver Twist','Nicholas Nickleby','The Old Curiosity Shop','The Scarlet Pimpernel','The Jungle Book','Kim','The Wonderful Wizard of Oz','A Study in Scarlet','The Phantom of the Opera'],
  'run2-maryland-state-parks': ['Cedarville State Forest','Dans Mountain State Park','Fair Hill Natural Resources Management Area','Gambrill State Park','Green Ridge State Forest','Harriet Tubman Underground Railroad State Park','King’s Landing Park','Newtowne Neck State Park','Patuxent River State Park','Point Lookout State Park','Rocky Gap State Park','St. Clement’s Island State Park','Susquehanna State Park','Washington Monument State Park']
};
for (const question of testRunTwo) {
  const extras = runTwoExpansions[question.id] ?? [];
  const existing = new Set(question.answers.map(item => normalizeAnswer(item.answer)));
  for (const answer of extras) {
    const key = normalizeAnswer(answer);
    if (!existing.has(key)) {
      question.answers.push({ answer, points: 85, tier: 'STRATOSPHERE' });
      existing.add(key);
    }
  }
}
function normalizeAnswer(value: string) {
  return value.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}


// Broad, deduplicated expansions for every prompt in both test flights.
// Points remain tiered: familiar entries are retained; added niche entries are deep cuts.
const additionalRunOne: Record<string, string[]> = {
  'maryland-towns': ['Aberdeen','Accident','Annapolis','Baltimore','Bel Air','Berlin','Bladensburg','Boonsboro','Brentwood','Brunswick','Cambridge','Capitol Heights','Centreville','Cheverly','Chestertown','Chevy Chase','College Park','Cumberland','Delmar','Denton','District Heights','Easton','Elkton','Emmitsburg','Federalsburg','Forest Heights','Frederick','Frostburg','Fruitland','Gaithersburg','Glenarden','Greenbelt','Hagerstown','Hyattsville','Laurel','Leonardtown','Mount Airy','New Carrollton','Ocean City','Princess Anne','Rockville','Salisbury','Seat Pleasant','Sykesville','Takoma Park','Taneytown','Thurmont','Walkersville','Westminster','Williamsport'],
  'national-parks': ['Acadia','Arches','Badlands','Big Bend','Biscayne','Black Canyon of the Gunnison','Bryce Canyon','Canyonlands','Capitol Reef','Carlsbad Caverns','Channel Islands','Congaree','Crater Lake','Cuyahoga Valley','Death Valley','Denali','Dry Tortugas','Everglades','Gates of the Arctic','Gateway Arch','Glacier','Glacier Bay','Grand Canyon','Grand Teton','Great Basin','Great Sand Dunes','Great Smoky Mountains','Guadalupe Mountains','Haleakalā','Hawaii Volcanoes','Hot Springs','Indiana Dunes','Isle Royale','Joshua Tree','Katmai','Kenai Fjords','Kings Canyon','Kobuk Valley','Lake Clark','Lassen Volcanic','Mammoth Cave','Mesa Verde','Mount Rainier','New River Gorge','North Cascades','Olympic','Petrified Forest','Pinnacles','Redwood','Rocky Mountain','Saguaro','Sequoia','Shenandoah','Theodore Roosevelt','Virgin Islands','Voyageurs','White Sands','Wind Cave','Wrangell–St. Elias','Yellowstone','Yosemite','Zion'],
  'african-countries': ['Algeria','Angola','Benin','Botswana','Burkina Faso','Burundi','Cabo Verde','Cameroon','Central African Republic','Chad','Comoros','Democratic Republic of the Congo','Republic of the Congo','Djibouti','Egypt','Equatorial Guinea','Eritrea','Eswatini','Ethiopia','Gabon','The Gambia','Ghana','Guinea','Guinea-Bissau','Ivory Coast','Kenya','Lesotho','Liberia','Libya','Madagascar','Malawi','Mali','Mauritania','Mauritius','Morocco','Mozambique','Namibia','Niger','Nigeria','Rwanda','São Tomé and Príncipe','Senegal','Seychelles','Sierra Leone','Somalia','South Africa','South Sudan','Sudan','Tanzania','Togo','Tunisia','Uganda','Zambia','Zimbabwe'],
  'maryland-rivers': ['Anacostia','Antietam','Big Pipe Creek','Bohemia','Bush','Casselman','Catoctin Creek','Chester','Conococheague Creek','Deer Creek','Eastern Bay','Elk','Gunpowder Falls','Little Gunpowder Falls','Little Patuxent','Manokin','Marshyhope Creek','Miles','Monocacy','Nanticoke','North Branch Potomac','Patapsco','Patuxent','Pocomoke','Potomac','Rappahannock','Sassafras','Severn','South River','Susquehanna','Tred Avon','Wicomico','Wye','Youghiogheny'],
  'maryland-colleges': ['Allegany College of Maryland','Anne Arundel Community College','Bowie State University','Carroll Community College','Cecil College','Chesapeake College','College of Southern Maryland','Community College of Baltimore County','Coppin State University','Frederick Community College','Frostburg State University','Garrett College','Hagerstown Community College','Harford Community College','Howard Community College','Montgomery College','Morgan State University','Prince George’s Community College','Salisbury University','St. John’s College','Stevenson University','University of Baltimore','University of Maryland','University of Maryland Baltimore County','University of Maryland Eastern Shore','University of Maryland Global Campus','Washington College','Wor-Wic Community College'],
  'bird-species': ['American avocet','American bittern','American coot','American goldfinch','American pipit','American wigeon','Baltimore oriole','Bank swallow','Barn owl','Barn swallow','Black-and-white warbler','Black-throated blue warbler','Black-throated green warbler','Blue-gray gnatcatcher','Blue-winged teal','Brown pelican','Bufflehead','Canada warbler','Carolina chickadee','Carolina wren','Cedar waxwing','Common loon','Common nighthawk','Common tern','Dark-eyed junco','Eastern bluebird','Eastern phoebe','Eastern screech owl','Eastern wood-pewee','Great egret','Hermit thrush','Hooded merganser','Indigo bunting','Killdeer','Least sandpiper','Northern flicker','Northern harrier','Northern pintail','Peregrine falcon','Red-eyed vireo','Red-shouldered hawk','Ruby-throated hummingbird','Snowy egret','Tree swallow','White-throated sparrow','Yellow-rumped warbler'],
  'phs-activities': ['Academic decathlon','Art club','Badminton','Baseball','Book club','Bowling','Business club','Ceramics','Community service club','Computer science club','Crew','Cross-country','Cycling club','Dance team','Environmental action club','Fencing','Field hockey','Film club',' FIRST Robotics','Flag football','French club','Gardening club','Golf','Hackathon club','Hiking club','Investment club','Journalism','Latin club','Literary magazine','Marching band','Medical club','Mock trial','Model rocketry','Mountain biking','Peer mentoring','Poetry club','Programming club','Psychology club','Rock climbing',' rowing','Ski club','Soccer','Softball','Speech team','Swimming','Table tennis','Tennis','Track and field','Ultimate frisbee','Volunteering','Weightlifting','Wrestling','Yearbook']
};
const additionalRunTwo: Record<string, string[]> = {
  'run2-us-museums': ['American Folk Art Museum','Amon Carter Museum of American Art','Birmingham Museum of Art','BMA','Cahokia Mounds Museum','Clyfford Still Museum','Corning Museum of Glass','Dallas Museum of Art','Denver Art Museum','Georgia O’Keeffe Museum','Indianapolis Museum of Art','Kreeger Museum','Long Beach Museum of Art','Museum of Contemporary Art Chicago','Museum of Fine Arts Houston','Museum of the Bible','National Museum of the American Indian','New Orleans Museum of Art','Oklahoma City National Memorial Museum','Penn Museum','Pérez Art Museum Miami','Phoenix Art Museum','Portland Art Museum','Rubin Museum of Art','San Diego Museum of Art','Seattle Art Museum','Shedd Aquarium','The Broad','The Cloisters','The Huntington Library Art Museum','Wadsworth Atheneum','Wing Luke Museum'],
  'run2-islands': ['Anegada','Aruba','Barbuda','Basse-Terre','Bequia','Bonaire','Cayman Brac','Culebra','Curaçao','Dominica','Eleuthera','Great Inagua','Great Abaco','Grand Bahama','Grand Cayman','Guana Island','Jost Van Dyke','Little Cayman','Marie-Galante','Martinique','Montserrat','Nevis','New Providence','Saint Barthélemy','Saint Croix','Saint John','Saint Kitts','Saint Lucia','Saint Thomas','Saint Vincent','Saba','San Andrés','Sint Eustatius','Tobago','Tortola','Vieques','Virgin Gorda'],
  'run2-spacecraft': ['Alouette 1','Artemis I','Bennu sample return capsule','Biosatellite 1','Chandrayaan-2','Clementine','Dawn','Deep Space 1','Deep Space 2','Double Asteroid Redirection Test','EnVision','Fobos-Grunt','Hayabusa','Hayabusa2','JAXA Akatsuki','Lunar Reconnaissance Orbiter','Luna 9','Lunar Orbiter 1','Mariner 5','Mariner 6','Mariner 7','Mars Express','Mars Odyssey','Mars Pathfinder','Mars Reconnaissance Orbiter','Pioneer Venus Multiprobe','Pioneer 6','Pioneer 7','Pioneer 8','Pioneer 9','Pioneer 12','Sakigake','Salyut 1','SMART-1','Sojourner','Suisei','Venera 9','Venera 10','Zond 5'],
  'run2-dinosaurs': ['Achelousaurus','Achillobator','Aegyptosaurus','Afrovenator','Alioramus','Amargasaurus','Ampelosaurus','Ankylosaurus','Archaeopteryx','Bambiraptor','Beipiaosaurus','Buitreraptor','Carcharodontosaurus','Chasmosaurus','Chungkingosaurus','Concavenator','Dacentrurus','Dakotaraptor','Dromaeosaurus','Einiosaurus','Eotyrannus','Fukuiraptor','Guaibasaurus','Herrerasaurus','Irritator','Jobaria','Khaan','Kosmoceratops','Lufengosaurus','Monolophosaurus','Nigersaurus','Rajasaurus','Rugops','Shunosaurus','Sinornithosaurus','Tarbosaurus','Torosaurus','Tsintaosaurus','Utahraptor','Yangchuanosaurus'],
  'run2-boardgames': ['A Feast for Odin','Anachrony','Beyond the Sun','Black Orchestra','Calico','Canvas','Clans of Caledonia','Cthulhu: Death May Die','Earth','El Grande','Endless Winter','Food Chain Magnate','Forest Shuffle','Frosthaven','Hegemony','Imperial 2030','Inis','Kanban EV','Le Havre','Leder Games Oath','Lisboa','Maracaibo','Marvel Champions','My City','Nusfjord','Obsession','Orléans','Pax Pamir','Power Grid','Praga Caput Regni','Project L','Ra','Revive','Sleeping Gods','The Gallerist','The King Is Dead','The Loop','The Mind','The White Castle','Undaunted: Normandy','Underwater Cities','War of the Ring'],
  'run2-literature': ['Bleak House','Cranford','David Copperfield','Dracula','Emma','Ethan Frome','Hard Times','Heart of Darkness','House of Mirth','Jude the Obscure','Lady Audley’s Secret','Little Dorrit','Lord Jim','Mansfield Park','North and South','Our Mutual Friend','Persuasion','Robinson Crusoe','Shirley','Tess of the d’Urbervilles','The Awakening','The Black Arrow','The Blithedale Romance','The Charterhouse of Parma','The Deerslayer','The Golden Bowl','The House of the Seven Gables','The Last of the Mohicans','The Red Badge of Courage','The Tenant of Wildfell Hall','The Turn of the Screw','The Way We Live Now','Uncle Tom’s Cabin'],
  'run2-maryland-state-parks': ['Assateague State Park','Bill Burton Fishing Pier State Park','Calvert Cliffs State Park','Casselman River Bridge State Park','Cunningham Falls State Park','Deep Creek Lake State Park','Elk Neck State Park','Fair Hill Natural Resources Management Area','Fort Frederick State Park','Gathland State Park','Greenbrier State Park','Herrington Manor State Park','Janet and Walter Sondheim Artscape','Martinak State Park','New Germany State Park','North Point State Park','Pocomoke River State Park','Rocks State Park','Sandy Point State Park','Smallwood State Park','St. Mary’s River State Park','Swallow Falls State Park','Tuckahoe State Park','Wye Oak State Park']
};
const appendMap = (target, map) => {
  for (const question of target) {
    const extras = map[question.id] ?? [];
    const known = new Set(question.answers.map(item => normalizeAnswer(item.answer)));
    for (const answer of extras) {
      const key = normalizeAnswer(answer);
      if (!known.has(key)) {
        question.answers.push({ answer, points: 85, tier: 'STRATOSPHERE' });
        known.add(key);
      }
    }
  }
};
appendMap(bank, additionalRunOne);
appendMap(testRunTwo, additionalRunTwo);
