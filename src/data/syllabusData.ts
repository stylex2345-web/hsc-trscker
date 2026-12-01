import { AcademicGroup, Chapter, ChapterTask, Subject, TopicItem } from '../types';

export interface SyllabusTemplate {
  code: string;
  name: string;
  shortName: string;
  paper: '1st Paper' | '2nd Paper' | 'Single';
  category: 'Compulsory' | 'Science' | 'Business Studies' | 'Humanities';
  color: string;
  iconName: string;
  chapters: {
    number: number;
    title: string;
    topics: string[];
  }[];
}

export const DEFAULT_CHAPTER_TASKS: Omit<ChapterTask, 'id'>[] = [
  { label: 'Read textbook', completed: false, required: true },
  { label: 'Understand concepts', completed: false, required: true },
  { label: 'Complete lecture', completed: false, required: true },
  { label: 'Prepare notes', completed: false, required: true },
  { label: 'Practice MCQ', completed: false, required: true },
  { label: 'Practice CQ', completed: false, required: true },
  { label: 'Complete chapter test', completed: false, required: true },
  { label: 'Revise chapter', completed: false, required: true },
];

export const HSC_SUBJECT_CATALOG: SyllabusTemplate[] = [
  // Compulsory Subjects
  {
    code: 'BAN-1',
    name: 'Bangla 1st Paper',
    shortName: 'Bangla 1st',
    paper: '1st Paper',
    category: 'Compulsory',
    color: '#F59E0B',
    iconName: 'BookOpen',
    chapters: [
      { number: 1, title: 'Gadya (Prose Selections)', topics: ['Author Context', 'Central Theme', 'Vocabulary & Annotations', 'CQ & MCQ Analysis'] },
      { number: 2, title: 'Padya (Poetry Selections)', topics: ['Poetic Devices', 'Stanza Explanation', 'Core Message', 'Board Questions'] },
      { number: 3, title: 'Sahapath — Uponnyash (Novel)', topics: ['Plot Timeline', 'Character Sketches', 'Critical Themes'] },
      { number: 4, title: 'Sahapath — Natok (Drama)', topics: ['Act-by-Act Summary', 'Dialogue Context', 'Character Conflict'] },
    ],
  },
  {
    code: 'BAN-2',
    name: 'Bangla 2nd Paper',
    shortName: 'Bangla 2nd',
    paper: '2nd Paper',
    category: 'Compulsory',
    color: '#D97706',
    iconName: 'PenTool',
    chapters: [
      { number: 1, title: 'Bangla Uchcharon & Banan Niyom', topics: ['Phonetic Rules', 'Promito Banan', 'Common Corrections'] },
      { number: 2, title: 'Byakoronik Shobdo Shreni & Upashorga', topics: ['Parts of Speech', 'Prefixes & Suffixes', 'Samas'] },
      { number: 3, title: 'Bakyo Totto & Proyog-Apoproyog', topics: ['Sentence Transformation', 'Error Correction'] },
      { number: 4, title: 'Nirmithi (Composition, Letter, Summary)', topics: ['Bhab-Somprosaron', 'Pratibedon', 'Rochona'] },
    ],
  },
  {
    code: 'ENG-1',
    name: 'English 1st Paper',
    shortName: 'English 1st',
    paper: '1st Paper',
    category: 'Compulsory',
    color: '#38BDF8',
    iconName: 'Languages',
    chapters: [
      { number: 1, title: 'Reading Comprehension & Flow Chart', topics: ['Seen Passage Practice', 'Information Transfer', 'Summary Writing'] },
      { number: 2, title: 'Cloze Test With & Without Clues', topics: ['Contextual Vocabulary', 'Parts of Speech Fitting'] },
      { number: 3, title: 'Rearranging Sentences & Graph/Chart', topics: ['Chronological Ordering', 'Data Trend Description'] },
      { number: 4, title: 'Story Writing & Informal Letter', topics: ['Creative Plot Completion', 'Email & Letter Format'] },
    ],
  },
  {
    code: 'ENG-2',
    name: 'English 2nd Paper',
    shortName: 'English 2nd',
    paper: '2nd Paper',
    category: 'Compulsory',
    color: '#0EA5E9',
    iconName: 'FileText',
    chapters: [
      { number: 1, title: 'Prepositions, Special Phrases & Completing Sentences', topics: ['Appropriate Prepositions', 'Conditional Clauses'] },
      { number: 2, title: 'Right Form of Verbs & Narration', topics: ['Tense & Subject-Verb Agreement', 'Direct to Indirect Speech'] },
      { number: 3, title: 'Modifiers, Connectors & Synonym/Antonym', topics: ['Pre & Post Modifiers', 'Sentence Linking'] },
      { number: 4, title: 'Composition (Application, Report, Paragraph)', topics: ['Formal Letters', 'Paragraph Structure', 'Essay Writing'] },
    ],
  },
  {
    code: 'ICT',
    name: 'Information & Communication Technology (ICT)',
    shortName: 'ICT',
    paper: 'Single',
    category: 'Compulsory',
    color: '#8B5CF6',
    iconName: 'Cpu',
    chapters: [
      { number: 1, title: 'ICT: World & Bangladesh Perspective', topics: ['Global Village', 'Virtual Reality', 'AI & Robotics', 'Cryosurgery & Biometrics'] },
      { number: 2, title: 'Communication Systems & Networking', topics: ['Data Transmission Modes', 'Transmission Media', 'Network Topologies', 'Cloud Computing'] },
      { number: 3, title: 'Number Systems & Digital Devices', topics: ['Binary/Octal/Hex Conversions', '2s Complement', 'Logic Gates', 'Adder & Flip-Flop'] },
      { number: 4, title: 'Introduction to Web Design & HTML', topics: ['HTML Structure', 'Formatting & Lists', 'Hyperlinks & Images', 'Tables'] },
      { number: 5, title: 'Programming Language (C)', topics: ['Algorithms & Flowcharts', 'Variables & Data Types', 'Loops & Conditionals', 'Arrays & Functions'] },
      { number: 6, title: 'Database Management System', topics: ['RDBMS Concepts', 'Primary & Foreign Keys', 'SQL Queries', 'Normalization'] },
    ],
  },

  // Science Subjects
  {
    code: 'PHY-1',
    name: 'Physics 1st Paper',
    shortName: 'Physics 1st',
    paper: '1st Paper',
    category: 'Science',
    color: '#6366F1',
    iconName: 'Atom',
    chapters: [
      { number: 1, title: 'Physical World and Measurement', topics: ['Fundamental Quantities', 'Dimensional Analysis', 'Error & Uncertainty'] },
      { number: 2, title: 'Vectors', topics: ['Vector Addition & Resolution', 'Dot & Cross Product', 'Vector Calculus Basics'] },
      { number: 3, title: 'Dynamics', topics: ['Projectile Motion', 'Uniform Circular Motion', 'Relative Velocity'] },
      { number: 4, title: 'Newtonian Mechanics', topics: ['Conservation of Momentum', 'Torque & Moment of Inertia', 'Centripetal Force', 'Friction'] },
      { number: 5, title: 'Work, Energy and Power', topics: ['Work-Energy Theorem', 'Conservative Forces', 'Efficiency & Power'] },
      { number: 6, title: 'Gravitation and Gravity', topics: ['Keplers Laws', 'Variation of g', 'Escape Velocity & Satellites'] },
      { number: 7, title: 'Structural Properties of Matter', topics: ['Elasticity & Youngs Modulus', 'Surface Tension', 'Viscosity & Stokes Law'] },
      { number: 8, title: 'Periodic Motion', topics: ['Simple Harmonic Motion', 'Simple Pendulum', 'Energy in SHM'] },
      { number: 9, title: 'Waves', topics: ['Progressive & Standing Waves', 'Beats', 'Doppler Effect & Intensity'] },
      { number: 10, title: 'Ideal Gas and Kinetic Theory of Gases', topics: ['Gas Laws', 'RMS Velocity', 'Degrees of Freedom', 'Humidity & Dew Point'] },
    ],
  },
  {
    code: 'PHY-2',
    name: 'Physics 2nd Paper',
    shortName: 'Physics 2nd',
    paper: '2nd Paper',
    category: 'Science',
    color: '#4F46E5',
    iconName: 'Zap',
    chapters: [
      { number: 1, title: 'Thermodynamics', topics: ['First & Second Law', 'Carnot Engine', 'Entropy'] },
      { number: 2, title: 'Static Electricity', topics: ['Coulombs Law', 'Electric Field & Potential', 'Gauss Law', 'Capacitors'] },
      { number: 3, title: 'Current Electricity', topics: ['Kirchhoffs Laws', 'Wheatstone Bridge', 'Potentiometer', 'Electrical Power'] },
      { number: 4, title: 'Magnetic Effect of Current & Magnetism', topics: ['Biot-Savart Law', 'Ampere Law', 'Lorentz Force'] },
      { number: 5, title: 'Electromagnetic Induction & AC', topics: ['Faradays & Lenzs Law', 'Self & Mutual Inductance', 'Transformers & AC RMS'] },
      { number: 6, title: 'Geometrical Optics', topics: ['Refraction & Prisms', 'Lenses & Optical Instruments'] },
      { number: 7, title: 'Physical Optics', topics: ['Huygens Principle', 'Youngs Double Slit Interference', 'Diffraction & Polarization'] },
      { number: 8, title: 'Introduction to Modern Physics', topics: ['Special Relativity', 'Photoelectric Effect', 'Compton Effect', 'de Broglie Wavelength'] },
      { number: 9, title: 'Atomic Model and Nuclear Physics', topics: ['Bohr Model', 'Radioactive Decay', 'Binding Energy & Fission'] },
      { number: 10, title: 'Semiconductor and Electronics', topics: ['p-n Junction Diode', 'Rectifiers', 'Transistors & Logic Gates'] },
    ],
  },
  {
    code: 'CHE-1',
    name: 'Chemistry 1st Paper',
    shortName: 'Chemistry 1st',
    paper: '1st Paper',
    category: 'Science',
    color: '#10B981',
    iconName: 'FlaskConical',
    chapters: [
      { number: 1, title: 'Safe Use of Laboratory', topics: ['Lab Apparatus', 'Hazard Symbols', 'Volumetric Analysis Basics'] },
      { number: 2, title: 'Qualitative Chemistry', topics: ['Quantum Numbers', 'Aufbau & Hunds Rule', 'Solubility Product', 'Ion Identification'] },
      { number: 3, title: 'Periodic Properties & Chemical Bonding', topics: ['Periodic Trends', 'Hybridization', 'VSEPR Theory', 'Hydrogen & Van der Waals Bonds'] },
      { number: 4, title: 'Chemical Changes', topics: ['Reaction Kinetics', 'Le Chateliers Principle', 'Kp & Kc', 'Buffer Solutions & pH'] },
      { number: 5, title: 'Vocational Chemistry', topics: ['Food Preservation', 'Vinegar & Suspension', 'Colloids'] },
    ],
  },
  {
    code: 'CHE-2',
    name: 'Chemistry 2nd Paper',
    shortName: 'Chemistry 2nd',
    paper: '2nd Paper',
    category: 'Science',
    color: '#059669',
    iconName: 'Beaker',
    chapters: [
      { number: 1, title: 'Environmental Chemistry', topics: ['Gas Laws & Dalton Law', 'Acid-Base Theories', 'Water Pollution BOD/COD'] },
      { number: 2, title: 'Organic Chemistry', topics: ['IUPAC Nomenclature', 'Isomerism', 'Reaction Mechanisms SN1/SN2', 'Aromaticity & Functional Groups'] },
      { number: 3, title: 'Quantitative Chemistry', topics: ['Molarity & Stoichiometry', 'Acid-Base Titration', 'Oxidation-Reduction Titration'] },
      { number: 4, title: 'Electrochemistry', topics: ['Faradays Laws of Electrolysis', 'Nernst Equation', 'Galvanic & Fuel Cells'] },
      { number: 5, title: 'Economic Chemistry', topics: ['Cement, Glass & Ceramic Industries', 'Urea & Pulp Production'] },
    ],
  },
  {
    code: 'BIO-1',
    name: 'Biology 1st Paper (Botany)',
    shortName: 'Biology 1st',
    paper: '1st Paper',
    category: 'Science',
    color: '#22C55E',
    iconName: 'Leaf',
    chapters: [
      { number: 1, title: 'Cell and Its Structure', topics: ['Cell Membrane & Organelles', 'DNA & RNA Replication', 'Transcription & Translation'] },
      { number: 2, title: 'Cell Division', topics: ['Mitosis Stages', 'Meiosis & Crossing Over'] },
      { number: 3, title: 'Cell Chemistry', topics: ['Carbohydrates & Amino Acids', 'Lipids & Enzymes'] },
      { number: 4, title: 'Microorganisms', topics: ['Virus Structure & Multiplication', 'Bacteria & Malaria Parasite'] },
      { number: 5, title: 'Algae and Fungi', topics: ['Ulothrix & Agaricus', 'Lichens'] },
      { number: 6, title: 'Bryophyta and Pteridophyta', topics: ['Riccia', 'Pteris Life Cycle'] },
      { number: 7, title: 'Gymnosperms and Angiosperms', topics: ['Cycas', 'Floral Formula & Families'] },
      { number: 8, title: 'Tissue and Tissue System', topics: ['Meristematic Tissue', 'Vascular Bundles'] },
      { number: 9, title: 'Plant Physiology', topics: ['Transpiration', 'Photosynthesis C3 & C4', 'Cellular Respiration'] },
      { number: 10, title: 'Plant Reproduction', topics: ['Pollination & Double Fertilization'] },
      { number: 11, title: 'Biotechnology', topics: ['Tissue Culture', 'Recombinant DNA Technology'] },
    ],
  },
  {
    code: 'BIO-2',
    name: 'Biology 2nd Paper (Zoology)',
    shortName: 'Biology 2nd',
    paper: '2nd Paper',
    category: 'Science',
    color: '#16A34A',
    iconName: 'Dna',
    chapters: [
      { number: 1, title: 'Animal Diversity & Classification', topics: ['Symmetry & Coelom', 'Non-Chordata & Chordata Phyla'] },
      { number: 2, title: 'Animal Identity (Hydra, Grasshopper, Rohu)', topics: ['Hydra Nematocyst', 'Grasshopper Mouthparts & Ommatidium', 'Rohu Heart & Swim Bladder'] },
      { number: 3, title: 'Human Physiology: Digestion & Absorption', topics: ['Digestive Enzymes', 'Role of Liver & Pancreas'] },
      { number: 4, title: 'Human Physiology: Blood & Circulation', topics: ['Blood Components & Clotting', 'Cardiac Cycle & ECG'] },
      { number: 5, title: 'Human Physiology: Breathing & Respiration', topics: ['Gas Exchange', 'Oxygen & CO2 Transport'] },
      { number: 6, title: 'Human Physiology: Waste & Excretion', topics: ['Nephron Structure', 'Urine Formation & Osmoregulation'] },
      { number: 7, title: 'Human Physiology: Locomotion & Organ Support', topics: ['Axial & Appendicular Skeleton', 'Joints & Muscle Contraction'] },
      { number: 8, title: 'Human Physiology: Coordination & Control', topics: ['Brain Regions & Cranial Nerves', 'Eye & Ear', 'Endocrine Glands'] },
      { number: 9, title: 'Continuity of Human Life', topics: ['Gametogenesis', 'Embryonic Development'] },
      { number: 10, title: 'Defense System of Human Body', topics: ['Innate & Adaptive Immunity', 'Antibodies & Vaccination'] },
      { number: 11, title: 'Genetics and Evolution', topics: ['Mendels Laws & Exceptions', 'Sex-linked Inheritance', 'Evolution Theories'] },
    ],
  },
  {
    code: 'MAT-1',
    name: 'Higher Mathematics 1st Paper',
    shortName: 'Higher Math 1st',
    paper: '1st Paper',
    category: 'Science',
    color: '#EC4899',
    iconName: 'Sigma',
    chapters: [
      { number: 1, title: 'Matrices and Determinants', topics: ['Matrix Operations', 'Determinant Properties', 'Inverse Matrix & Cramers Rule'] },
      { number: 2, title: 'Vectors', topics: ['Vector Algebra', 'Scalar & Vector Projections'] },
      { number: 3, title: 'Straight Lines', topics: ['Distance & Section Formula', 'Slope & Equations of Lines', 'Angle Bisectors'] },
      { number: 4, title: 'Circles', topics: ['Standard & General Equations', 'Tangents & Normals', 'Common Chords'] },
      { number: 5, title: 'Permutations and Combinations', topics: ['Counting Principles', 'Circular Permutations', 'Combinations'] },
      { number: 6, title: 'Trigonometric Ratios', topics: ['Radian Measure', 'Arc Length & Sector Area'] },
      { number: 7, title: 'Trigonometric Ratios of Associated Angles', topics: ['Compound Angles', 'Multiple & Sub-multiple Angles'] },
      { number: 8, title: 'Functions and Graphs of Functions', topics: ['Domain & Range', 'Inverse & Composite Functions'] },
      { number: 9, title: 'Differentiation', topics: ['Limits & Continuity', 'Derivatives & Chain Rule', 'Maxima & Minima'] },
      { number: 10, title: 'Integration', topics: ['Indefinite Integrals', 'Integration by Substitution & Parts', 'Area Under Curves'] },
    ],
  },
  {
    code: 'MAT-2',
    name: 'Higher Mathematics 2nd Paper',
    shortName: 'Higher Math 2nd',
    paper: '2nd Paper',
    category: 'Science',
    color: '#DB2777',
    iconName: 'Calculator',
    chapters: [
      { number: 1, title: 'Real Numbers and Inequalities', topics: ['Absolute Value Inequalities', 'Properties of Real Numbers'] },
      { number: 2, title: 'Linear Programming', topics: ['Objective Function', 'Feasible Region Optimization'] },
      { number: 3, title: 'Complex Numbers', topics: ['Argand Diagram', 'Modulus & Argument', 'Cube Roots of Unity'] },
      { number: 4, title: 'Polynomials & Polynomial Equations', topics: ['Quadratic & Cubic Roots', 'Symmetric Functions of Roots'] },
      { number: 5, title: 'Binomial Expansion', topics: ['General Term', 'Middle Term & Coefficients'] },
      { number: 6, title: 'Conics', topics: ['Parabola', 'Ellipse', 'Hyperbola'] },
      { number: 7, title: 'Inverse Trigonometric Functions & Equations', topics: ['Principal Values', 'General Solutions'] },
      { number: 8, title: 'Statics', topics: ['Composition of Forces', 'Lamis Theorem', 'Parallel Forces & Equilibrium'] },
      { number: 9, title: 'Motion of a Particle in a Plane', topics: ['Rectilinear Motion', 'Projectile Path & Range'] },
      { number: 10, title: 'Measures of Dispersion & Probability', topics: ['Standard Deviation', 'Conditional Probability & Bayes Rule'] },
    ],
  },

  // Business Studies Subjects
  {
    code: 'ACC-1',
    name: 'Accounting 1st Paper',
    shortName: 'Accounting 1st',
    paper: '1st Paper',
    category: 'Business Studies',
    color: '#14B8A6',
    iconName: 'Receipt',
    chapters: [
      { number: 1, title: 'Introduction to Accounting', topics: ['Accounting Equation', 'Debit-Credit Rules'] },
      { number: 2, title: 'Books of Accounts', topics: ['Journal & Ledger', 'Cash Book & Petty Cash'] },
      { number: 3, title: 'Bank Reconciliation Statement', topics: ['Timing Differences', 'Reconciliation Methods'] },
      { number: 4, title: 'Trial Balance & Rectification of Errors', topics: ['Suspense Account', 'Error Classification'] },
      { number: 5, title: 'Accounting for Depreciation & Receivables', topics: ['Straight Line & Reducing Balance', 'Bad Debt Provisions'] },
      { number: 6, title: 'Work Sheet & Financial Statements', topics: ['Income Statement', 'Balance Sheet Adjustments'] },
    ],
  },
  {
    code: 'ACC-2',
    name: 'Accounting 2nd Paper',
    shortName: 'Accounting 2nd',
    paper: '2nd Paper',
    category: 'Business Studies',
    color: '#0D9488',
    iconName: 'FileSpreadsheet',
    chapters: [
      { number: 1, title: 'Accounting for Non-Trading Concerns', topics: ['Receipts & Payments', 'Income & Expenditure Account'] },
      { number: 2, title: 'Partnership Accounts', topics: ['Profit Sharing', 'Admission & Retirement'] },
      { number: 3, title: 'Cash Flow Statement', topics: ['Operating, Investing & Financing Activities'] },
      { number: 4, title: 'Joint Stock Company Capital & Shares', topics: ['Share Issue', 'Forfeiture & Reissue'] },
      { number: 5, title: 'Financial Statement of Joint Stock Company', topics: ['Statement of Profit & Loss', 'Financial Position'] },
      { number: 6, title: 'Financial Statement Analysis & Cost Accounting', topics: ['Ratio Analysis', 'Cost Sheet & Break-Even'] },
    ],
  },
  {
    code: 'FIN-1',
    name: 'Finance, Banking and Insurance 1st Paper',
    shortName: 'Finance 1st',
    paper: '1st Paper',
    category: 'Business Studies',
    color: '#F97316',
    iconName: 'Landmark',
    chapters: [
      { number: 1, title: 'Introduction to Finance', topics: ['Business Finance Goals', 'Financial Functions'] },
      { number: 2, title: 'Financial Markets', topics: ['Money Market vs Capital Market', 'DSE & CSE'] },
      { number: 3, title: 'Time Value of Money', topics: ['Future & Present Value', 'Annuity & EAR'] },
      { number: 4, title: 'Financial Analysis', topics: ['Cash Flow & Break-Even Analysis'] },
      { number: 5, title: 'Short, Medium & Long-Term Financing', topics: ['Commercial Paper', 'Bonds & Shares'] },
      { number: 6, title: 'Capital Budgeting & Risk-Return', topics: ['NPV, IRR, Payback Period', 'Standard Deviation & CAPM'] },
    ],
  },
  {
    code: 'FIN-2',
    name: 'Finance, Banking and Insurance 2nd Paper',
    shortName: 'Finance 2nd',
    paper: '2nd Paper',
    category: 'Business Studies',
    color: '#EA580C',
    iconName: 'Building2',
    chapters: [
      { number: 1, title: 'Introduction to Banking System', topics: ['Bank Evolution & Classification'] },
      { number: 2, title: 'Central Bank', topics: ['Bangladesh Bank Functions', 'Monetary Policy'] },
      { number: 3, title: 'Commercial Bank', topics: ['Credit Creation', 'Deposits & Loans'] },
      { number: 4, title: 'Negotiable Instruments & Electronic Banking', topics: ['Cheques & Bills of Exchange', 'ATM, EFT & Mobile Banking'] },
      { number: 5, title: 'Basic Concepts of Insurance', topics: ['Risk & Insurance Principles', 'Life & General Insurance'] },
    ],
  },
  {
    code: 'BOM-1',
    name: 'Business Organization and Management 1st Paper',
    shortName: 'Business Org 1st',
    paper: '1st Paper',
    category: 'Business Studies',
    color: '#A855F7',
    iconName: 'Briefcase',
    chapters: [
      { number: 1, title: 'Basic Concepts of Business', topics: ['Industry, Commerce & Direct Services'] },
      { number: 2, title: 'Business Environment & Sole Proprietorship', topics: ['Macro & Micro Environment', 'Sole Proprietorship Merits'] },
      { number: 3, title: 'Partnership & Joint Stock Company', topics: ['Partnership Deed', 'Memorandum & Articles of Association'] },
      { number: 4, title: 'Cooperative Society & State Enterprise', topics: ['Cooperative Principles', 'Public Corporations'] },
      { number: 5, title: 'Business Ethics & Social Responsibility', topics: ['CSR Practices', 'E-Business & E-Commerce'] },
    ],
  },
  {
    code: 'BOM-2',
    name: 'Business Organization and Management 2nd Paper',
    shortName: 'Business Org 2nd',
    paper: '2nd Paper',
    category: 'Business Studies',
    color: '#9333EA',
    iconName: 'Users',
    chapters: [
      { number: 1, title: 'Concept of Management', topics: ['Henri Fayols 14 Principles', 'Scientific Management'] },
      { number: 2, title: 'Planning & Organizing', topics: ['Steps in Planning', 'Organizational Structure'] },
      { number: 3, title: 'Staffing, Directing & Leadership', topics: ['Recruitment & Training', 'Leadership Styles'] },
      { number: 4, title: 'Motivation & Communication', topics: ['Maslow & Herzberg Theories', 'Communication Barriers'] },
      { number: 5, title: 'Coordination & Controlling', topics: ['Control Process', 'Budgetary Control'] },
    ],
  },
  {
    code: 'PMM-1',
    name: 'Production Management and Marketing 1st Paper',
    shortName: 'Production 1st',
    paper: '1st Paper',
    category: 'Business Studies',
    color: '#84CC16',
    iconName: 'Factory',
    chapters: [
      { number: 1, title: 'Production & Factors of Production', topics: ['Utility Creation', 'Land, Labor, Capital, Organization'] },
      { number: 2, title: 'Scale & Layout of Business', topics: ['Plant Location', 'Facility Layout'] },
      { number: 3, title: 'Production Planning & Quality Control', topics: ['Routing & Scheduling', 'TQM & ISO Standards'] },
    ],
  },
  {
    code: 'PMM-2',
    name: 'Production Management and Marketing 2nd Paper',
    shortName: 'Marketing 2nd',
    paper: '2nd Paper',
    category: 'Business Studies',
    color: '#65A30D',
    iconName: 'TrendingUp',
    chapters: [
      { number: 1, title: 'Introduction to Marketing', topics: ['4Ps Marketing Mix', 'Market Segmentation'] },
      { number: 2, title: 'Product, Pricing & Distribution', topics: ['Product Life Cycle', 'Pricing Strategies', 'Distribution Channels'] },
      { number: 3, title: 'Promotion & Consumer Behavior', topics: ['Advertising & Personal Selling', 'Digital Marketing'] },
    ],
  },

  // Humanities Subjects
  {
    code: 'ECO-1',
    name: 'Economics 1st Paper',
    shortName: 'Economics 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#06B6D4',
    iconName: 'LineChart',
    chapters: [
      { number: 1, title: 'Basic Economic Problems', topics: ['Scarcity & Choice', 'Production Possibility Curve'] },
      { number: 2, title: 'Consumer Behavior', topics: ['Law of Diminishing Marginal Utility', 'Demand & Supply Elasticity'] },
      { number: 3, title: 'Production, Cost & Revenue', topics: ['Law of Variable Proportions', 'AC, MC & MR Curves'] },
      { number: 4, title: 'Market Structure', topics: ['Perfect Competition', 'Monopoly Equilibrium'] },
      { number: 5, title: 'National Income & Monetary System', topics: ['GDP, GNP & NNP', 'Inflation & Commercial Banking'] },
    ],
  },
  {
    code: 'ECO-2',
    name: 'Economics 2nd Paper',
    shortName: 'Economics 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#0891B2',
    iconName: 'BarChart3',
    chapters: [
      { number: 1, title: 'Introduction to Bangladesh Economy', topics: ['Economic Characteristics', 'Structural Changes'] },
      { number: 2, title: 'Agriculture & Industry of Bangladesh', topics: ['Food Security', 'RMG & SMEs'] },
      { number: 3, title: 'Population, Human Capital & Poverty', topics: ['Demographic Dividend', 'Poverty Alleviation'] },
      { number: 4, title: 'Foreign Trade & Development Planning', topics: ['Balance of Payments', 'Five Year Plans & SDGs'] },
    ],
  },
  {
    code: 'CIV-1',
    name: 'Civics and Good Governance 1st Paper',
    shortName: 'Civics 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#3B82F6',
    iconName: 'Scale',
    chapters: [
      { number: 1, title: 'Introduction to Civics & Good Governance', topics: ['Scope of Civics', 'Principles of Good Governance'] },
      { number: 2, title: 'State, Citizenship, Law & Liberty', topics: ['Elements of State', 'Rights & Duties', 'Rule of Law'] },
      { number: 3, title: 'Organs of Government & Political Parties', topics: ['Legislature, Executive, Judiciary', 'Public Opinion'] },
    ],
  },
  {
    code: 'CIV-2',
    name: 'Civics and Good Governance 2nd Paper',
    shortName: 'Civics 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#2563EB',
    iconName: 'Landmark',
    chapters: [
      { number: 1, title: 'Representative Government in British India', topics: ['1909, 1919 & 1935 Acts', 'Lahore Resolution 1940'] },
      { number: 2, title: 'Language Movement to Liberation War 1971', topics: ['1952 Language Movement', '1966 Six-Point Demand', '1971 Liberation War'] },
      { number: 3, title: 'Constitution & Foreign Policy of Bangladesh', topics: ['Fundamental Rights', 'Constitutional Bodies', 'Foreign Relations'] },
    ],
  },
  {
    code: 'LOG-1',
    name: 'Logic 1st Paper',
    shortName: 'Logic 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#8B5CF6',
    iconName: 'GitBranch',
    chapters: [
      { number: 1, title: 'Introduction to Logic & Terms', topics: ['Science & Art of Logic', 'Denotation & Connotation'] },
      { number: 2, title: 'Propositions & Immediate Inference', topics: ['AEIO Classification', 'Conversion & Obversion'] },
      { number: 3, title: 'Syllogism & Symbolic Logic', topics: ['Figures & Moods', 'Truth Tables'] },
    ],
  },
  {
    code: 'LOG-2',
    name: 'Logic 2nd Paper',
    shortName: 'Logic 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#7C3AED',
    iconName: 'Network',
    chapters: [
      { number: 1, title: 'Logical Definition & Division', topics: ['Rules of Definition', 'Fallacies of Division'] },
      { number: 2, title: 'Induction & Causation', topics: ['Scientific Induction', 'Mills Experimental Methods'] },
      { number: 3, title: 'Hypothesis & Probability', topics: ['Steps of Hypothesis', 'Classification'] },
    ],
  },
  {
    code: 'SOC-1',
    name: 'Sociology 1st Paper',
    shortName: 'Sociology 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#EC4899',
    iconName: 'Users',
    chapters: [
      { number: 1, title: 'Origin & Development of Sociology', topics: ['Auguste Comte & Ibn Khaldun', 'Research Methods'] },
      { number: 2, title: 'Culture, Civilization & Socialization', topics: ['Cultural Lag', 'Agents of Socialization'] },
      { number: 3, title: 'Social Institutions & Stratification', topics: ['Family & Marriage', 'Class & Status'] },
    ],
  },
  {
    code: 'SOC-2',
    name: 'Sociology 2nd Paper',
    shortName: 'Sociology 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#DB2777',
    iconName: 'Globe',
    chapters: [
      { number: 1, title: 'Social Evolution of Bengal', topics: ['Ancient & Medieval Bengal', 'Colonial Impact'] },
      { number: 2, title: 'Rural & Urban Society of Bangladesh', topics: ['Agrarian Structure', 'Urbanization Trends'] },
      { number: 3, title: 'Social Problems & Development', topics: ['Social Change Agents', 'Community Development'] },
    ],
  },
  {
    code: 'SWK-1',
    name: 'Social Work 1st Paper',
    shortName: 'Social Work 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#F43F5E',
    iconName: 'HeartHandshake',
    chapters: [
      { number: 1, title: 'Nature & Scope of Social Work', topics: ['Goals & Values', 'Evolution of Social Welfare'] },
      { number: 2, title: 'Social Work Profession & Methods', topics: ['Casework', 'Group Work', 'Community Organization'] },
    ],
  },
  {
    code: 'SWK-2',
    name: 'Social Work 2nd Paper',
    shortName: 'Social Work 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#E11D48',
    iconName: 'HelpingHand',
    chapters: [
      { number: 1, title: 'Social Problems of Bangladesh', topics: ['Unemployment & Illiteracy', 'Juvenile Delinquency'] },
      { number: 2, title: 'Social Policy, NGOs & Welfare Agencies', topics: ['Government Services', 'International Agencies'] },
    ],
  },
  {
    code: 'HIS-1',
    name: 'History 1st Paper',
    shortName: 'History 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#B45309',
    iconName: 'ScrollText',
    chapters: [
      { number: 1, title: 'Advent of Europeans & British Rule', topics: ['Battle of Plassey 1757', 'Permanent Settlement'] },
      { number: 2, title: 'Resistance Movements & Bengal Renaissance', topics: ['Fakir-Sannyasi & 1857 Revolt', 'Rammohan & Vidyasagar'] },
      { number: 3, title: 'Liberation War of Bangladesh 1971', topics: ['1952-1970 Political Milestones', '1971 Victory'] },
    ],
  },
  {
    code: 'HIS-2',
    name: 'History 2nd Paper',
    shortName: 'History 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#92400E',
    iconName: 'Landmark',
    chapters: [
      { number: 1, title: 'Industrial Revolution & French Revolution', topics: ['Causes & Impact', 'Rise of Napoleon'] },
      { number: 2, title: 'First & Second World Wars', topics: ['Treaty of Versailles', 'United Nations Formation'] },
      { number: 3, title: 'Cold War & Contemporary World', topics: ['Decolonization', 'Middle East & Global Institutions'] },
    ],
  },
  {
    code: 'IHC-1',
    name: 'Islamic History and Culture 1st Paper',
    shortName: 'Islamic Hist 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#10B981',
    iconName: 'BookMarked',
    chapters: [
      { number: 1, title: 'Pre-Islamic Arabia & Early Islam', topics: ['Jahiliyyah Era', 'Madinah Charter'] },
      { number: 2, title: 'Khulafa-e-Rashidin', topics: ['Administration & Expansion'] },
      { number: 3, title: 'Umayyad & Abbasid Caliphates', topics: ['House of Wisdom', 'Scientific & Cultural Contributions'] },
    ],
  },
  {
    code: 'IHC-2',
    name: 'Islamic History and Culture 2nd Paper',
    shortName: 'Islamic Hist 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#059669',
    iconName: 'Compass',
    chapters: [
      { number: 1, title: 'Muslim Rule in India & Delhi Sultanate', topics: ['Sultanate Administration', 'Cultural Synthesis'] },
      { number: 2, title: 'Mughal Empire & Bengal Subah', topics: ['Akbar to Aurangzeb', 'Independent Sultans of Bengal'] },
      { number: 3, title: 'Reform Movements & 1971 Independence', topics: ['Aligarh Movement', 'Emergence of Bangladesh'] },
    ],
  },
  {
    code: 'GEO-1',
    name: 'Geography 1st Paper (Physical)',
    shortName: 'Geography 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#0EA5E9',
    iconName: 'Globe',
    chapters: [
      { number: 1, title: 'Geomorphology & Landforms', topics: ['Rocks & Minerals', 'Plate Tectonics & Earthquakes'] },
      { number: 2, title: 'Atmosphere & Hydrosphere', topics: ['Climate Zones', 'Ocean Currents & Tides'] },
      { number: 3, title: 'Biosphere & Maps', topics: ['Ecosystems', 'GIS & Map Projections'] },
    ],
  },
  {
    code: 'GEO-2',
    name: 'Geography 2nd Paper (Human)',
    shortName: 'Geography 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#0284C7',
    iconName: 'Map',
    chapters: [
      { number: 1, title: 'Population & Settlement Geography', topics: ['Migration', 'Rural & Urban Settlements'] },
      { number: 2, title: 'Agriculture, Mineral & Power Resources', topics: ['Crop Regions', 'Natural Gas & Renewable Energy'] },
      { number: 3, title: 'Industry, Transport & Trade', topics: ['Industrial Location', 'Ports & Trade Routes'] },
    ],
  },
  {
    code: 'PSY-1',
    name: 'Psychology 1st Paper',
    shortName: 'Psychology 1st',
    paper: '1st Paper',
    category: 'Humanities',
    color: '#A855F7',
    iconName: 'Brain',
    chapters: [
      { number: 1, title: 'Introduction & Biological Basis of Behavior', topics: ['Research Methods', 'Neurons & Nervous System'] },
      { number: 2, title: 'Sensation, Perception & Learning', topics: ['Classical & Operant Conditioning', 'Attention'] },
      { number: 3, title: 'Memory, Forgetting & Motivation', topics: ['Memory Models', 'Intrinsic & Extrinsic Drives'] },
    ],
  },
  {
    code: 'PSY-2',
    name: 'Psychology 2nd Paper',
    shortName: 'Psychology 2nd',
    paper: '2nd Paper',
    category: 'Humanities',
    color: '#9333EA',
    iconName: 'Sparkles',
    chapters: [
      { number: 1, title: 'Intelligence & Personality', topics: ['IQ Testing', 'Personality Assessment'] },
      { number: 2, title: 'Attitude, Social Behavior & Mental Health', topics: ['Stress Coping', 'Psychological Disorders'] },
      { number: 3, title: 'Statistics in Psychology', topics: ['Mean, Median, Mode', 'Standard Deviation & Correlation'] },
    ],
  },
];

