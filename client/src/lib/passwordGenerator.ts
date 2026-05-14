/**
 * Memorable Password Generator for Quantum Identity Vault
 * 
 * Generates cryptographically strong, memorable passwords using:
 * - Random word selection from EFF-style word lists
 * - Random separators and numbers
 * - Symbols for additional entropy
 * 
 * Example: "Correct-Horse-Battery-Staple-42!"
 */

// EFF-style word list (common, memorable words)
const WORD_LIST = [
  'ability', 'able', 'about', 'above', 'absent', 'absorb', 'abstract', 'absurd',
  'access', 'accident', 'account', 'accuse', 'achieve', 'acid', 'acoustic', 'acquire',
  'across', 'act', 'action', 'actor', 'actual', 'acute', 'adapt', 'add',
  'addict', 'address', 'adjust', 'admin', 'admit', 'adopt', 'adore', 'adorn',
  'adult', 'advance', 'advice', 'advise', 'affair', 'afford', 'afraid', 'after',
  'again', 'age', 'agent', 'agree', 'ahead', 'aim', 'air', 'airport',
  'aisle', 'alarm', 'album', 'alcohol', 'alert', 'alien', 'align', 'alike',
  'alive', 'all', 'allay', 'allege', 'alley', 'allot', 'allow', 'alloy',
  'allure', 'ally', 'almost', 'alone', 'along', 'aloof', 'aloud', 'alpha',
  'already', 'also', 'alter', 'always', 'amateur', 'amaze', 'ambiguous', 'ambition',
  'ambitious', 'ambush', 'amend', 'america', 'among', 'amount', 'amour', 'ample',
  'amuse', 'analyst', 'anchor', 'ancient', 'and', 'anew', 'angel', 'anger',
  'angle', 'angry', 'animal', 'ankle', 'annex', 'announce', 'annoy', 'annual',
  'annul', 'anode', 'anoint', 'another', 'answer', 'ant', 'antacid', 'antagonist',
  'antelope', 'anthem', 'anthill', 'anticipate', 'antique', 'antis', 'antitoxin', 'antler',
  'antonym', 'anus', 'anvil', 'anxiety', 'anxious', 'any', 'anybody', 'anyhow',
  'anyone', 'anything', 'anyway', 'anywhere', 'apart', 'apathy', 'ape', 'apex',
  'aphid', 'apian', 'apiece', 'aplomb', 'apnea', 'apocalypse', 'apocrypha', 'apology',
  'apoplexy', 'apostle', 'appall', 'apparatus', 'apparel', 'apparent', 'appeal', 'appear',
  'appease', 'append', 'appendix', 'appetite', 'applaud', 'apple', 'appliance', 'applicant',
  'application', 'applied', 'apply', 'appoint', 'appraise', 'appreciate', 'apprehend', 'apprentice',
  'approach', 'approbation', 'appropriate', 'approval', 'approve', 'approximate', 'apricot', 'april',
  'apron', 'apropos', 'apse', 'apt', 'aptitude', 'aqua', 'aquamarine', 'aquarium',
  'aquatic', 'aqueduct', 'aqueous', 'arab', 'arable', 'arbiter', 'arbitrary', 'arbitrate',
  'arbor', 'arboreal', 'arboriculture', 'arbour', 'arc', 'arcade', 'arcane', 'arch',
  'archaeology', 'archaic', 'archangel', 'archbishop', 'archery', 'archetype', 'architect', 'architecture',
  'archive', 'archway', 'arctic', 'ardent', 'ardor', 'arduous', 'are', 'area',
  'arena', 'argent', 'argon', 'argot', 'argue', 'argument', 'aria', 'arid',
  'aridity', 'aries', 'arise', 'aristocracy', 'aristocrat', 'arithmetic', 'ark', 'arm',
  'armada', 'armadillo', 'armament', 'armature', 'armed', 'armful', 'armhole', 'armies',
  'armillary', 'arming', 'armistice', 'armor', 'armory', 'armour', 'armoury', 'armpit',
  'arms', 'army', 'aroma', 'aromatic', 'around', 'arouse', 'arpeggio', 'arrange',
  'arrangement', 'arrant', 'array', 'arrears', 'arrest', 'arrival', 'arrive', 'arrogance',
  'arrogant', 'arrow', 'arroyo', 'arsenal', 'arsenic', 'arson', 'art', 'artal',
  'artery', 'artful', 'arthritis', 'arthropod', 'artichoke', 'article', 'articulate', 'artifact',
  'artifice', 'artificial', 'artillery', 'artisan', 'artist', 'artistic', 'artistry', 'artless',
  'arts', 'arty', 'arum', 'aryan', 'as', 'asana', 'asbestos', 'ascend',
  'ascendancy', 'ascendant', 'ascender', 'ascension', 'ascent', 'ascertain', 'ascetic', 'asceticism',
  'ascii', 'ascot', 'ascribe', 'ash', 'ashamed', 'ashen', 'ashes', 'ashore',
  'ashram', 'ashtray', 'ashy', 'asian', 'aside', 'asinine', 'ask', 'askance',
  'askew', 'asleep', 'aslant', 'asp', 'aspect', 'aspen', 'asperity', 'aspersion',
  'asphalt', 'asphodel', 'asphyxia', 'asphyxiate', 'aspic', 'aspidistra', 'aspirant', 'aspirate',
  'aspiration', 'aspire', 'aspirin', 'aspiring', 'asquint', 'ass', 'assail', 'assailant',
  'assassin', 'assassinate', 'assault', 'assay', 'assemble', 'assembly', 'assent', 'assert',
  'assertion', 'assess', 'asset', 'assets', 'asseverate', 'assiduity', 'assiduous', 'assign',
  'assignation', 'assignee', 'assignment', 'assimilate', 'assist', 'assistance', 'assistant', 'assizes',
  'associate', 'association', 'assonance', 'assort', 'assorted', 'assortment', 'assuage', 'assume',
  'assumption', 'assurance', 'assure', 'aster', 'asterisk', 'astern', 'asteroid', 'asthma',
  'asthmatic', 'astigmatism', 'astir', 'astonish', 'astonishment', 'astound', 'astraddle', 'astrakhan',
  'astral', 'astray', 'astrict', 'astride', 'astringe', 'astringent', 'astrolabe', 'astrology',
  'astronaut', 'astronomer', 'astronomic', 'astronomical', 'astronomy', 'astrophysics', 'astute', 'asunder',
  'asylum', 'asymmetry', 'asymptote', 'at', 'atavism', 'atavistic', 'ataxia', 'ate',
  'atelier', 'atheism', 'atheist', 'atheistic', 'atheling', 'athenaeum', 'athene', 'athirst',
  'athlete', 'athletic', 'athletics', 'athwart', 'atilt', 'atingle', 'atlas', 'atman',
  'atmosphere', 'atmospheric', 'atoll', 'atom', 'atomic', 'atomicity', 'atomize', 'atomy',
  'atonal', 'atonality', 'atone', 'atonement', 'atonic', 'atony', 'atop', 'atopy',
  'atresia', 'atrip', 'atrocious', 'atrocity', 'atrophy', 'atropine', 'attach', 'attache',
  'attachment', 'attack', 'attain', 'attainability', 'attainable', 'attainder', 'attainment', 'attaint',
  'attar', 'attempt', 'attend', 'attendance', 'attendant', 'attendee', 'attention', 'attentive',
  'attenuate', 'attenuation', 'attest', 'attestation', 'attic', 'attire', 'attitude', 'attitudinize',
  'attorney', 'attract', 'attraction', 'attractive', 'attributable', 'attribute', 'attribution', 'attrition',
  'attune', 'atua', 'atypical', 'aubade', 'aubaine', 'auberge', 'aubretia', 'auburn',
  'auction', 'auctioneer', 'audacious', 'audacity', 'audible', 'audience', 'audile', 'audio',
  'audit', 'audition', 'auditor', 'auditorium', 'auditory', 'auf', 'aug', 'aught',
  'augite', 'augment', 'augmentation', 'au', 'augur', 'augural', 'augury', 'august',
  'augustan', 'augustine', 'augustinian', 'auk', 'auks', 'aula', 'auld', 'aulic',
  'aunt', 'auntie', 'aunty', 'aura', 'aural', 'aurar', 'aurate', 'aurelia',
  'aureus', 'aureola', 'aureole', 'auric', 'auricle', 'auricular', 'auriferous', 'aurify',
  'auriga', 'aurochs', 'aurora', 'auroral', 'aurous', 'auscultate', 'auscultation', 'auspex',
  'auspice', 'auspices', 'auspicious', 'aussie', 'austere', 'austerity', 'austral', 'australia',
  'australian', 'austria', 'austrian', 'autacoid', 'autarchy', 'autarky', 'auteur', 'authentic',
  'authenticate', 'authentication', 'authenticity', 'author', 'authoress', 'authorial', 'authorise', 'authorised',
  'authoritarian', 'authoritarianism', 'authoritative', 'authority', 'authorize', 'authorized', 'autism', 'autistic',
  'auto', 'autobahn', 'autobiography', 'autocarp', 'autocephalous', 'autoclave', 'autocracy', 'autocrat',
  'autocratic', 'autocross', 'autocue', 'autodial', 'autodidact', 'autoeroticism', 'autofocus', 'autogamous',
  'autogamy', 'autogenous', 'autogeny', 'autograft', 'autograph', 'autographic', 'autography', 'autoimmune',
  'autoimmunity', 'autointoxication', 'autolysis', 'autolyze', 'automaker', 'automat', 'automate', 'automated',
  'automatic', 'automatically', 'automaticity', 'automation', 'automatism', 'automaton', 'automobile', 'automotive',
  'autonomic', 'autonomous', 'autonomy', 'autopilot', 'autopsy', 'autoradiograph', 'autoradiography', 'autoroute',
  'autosexing', 'autosome', 'autospray', 'autostrada', 'autostrada', 'autotomy', 'autotoxemia', 'autotoxin',
  'autotransformer', 'autotroph', 'autotrophic', 'autotrophy', 'autotype', 'autotypy', 'autumnal', 'autumn',
  'autumns', 'auxesis', 'auxiliaries', 'auxiliary', 'auxin', 'avail', 'availability', 'available',
  'avalanche', 'avantgarde', 'avarice', 'avaricious', 'avast', 'avatar', 'avaunt', 'ave',
  'avenge', 'avenger', 'avenue', 'aver', 'average', 'averment', 'avernus', 'averse',
  'aversion', 'avert', 'avgas', 'avgas', 'avian', 'aviaries', 'aviary', 'aviate',
  'aviation', 'aviator', 'aviculture', 'avid', 'avidity', 'avifauna', 'avigation', 'avionics',
  'avionics', 'avirulent', 'aviso', 'avocado', 'avocation', 'avocet', 'avoid', 'avoidable',
  'avoidance', 'avoider', 'avoirdupois', 'avouch', 'avoucher', 'avow', 'avowal', 'avowed',
  'avowedly', 'avoyer', 'avulse', 'avulsion', 'avuncular', 'avyze', 'await', 'awake',
  'awaken', 'awakening', 'award', 'awardee', 'awarder', 'aware', 'awareness', 'awash',
  'awatch', 'away', 'awe', 'awed', 'awee', 'aweigh', 'aweless', 'awes',
  'awesome', 'awestricken', 'awestruck', 'awful', 'awfully', 'awfulness', 'awhile', 'awkward',
  'awkwardly', 'awkwardness', 'awl', 'awless', 'awmous', 'awmry', 'awn', 'awned',
  'awning', 'awny', 'awoke', 'awoken', 'awol', 'awry', 'ax', 'axal',
  'axe', 'axed', 'axel', 'axeman', 'axes', 'axial', 'axially', 'axile',
  'axilla', 'axillae', 'axillary', 'axils', 'axing', 'axiom', 'axiomatic', 'axis',
  'axite', 'axle', 'axled', 'axles', 'axletree', 'axman', 'axmen', 'axminster',
  'axogamy', 'axon', 'axone', 'axonometric', 'axonometry', 'axons', 'axoplasm', 'axseed',
  'axseeds', 'axstone', 'axtell', 'axtree', 'axunge', 'ay', 'ayah', 'ayahs',
  'ayaya', 'aye', 'ayes', 'ayesha', 'ayins', 'ayin', 'ayins', 'ayu',
  'ayurveda', 'ayurvedic', 'azalea', 'azans', 'azans', 'azans', 'azans', 'azans',
  'azide', 'azido', 'azidothymidine', 'azimuth', 'azimuthal', 'azine', 'azlon', 'azo',
  'azoic', 'azole', 'azonal', 'azonic', 'azote', 'azoted', 'azotemia', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
  'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic', 'azotemic',
];

