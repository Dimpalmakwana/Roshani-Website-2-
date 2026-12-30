export { CATEGORIES, COURSES, CLIENT_RIBBONS, COURSE_IMAGES } from './generatedData.js';

export const LEADERSHIP = [
  {
    name: 'Dipak O Shah',
    role: 'Founder',
    image: '/assets/images/team-dipak-o-shah-cutout.webp',
    alt: 'Portrait of Dipak O Shah, Founder of Roshani Technologies',
    description:
      'Driving innovation at Roshani Technologies since 1988 across CAD, CAM, CAE, BIM and AR/VR — empowering professionals through continuous learning and pushing the boundaries of design and engineering.',
    creamBg: false,
  },
  {
    name: 'Jagruti D Shah',
    role: 'Director',
    image: '/assets/images/team-jagruti-d-shah-cutout.webp',
    alt: 'Portrait of Jagruti D Shah, Director of Roshani Technologies',
    description:
      "Winner of MSME's Best Entrepreneur Award (Women) for 2025-26, she brings entrepreneurial leadership to Roshani Technologies.",
    creamBg: true,
  },
  {
    name: 'Nachiket D Shah',
    role: 'CEO, BIM Consultant & Product Designer',
    image: '/assets/images/team-nachiket-d-shah-cutout.webp',
    alt: 'Portrait of Nachiket D Shah, CEO of Roshani Technologies',
    description:
      'Since 2024, Nachiket has led Roshani Technologies, trained around 10,000 students, and founded Roshni Technology Foundation.',
    creamBg: false,
  },
  {
    name: 'Ujala D Shah',
    role: 'Technical Director',
    image: '/assets/images/team-ujala-d-shah-cutout.webp',
    alt: 'Portrait of Ujala D Shah, Technical Director of Roshani Technologies',
    description:
      "A Mechanical Engineer with GATE AIR 82 and a Master's in Rapid Prototyping, she brings technical expertise to Roshani Technologies.",
    creamBg: false,
  },
];

export const ABOUT_STATS = [
  { count: 34, suffix: '+', comma: false, label: ['Years of', 'Experience'] },
  { count: 10, suffix: 'M+', comma: false, label: ['Students &', 'Professionals', 'Trained'] },
  { count: 10000, suffix: '+', comma: true, label: ['Corporate Clients'] },
  { count: 100, suffix: '+', comma: false, label: ['Industry Ready', 'Courses'] },
];

export const HOME_OFFERINGS = [
  {
    badge: 'Consultancy',
    title: 'Engineering & Technical Consultancy',
    image: '/assets/images/offer-consultancy.jpg',
    alt: 'Engineering and Technical Consultancy',
    meta: [
      ['Solutions', 'CAD & BIM Setup'],
      ['Systems', 'Hardware Sizing'],
      ['Staffing', 'Skilled Manpower'],
      ['Coverage', 'AEC & Mechanical'],
    ],
    ctaLabel: 'Explore Services →',
    href: '/services',
  },
  {
    badge: 'Mechanical',
    title: 'CAD/CAM & Product Design',
    image: '/assets/images/offer-cad-cam.jpg',
    alt: 'CAD/CAM and Product Design',
    meta: [
      ['3D CAD', 'CATIA & SOLIDWORKS'],
      ['Parametric', 'Inventor & Creo'],
      ['CAM & Tooling', 'Mastercam & NX'],
      ['Format', 'Offline & Online'],
    ],
    ctaLabel: 'Explore Courses →',
    href: '/services',
  },
  {
    badge: 'AEC & BIM',
    title: 'Architecture, BIM & Construction',
    image: '/assets/images/offer-aec-bim.jpg',
    alt: 'Architecture, BIM and Construction',
    meta: [
      ['BIM Suite', 'Revit Arch / Str / MEP'],
      ['Coordination', 'Navisworks & Tekla'],
      ['Visualisation', 'SketchUp & Lumion'],
      ['Civil', 'Civil 3D & InfraWorks'],
    ],
    ctaLabel: 'Explore Courses →',
    href: '/services',
  },
  {
    badge: 'Simulation',
    title: 'CAE, Simulation & Analysis',
    image: '/assets/images/offer-simulation.jpg',
    alt: 'CAE, Simulation and Engineering Analysis',
    meta: [
      ['FEA & CFD', 'ANSYS & SIMULIA'],
      ['Validation', 'SolidWorks Sim'],
      ['Digital Twin', 'NX & Vuforia Studio'],
      ['Focus', 'Stress & Thermal'],
    ],
    ctaLabel: 'Explore Courses →',
    href: '/services',
  },
  {
    badge: 'Plant & E&I',
    title: 'Electrical, Plant & Piping Design',
    image: '/assets/images/offer-electrical-plant.jpg',
    alt: 'Electrical, Plant and Infrastructure Design',
    meta: [
      ['Electrical', 'AutoCAD Elec & EPLAN'],
      ['Plant 3D', 'SP3D, E3D & Plant 3D'],
      ['Piping', 'Layout & Isometrics'],
      ['Practice', 'Project Workflows'],
    ],
    ctaLabel: 'Enquire Now →',
    href: '/contact?enquiry=service&service=corporate-training',
  },
  {
    badge: 'Digital Tech',
    title: 'Emerging Tech & Digital Design',
    image: '/assets/images/offer-emerging-tech.jpg',
    alt: 'Emerging Technologies and Digital Design',
    meta: [
      ['Immersive', 'AR/VR, Unity & IoT'],
      ['Code & GIS', 'Python, Java & ArcGIS'],
      ['Generative', 'Rhino & Grasshopper'],
      ['Rendering', '3ds Max, V-Ray & Adobe'],
    ],
    ctaLabel: 'Explore Courses →',
    href: '/services',
  },
];