export function getDefaultSubjectCodesForGroup(group: AcademicGroup): string[] {
  const compulsory = ['BAN-1', 'BAN-2', 'ENG-1', 'ENG-2', 'ICT'];
  if (group === 'Science') {
    return [...compulsory, 'PHY-1', 'PHY-2', 'CHE-1', 'CHE-2', 'BIO-1', 'BIO-2', 'MAT-1', 'MAT-2'];
  }
  if (group === 'Business Studies') {
    return [...compulsory, 'ACC-1', 'ACC-2', 'FIN-1', 'FIN-2', 'BOM-1', 'BOM-2', 'PMM-1', 'PMM-2'];
  }
  // Humanities sensible starter selection (user can customize any Humanities pair)
  return [...compulsory, 'ECO-1', 'ECO-2', 'CIV-1', 'CIV-2', 'HIS-1', 'HIS-2', 'SOC-1', 'SOC-2'];
}

export function createChapterFromTemplate(
  subjectId: string,
  chapterNumber: number,
  title: string,
  topicTitles: string[] = [],
  options?: { isDemo?: boolean }
): Chapter {
  const uid = `${subjectId}-ch-${chapterNumber}-${Math.random().toString(36).slice(2, 7)}`;
  const tasks: ChapterTask[] = DEFAULT_CHAPTER_TASKS.map((t, idx) => ({
    id: `${uid}-task-${idx}`,
    ...t,
  }));
  const topics: TopicItem[] = topicTitles.map((tp, idx) => ({
    id: `${uid}-topic-${idx}`,
    title: tp,
    completed: false,
    subtopics: [],
  }));

  return {
    id: uid,
    subjectId,
    chapterNumber,
    title,
    tasks,
    topics,
    status: 'Not Started',
    readingStatus: 'Pending',
    lectureStatus: 'Pending',
    notesStatus: 'Pending',
    mcqStatus: 'Pending',
    cqStatus: 'Pending',
    testStatus: 'Pending',
    revisionStatus: 'Pending',
    understandingLevel: 3,
    difficulty: 'Medium',
    timeSpentMinutes: 0,
    notes: '',
    checklistNotes: [],
    formulas: '',
    definitions: '',
    bookmarks: [],
    resources: [],
    testHistory: [],
    isWeakManual: false,
    revisionHistory: [],
    isDemo: options?.isDemo,
  };
}

export function buildSubjectsAndChaptersForCodes(
  selectedCodes: string[],
  optionalCode: string
): { subjects: Subject[]; chapters: Chapter[] } {
  const now = new Date().toISOString();
  const subjects: Subject[] = [];
  const chapters: Chapter[] = [];

  selectedCodes.forEach((code, index) => {
    const tpl = HSC_SUBJECT_CATALOG.find((s) => s.code === code);
    if (!tpl) return;
    const subjectId = `subj-${tpl.code.toLowerCase()}`;
    subjects.push({
      id: subjectId,
      code: tpl.code,
      name: tpl.name,
      shortName: tpl.shortName,
      paper: tpl.paper,
      category: tpl.category,
      isOptional: tpl.code === optionalCode,
      color: tpl.color,
      iconName: tpl.iconName,
      syllabusVersion: 'editable-sample',
      isCustom: false,
      order: index + 1,
      createdAt: now,
    });

    tpl.chapters.forEach((ch) => {
      chapters.push(createChapterFromTemplate(subjectId, ch.number, ch.title, ch.topics));
    });
  });

  return { subjects, chapters };
}
