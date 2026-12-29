// Official school facts, sourced from https://www.theworldschoolwashim.com/
// Keep every page pointing here instead of hard-coding contact details.

export const school = {
  name: 'The World School, Washim',
  affiliationNo: '1130970',
  schoolCode: '30908',
  founded: 2010,
  classes: 'Playgroup to Grade X',
  tagline: 'Education for life, not just for degrees.',
  address: {
    line1: 'Sonkhas Road, Near Jadhav College,',
    line2: 'Lakhala, Washim - 444505 (MS)',
    full: 'Sonkhas Road, Near Jadhav College, Lakhala, Washim - 444505, Maharashtra',
  },
  phones: {
    landline: { display: '07252-299288', tel: '+917252299288' },
    office: { display: '+91 88620 86066', tel: '+918862086066' },
    admin: { display: '+91 75583 48200', tel: '+917558348200' },
  },
  // wa.me format: country code + number, digits only
  whatsapp: '917558348200',
  whatsappDisplay: '+91 75583 48200',
  email: 'wsc.washim@gmail.com',
  socials: {
    facebook: 'https://www.facebook.com/TheWorldSchoolWashim/',
    youtube: 'https://www.youtube.com/channel/UCLDIaO_3Chvkm_kfEIjXfkw',
    instagram: 'https://www.instagram.com/theworldschoolwashim/',
    podarPrepFacebook: 'https://www.facebook.com/profile.php?id=61570224125030',
  },
  disclosureUrl: '/mandatory-public-disclosure.pdf',
  mapEmbed:
    'https://maps.google.com/maps?q=The%20World%20School%2C%20Sonkhas%20Road%2C%20Lakhala%2C%20Washim%20444505&z=15&output=embed',
  google: {
    listingUrl:
      'https://www.google.com/maps/search/?api=1&query=The%20World%20School%2C%20Sonkhas%20Road%2C%20Lakhala%2C%20Washim%20444505',
    // Google Business Profile > "Ask for reviews" link. The "Write a review"
    // button stays hidden while this is empty.
    writeReviewUrl: '' as string,
  },
  mission:
    'The World School strives to provide quality education with values. Our motto is to foster self-discipline, social responsibility and global consciousness in every learner.',
  vision:
    'To mould our students, "The Worldlings", into progressive, humble, patriotic and well-cultured citizens, aware of global culture and developed in every dimension of life.',
} as const;

// Videos from the school's YouTube channel (newest first). Add new uploads here.
// Age-restricted or sign-in-only videos can't play inside the site, so leave them out.
export const videos = [
  { id: 'pkyEcF4yIsE', title: 'Annual Day 2025', date: 'Dec 2025' },
  { id: 'aDa4iElgr7U', title: 'Admissions Film 2024-25', date: 'Apr 2024' },
  { id: '2bdEDQINf9U', title: 'The World School, Washim', date: 'Feb 2024' },
  { id: '5YLDL-4Mumc', title: 'A Glimpse of the Grand Annual Day Celebration', date: 'Dec 2023' },
  { id: '1yaJDu1p_wc', title: 'Annual Day 2023', date: 'Dec 2023' },
  { id: 'dtkI7uW0F-A', title: 'School Promotion Video', date: 'Mar 2023' },
  { id: 'joia_qLP83A', title: 'A Center of Quality Education', date: 'Mar 2023' },
];

export interface FeeInstallment {
  label: string;
  tuition: number;
  other: number;
  term: number;
  total: number;
}

export interface FeeGroup {
  group: string;
  installments: FeeInstallment[];
  total: FeeInstallment;
}

const inst = (label: string, tuition: number, other: number, term: number): FeeInstallment => ({
  label,
  tuition,
  other,
  term,
  total: tuition + other + term,
});

export const feeYear = '2025-26';
export const admissionFee = 5000;

export const fees: FeeGroup[] = [
  {
    group: 'Playgroup - Sr. KG',
    installments: [inst('1st Installment', 8700, 1000, 1500), inst('2nd Installment', 10000, 1000, 1500)],
    total: inst('Total', 18700, 2000, 3000),
  },
  {
    group: 'Grade I - IV',
    installments: [inst('1st Installment', 9400, 1200, 1200), inst('2nd Installment', 12300, 0, 1200)],
    total: inst('Total', 21700, 1200, 2400),
  },
  {
    group: 'Grade V - VIII',
    installments: [inst('1st Installment', 10400, 900, 1700), inst('2nd Installment', 13000, 0, 1700)],
    total: inst('Total', 23400, 900, 3400),
  },
  {
    group: 'Grade IX - X',
    installments: [inst('1st Installment', 10900, 900, 1700), inst('2nd Installment', 13200, 0, 1700)],
    total: inst('Total', 24100, 900, 3400),
  },
];