export const SOFTWARE_STRIP_LINKS = [
  { label: 'CATIA', to: '/courses/catia' },
  { label: 'SOLIDWORKS', to: '/courses/solidworks' },
  { label: 'AutoCAD', to: '/courses/autocad' },
  { label: 'ANSYS', to: '/courses/ansys' },
  { label: 'Revit', to: '/courses/revit' },
  { label: 'Tekla Structures', to: '/courses/tekla-structures' },
  { label: 'Rhino', to: '/courses/rhinoceros' },
  { label: 'V-Ray', to: '/courses/vray' },
  { label: 'Lumion', to: '/courses/lumion' },
  { label: 'Mastercam', to: '/courses/mastercam' },
];

export const TESTIMONIALS = [
  {
    prompt: 'Guidance that inspires',
    name: 'Vishva Patel',
    quote:
      'They have excellent communication skills, adapt their teaching methods to different students’ needs, and inspire a love for learning. Thanks Roshni Computer Services. Highly recommended for who are in search of institutes.',
  },
  {
    prompt: 'Learning made relatable',
    name: 'Hunaid Dhankot',
    quote:
      'It’s a really nice institute with highly experienced teachers and they connect every design to our day to day life so we can understand everything in a better way.',
  },
  {
    prompt: 'Practical-first teaching',
    name: 'Om K Patel',
    quote:
      'Excellent teaching staff. Goes directly to practical concepts and helps us to understand them thoroughly.',
  },
  {
    prompt: 'A welcoming place to learn',
    name: 'Dwij Trivedi',
    quote:
      'The best Educational Institute ever discerned in entire State to have an elegant combination of erudite,ingenious and diligent faculties with an amicable environment to learn with all flexibility provided with respect to time and course duration.',
  },
];

export const ORGANIZED_SERVICES = [
  [
    'Software Solutions',
    'Licensed CAD, BIM and product design software tailored for engineering offices, studios and educational labs.',
    'software-solutions',
  ],
  [
    'Hardware Compatibility',
    'Practical guidance on workstations, GPUs and hardware configurations suited to demanding CAD and BIM workloads.',
    'hardware-compatibility',
  ],
  [
    'Skilled Manpower',
    'Trained CAD, BIM and product design professionals ready to support project delivery and drafting schedules.',
    'skilled-manpower',
  ],
  [
    'Corporate Training',
    'Customised team training programmes delivered on site or at Technology Park Roshani to standardise team output.',
    'corporate-training',
  ],
  [
    'Architecture, Interior & Structural Consultancy',
    'Technical consultancy covering architectural planning, interior detailing, structural steel/concrete modelling and BIM coordination.',
    'architecture-interior-structural-consultancy',
  ],
  [
    'Product Design Consultancy',
    'Concept-to-model mechanical and industrial product design support, assemblies, surface modelling and manufacturing drawings.',
    'product-design-consultancy',
  ],
];

