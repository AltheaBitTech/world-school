import { school } from './school';

export interface StaffMember {
  id: string;
  name: string;
  designation: string;
  qualification?: string;
  experience?: string;
  email: string;
  phone: string;
  image: string;
  bio: string;
  message: string[];
}

// Messages are paraphrased from the official desk pages at theworldschoolwashim.com.
export const staffMembers: StaffMember[] = [
  {
    id: 'sunil-kadam',
    name: 'Mr. Sunil E. Kadam',
    designation: 'Director',
    email: school.email,
    phone: school.phones.admin.display,
    image: '/Sunil-Kadam-D11.png',
    bio: 'Every student deserves an equal opportunity to learn and grow. With moral values, ethics and principles at our core, we work as one team to nurture responsible citizens for a brighter future.',
    message: [
      'At The World School, we believe that every student deserves an equal opportunity to learn, grow and succeed. Our classrooms are places where each child is seen, heard and encouraged to discover their potential.',
      'Alongside academics, we place great importance on moral values, ethics and principles. We want our students to leave us not only well educated, but also honest, compassionate and confident.',
      'Through innovation, dedication and collaboration between our teachers, parents and management, we work as one team to nurture responsible citizens for a brighter future.',
    ],
  },
  {
    id: 'pankaj-bajad',
    name: 'Mr. Pankaj W. Bajad',
    designation: 'Director',
    email: school.email,
    phone: school.phones.admin.display,
    image: '/Pankaj-Bajad-D.png',
    bio: 'Our aim is to nurture the leaders of tomorrow, giving every student the development and opportunities they need in an era of technical advancement and globalization.',
    message: [
      'Welcome to The World School, Washim. Our aim is to nurture the leaders of tomorrow by giving every student the development and opportunities they need to thrive.',
      'We live in an era of rapid technical advancement and globalization. To prepare our children for it, we combine strong academics with the values that shape character.',
      'I invite you to join us on this journey of growth and empowerment.',
    ],
  },
  {
    id: 'namrata-makwana',
    name: 'Mrs. Namrata R. Makwana',
    designation: 'Principal',
    qualification: 'MBA, B.Ed.',
    email: school.email,
    phone: school.phones.admin.display,
    image: '/Namrata-Makwana.jpg',
    bio: 'We believe in "Education for life, not just for degrees." Our goal is to help every student grow into an enthusiastic and cultured individual.',
    message: [
      'It is an honour to serve as the Principal of The World School, Washim. Our endeavour is to help every student grow into an enthusiastic and cultured individual.',
      'We firmly believe in "Education for life, not just for degrees." Along with academics, we instil patriotic and social values so that our students become responsible members of society.',
      'Parents are our partners in this journey, and I welcome you to share any concern or suggestion with me directly. I thank our dedicated staff and our Directors for their constant support.',
    ],
  },
];