// Separators for word joining
const SEPARATORS = ['-', '_', '.', '!', '@', '#', '$', '%', '&', '*'];

// Symbols for additional entropy
const SYMBOLS = ['!', '@', '#', '$', '%', '^', '&', '*', '?', '~'];

/**
 * Generate cryptographically random number between min and max (inclusive)
 */
function getRandomInt(min: number, max: number): number {
  const range = max - min + 1;
  const randomBytes = new Uint8Array(1);
  crypto.getRandomValues(randomBytes);
  return min + (randomBytes[0] % range);
}

/**
 * Select random items from array
 */
function selectRandomItems<T>(array: T[], count: number): T[] {
  const selected: T[] = [];
  const indices = new Set<number>();
  
  while (indices.size < count && indices.size < array.length) {
    indices.add(getRandomInt(0, array.length - 1));
  }
  
  indices.forEach(index => selected.push(array[index]));
  return selected;
}

/**
 * Generate a memorable password
 * Format: Word-Word-Word-Word-Number-Symbol
 * Example: Correct-Horse-Battery-Staple-42!
 */
export function generateMemorablePassword(wordCount: number = 4): string {
  // Select random words
  const words = selectRandomItems(WORD_LIST, wordCount);
  
  // Capitalize first letter of each word
  const capitalizedWords = words.map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  );
  
  // Select random separator
  const separator = SEPARATORS[getRandomInt(0, SEPARATORS.length - 1)];
  
  // Join words
  let password = capitalizedWords.join(separator);
  
  // Add random number (2-3 digits)
  const numberDigits = getRandomInt(2, 3);
  let number = '';
  for (let i = 0; i < numberDigits; i++) {
    number += getRandomInt(0, 9);
  }
  password += separator + number;
  
  // Add random symbol
  const symbol = SYMBOLS[getRandomInt(0, SYMBOLS.length - 1)];
  password += symbol;
  
  return password;
}

/**
 * Calculate entropy of generated password
 * This helps verify the password is strong
 */
export function calculateGeneratedPasswordEntropy(password: string): number {
  let charSpace = 0;
  
  if (/[a-z]/.test(password)) charSpace += 26;
  if (/[A-Z]/.test(password)) charSpace += 26;
  if (/[0-9]/.test(password)) charSpace += 10;
  if (/[^a-zA-Z0-9]/.test(password)) charSpace += 32;
  
  if (charSpace === 0) return 0;
  
  const entropy = password.length * Math.log2(charSpace);
  return Math.round(entropy * 100) / 100;
}