export const SOFTWARE_CATEGORIES = {
  CAD: ['autocad', 'microstation', 'autocad-map-3d', 'eplan-electric-p8', 'autodesk-raster-design', 'rhinoceros'],
  BIM: [
    'revit',
    'autodesk-navisworks-manage',
    'autodesk-forma',
    'autodesk-infraworks',
    'openroads-designer',
    'smartplant-3d',
    'aveva-e3d',
    'aveva-pdms',
    'pds',
    'mxroad',
    'autodesk-recap-pro',
  ],
  Structural: ['staad-pro', 'tekla-structures'],
  Mechanical: [
    'solidworks',
    'catia',
    'inventor-professional',
    'fusion-360',
    'mastercam',
    'creo-parametric',
    'siemens-nx',
    'solidedge',
  ],
  Simulation: ['ansys', 'autodesk-nastran', 'matlab', 'autodesk-insight'],
  Visualization: [
    'sketchup-pro',
    'lumion',
    'enscape',
    'vray',
    'twinmotion',
    'd5-render',
    '3ds-max',
    'autodesk-maya',
    'autodesk-showcase',
    'autodesk-mudbox',
  ],
};

export const SOFTWARE_SOLUTIONS_CARDS = [
  {
    image: '/assets/images/studio-training.webp',
    icon: 'pencil-ruler',
    title: 'CAD & Drafting',
    items: ['2D drafting and documentation', '3D modelling', 'Technical drawing creation', 'Design visualization'],
    filter: 'CAD',
  },
  {
    image: '/assets/images/courses/revit-architecture-structure-mep.webp',
    icon: 'building-2',
    title: 'Architecture & BIM',
    items: [
      'Architectural modelling',
      'Building Information Modelling',
      'Multidisciplinary coordination',
      'Construction documentation',
    ],
    filter: 'BIM',
  },
  {
    image: '/assets/images/courses/staad-pro.webp',
    icon: 'boxes',
    title: 'Structural Engineering',
    items: [
      'Structural modelling',
      'Structural analysis and design',
      'Steel and concrete structures',
      'Engineering documentation',
    ],
    filter: 'Structural',
  },
  {
    image: '/assets/images/mech-design.webp',
    icon: 'cog',
    title: 'Mechanical & Product Design',
    items: [
      'Mechanical component design',
      'Parametric modelling',
      'Assembly development',
      'Manufacturing documentation',
    ],
    filter: 'Mechanical',
  },
  {
    image: '/assets/images/courses/autodesk-nastran.webp',
    icon: 'scan-line',
    title: 'Engineering Analysis & Simulation',
    items: [
      'Finite element analysis',
      'Engineering simulation',
      'Performance evaluation',
      'Design optimization',
    ],
    filter: 'Simulation',
  },
  {
    image: '/assets/images/courses/d5-render.webp',
    icon: 'monitor',
    title: 'Visualization & Rendering',
    items: [
      'Photorealistic rendering',
      'Architectural visualization',
      'Product visualization',
      'Design presentations',
    ],
    filter: 'Visualization',
  },
];

