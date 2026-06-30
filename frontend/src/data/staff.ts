export interface StaffMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  email: string;
  phone: string;
  image: string;
  bio: string;
}

export const staffMembers: StaffMember[] = [
  {
    id: 'sunil-kadam',
    name: 'Mr. Sunil Kadam',
    designation: 'Director',
    qualification: 'M.Tech (IIT Bombay)',
    experience: '18 Years',
    email: 'wsc.washim@gmail.com',
    phone: '+91 9404111396',
    image: '/Sunil-Kadam-D11.jpg',
    bio: 'Mr. Sunil Kadam is a visionary educationalist who founded The World School to bring modern education and technology, such as smart classrooms and robotics, to the region of Washim. With over 18 years of experience in the academic domain and an engineering background from IIT Bombay, he leads the school\'s strategic direction and educational vision.'
  },
  {
    id: 'pankaj-bajad',
    name: 'Mr. Pankaj Bajad',
    designation: 'Director',
    qualification: 'M.Tech (IIT Bombay)',
    experience: '15 Years',
    email: 'wsc.washim@gmail.com',
    phone: '+91 9404111396',
    image: '/Pankaj-Bajad-D.jpg',
    bio: 'Mr. Pankaj Bajad coordinates school operations, student welfare programs, and administrative excellence, ensuring a smooth and nurturing environment for all students and staff. With 15 years of administrative leadership experience, he drives operational efficiency and sets high standards for campus safety and safety protocols.'
  },
  {
    id: 'bhavna',
    name: 'Ms. Bhavna',
    designation: 'Principal',
    qualification: 'Ph.D. in Education, M.Sc. (Physics)',
    experience: '15 Years',
    email: 'wsc.washim@gmail.com',
    phone: '+91 9404111396',
    image: '/Bhavna.jpg',
    bio: 'Ms. Bhavna oversees the academic development, teacher training, and curriculum implementation at the school. She balances rigorous CBSE academics with science experiments, literature, and active physical sports to ensure a comprehensive, student-centric education for every child.'
  }
];