export interface Award {
  title: string;
  date: string;
  place: string;
  category: 'Recognition' | 'Sports' | 'Academic';
  desc: string;
}

export const awards: Award[] = [
  {
    title: 'SOF Olympiad Gold Medalists',
    date: 'Dec 22, 2025',
    place: 'Washim',
    category: 'Academic',
    desc: 'Our students won gold medals in the Science Olympiad Foundation (SOF) Olympiad examinations.',
  },
  {
    title: 'Sakal Idol of Maharashtra',
    date: 'Dec 22, 2022',
    place: 'Amravati',
    category: 'Recognition',
    desc: 'The World School received the Sakal Idol of Maharashtra award at Amravati.',
  },
  {
    title: 'Gold Medal in Kick Boxing Competition',
    date: 'Nov 22, 2022',
    place: 'Washim',
    category: 'Sports',
    desc: 'Our students brought home gold in the kick boxing competition held at Washim.',
  },
];

export const facilityNames = [
  'Digital Class Room',
  'Audio-Video Hall',
  'Computer Lab',
  'Science Lab',
  'Math Lab',
  'Dance & Yoga Hall',
  'Library',
  'Purified Drinking Water',
  'School Bus',
] as const;

export interface FacultyMember {
  name: string;
  qualification?: string;
}

export const faculty: Record<'PGT' | 'TGT' | 'PRT', FacultyMember[]> = {
  PGT: [
    { name: 'Shital Shyam Tiwari' },
    { name: 'Dnyaneshwar Madan Ukhale' },
    { name: 'Nutan Gajanan Kavar' },
    { name: 'Aswathi M' },
    { name: 'Ajay Kailas Jadhav' },
    { name: 'Sarika Ganesh Magar' },
    { name: 'Sanjay Prabhakar Karpe' },
    { name: 'Vaibhav Shalikram Pophale' },
    { name: 'Kapil Rameshchandra Sharma' },
    { name: 'Vaibhav Atmaram Navghare' },
  ],
  TGT: [
    { name: 'Harindra Prasad Rav', qualification: 'Ph.D.' },
    { name: 'Shubham Vinod Limbalkar' },
    { name: 'Kajal Rajesh Kondane' },
    { name: 'Shraddha Jayant Deo' },
    { name: 'Jamol Chacko' },
    { name: 'Aromal Unni' },
    { name: 'Esther Daniel' },
    { name: 'Sumit Gajanan Khasbhage' },
    { name: 'Sonil Sunil Khote' },
    { name: 'Megha Santosh Ingale' },
    { name: 'Rameshwari Suresh Chavhan' },
    { name: 'Neha Rupesh Darvekar' },
    { name: 'Arya J R' },
    { name: 'Snehal Anil Bargate' },
    { name: 'Vikram Kumar Sahu' },
    { name: 'Seema Amolrav Kad' },
    { name: 'Ajit Suresh Ingle' },
    { name: 'Rohini Balaji Pawar' },
    { name: 'Prashant Bhagwan Shelke' },
  ],
  PRT: [
    { name: 'Madhuri Shankarrao Gore' },
    { name: 'Pratibha Kiran Malas' },
    { name: 'Pallavi Pramod Purankar' },
    { name: 'Gayatri Sanjay Pande' },
    { name: 'Poonam Anupam Bundhe' },
    { name: 'Minal Kashiram Surve' },
    { name: 'Rupali Amol Awchar' },
    { name: 'Sapna Wamanrao Suryawanshi' },
    { name: 'Pooja Manohar Mane' },
    { name: 'Shraddha Suresh Margpawar' },
    { name: 'Rupali Vishanu Gawande' },
    { name: 'Nisha Sanjay Humane' },
    { name: 'Dhiraj Jayant Patel' },
    { name: 'Swati Manish Surve' },
    { name: 'Manisha Kadam' },
    { name: 'Shital Tejrao Narwade' },
    { name: 'Priyadarshani Omprakash Bhad' },
    { name: 'Nilesh Suresh Bande' },
    { name: 'Vijay Ram Dhongade' },
    { name: 'Arti Rahul Ghormode' },
    { name: 'Renuka Atish Sable' },
    { name: 'Heramb Mohan Gaikwad' },
  ],
};

export const facultyLabels: Record<keyof typeof faculty, string> = {
  PGT: 'Post Graduate Teachers',
  TGT: 'Trained Graduate Teachers',
  PRT: 'Primary Teachers',
};

export const facultyCount =
  1 + faculty.PGT.length + faculty.TGT.length + faculty.PRT.length;
