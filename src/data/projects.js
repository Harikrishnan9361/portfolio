import vahadImg from '../assets/vahad.png';

export const projectsData = [
  {
    id: 'vahad miliky - Dairy Products Application',
    title: 'VAHAD — Tourist Management System',
    description:
      'A dynamic tourist management system enabling users to discover, explore, and plan visits to tourist destinations through a centralized digital platform.',
    longDescription:
      'VAHAD provides an end-to-end digital travel booking platform. Built with Django MVT architecture, it handles dynamic destination filtering, hotel reservation workflows, user authentication, interactive maps, and MySQL relational database management.',
    image: vahadImg,
    techStack: ['HTML', 'CSS', 'JavaScript', 'Django', 'MySQL'],
    githubUrl: 'https://github.com/Harikrishnan9361/vahad_miliky',
    liveUrl: 'https://vahad-miliky.vercel.app//',
    featured: true,
    category: 'Full Stack Enterprise',
    highlights: ['Destination Search', 'Hotel Bookings', 'User Auth', 'Django ORM'],
  },
  {
    id: 'ecommerce-web-app',
    title: 'Full-Stack E-Commerce Web Application',
    description:
      'Built a robust user authentication system and product listing engine managing data for 50+ unique inventory items with 25% faster query speeds.',
    longDescription:
      'Developed a scalable full-stack e-commerce web application using Python and Django. Designed and optimized SQL database schemas for product listings and order management, maintaining 99.9% data accuracy across 100+ simulated daily transactions.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop',
    techStack: ['Django', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Harikrishnan9361/VAHAD-TMS',
    liveUrl: '#',
    featured: true,
    category: 'Full Stack Web App',
    highlights: ['User Auth', 'Inventory Engine', 'Query Optimization', 'SQL Schema'],
  },
  {
    id: 'portfolio-v2',
    title: '3D Interactive Developer Portfolio',
    description:
      'A modern dark futuristic developer portfolio featuring interactive Three.js graphics, Framer Motion transitions, and React components.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    techStack: ['React.js', 'Three.js', 'Framer Motion', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/Harikrishnan9361/VAHAD-TMS',
    liveUrl: '#',
    featured: false,
    category: 'Interactive Web',
    highlights: ['React Three Fiber', 'Glassmorphism', 'Responsive', 'Custom 3D'],
  },
];