export const CONSULTANCY_EXPERTISE = [
  {
    image: '/assets/images/auth-arch-cad.webp',
    alt: 'Glass house rendering with architectural drawing lines',
    icon: 'drafting-compass',
    title: 'Architectural Design & Planning',
    items: [
      'Conceptual design and planning',
      'Building layout development',
      'Architectural drawings',
      '3D modelling and visualization',
      'Space planning and optimization',
    ],
  },
  {
    image: '/assets/images/consultancy/interior.webp',
    alt: 'Living room with seating arranged around a coffee table',
    icon: 'sofa',
    title: 'Interior Design & Detailing',
    items: [
      'Residential and commercial interiors',
      'Space utilization planning',
      'Furniture layout and detailing',
      'Interior visualization',
      'Detailed working drawings',
    ],
  },
  {
    image: '/assets/images/consultancy/steel.webp',
    alt: 'Workers fixing reinforcing steel on a concrete slab',
    icon: 'building-2',
    title: 'Structural Engineering',
    items: [
      'Structural modelling and analysis',
      'Steel and concrete design',
      'Structural detailing',
      'Engineering calculations',
      'Design review and optimization',
    ],
  },
  {
    image: '/assets/images/hero-bim.webp',
    alt: 'Three-dimensional building model showing structural and service systems',
    icon: 'boxes',
    title: 'BIM Consultancy',
    items: [
      'Building Information Modelling',
      'Multidisciplinary coordination',
      'Clash detection',
      'BIM documentation',
      'Model management',
    ],
  },
  {
    image: '/assets/images/mech-design.webp',
    alt: 'Cutaway assembly of a mechanical transmission',
    icon: 'cog',
    title: 'Product Design & Development',
    items: [
      'Conceptual product design',
      'Mechanical component modelling',
      'Assembly design',
      'Product visualization',
      'Manufacturing drawings',
    ],
  },
  {
    image: '/assets/images/consultancy/construction.webp',
    alt: 'Designer drafting a dimensioned floor plan',
    icon: 'pencil-ruler',
    title: 'CAD Drafting & Documentation',
    items: [
      '2D drafting and detailing',
      '3D CAD modelling',
      'Technical documentation',
      'Drawing conversion',
      'Engineering drawing standardization',
    ],
  },
];

export const CONSULTANCY_PROJECTS = [
  {
    title: 'Industrial Shed Design',
    category: 'Structural Engineering',
    image: '/assets/images/consultancy/shed.webp',
    alt: 'Steel roof trusses spanning a warehouse floor',
    description: 'A clear-span roof layout that leaves room for storage and material handling.',
  },
  {
    title: 'Corporate Office Interiors',
    category: 'Interior Design',
    image: '/assets/images/consultancy/office.webp',
    alt: 'Office corridor with glass partitions and timber finishes',
    description: 'Glazed meeting rooms bring daylight into shared office spaces.',
  },
  {
    title: 'Plant BIM Model',
    category: 'BIM Consultancy',
    image: '/assets/images/courses/pds.webp',
    alt: 'Digital plant model showing piping and industrial equipment',
    description: 'A coordinated model for checking pipe routes and equipment clearances.',
  },
  {
    title: 'Equipment Product Design',
    category: 'Product Development',
    image: '/assets/images/courses/catia.webp',
    alt: 'Exploded CAD view of a turbine assembly',
    description: 'An exploded assembly showing how turbine components fit together.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What are the fees and batch schedules?',
    answer:
      'Contact our team directly for current batch schedules and fee details tailored to your chosen course and mode.',
  },
  {
    question: 'Which software courses are offered?',
    answer:
      'Ten focused courses: AutoCAD, Revit (Architecture, Structure & MEP), Tekla Structures, SketchUp Pro, Rhinoceros, Grasshopper, CATIA, Inventor Professional, Programming with iLogic and Fusion 360.',
  },
  {
    question: 'Can I contribute an engineering article to the Blogs section?',
    answer:
      'Yes. Create an account as a Student, Trainer or Guest Author, draft your article in the Dashboard and submit it for editorial review.',
  },
  {
    question: 'Are classroom and online modes available?',
    answer:
      'Select your preferred mode in the enquiry form and our team will confirm upcoming schedule options.',
  },
];

export const COURSE_CATEGORY_CARDS = [
  {
    category: 'Product Designing and Manufacturing',
    title: 'Product Designing and Manufacturing',
    description: 'Mechanical CAD, assemblies, product design and automation.',
  },
  {
    category: 'Architecture, Engineering, and Construction',
    title: 'Architecture, Engineering, and Construction',
    description: 'Architecture, civil engineering, BIM and 3D modelling.',
  },
  {
    category: 'Professional Courses',
    title: 'Professional Courses',
    description: 'Code Warrior, Solid Foundations, Creative Designer and Master Builder.',
  },
];

export const FOOTER_SOCIALS = {
  linkedin: 'https://www.linkedin.com/company/roshanitechnologiespvtltd/',
  instagram: 'https://www.instagram.com/roshanitechnologiespvt.ltd/',
  facebook: 'https://www.facebook.com/roshanicomputerservices/',
};
