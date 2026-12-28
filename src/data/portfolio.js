export const portfolio = {
  name: 'Maha Khan',
  title: 'Junior .NET Full-Stack Developer',
  email: 'mahamehboobkhan567@gmail.com',
  phone: '+92 343 2274087',
  phoneHref: '+923432274087',
  linkedin: 'https://linkedin.com/in/maha-khan-62b084280',
  summary:
    'Computer Science graduate and Junior .NET Full-Stack Developer with hands-on experience delivering web application features through professional internship work and software projects. Proficient in C#, ASP.NET Core 8 Web API, React.js, and relational database development using SQL Server and PostgreSQL.',
  about:
    'I build dependable, end-to-end web application workflows—from RESTful APIs and secure authentication to responsive React.js interfaces and database-driven functionality. My work combines clean architecture, practical data access, and thoughtful integrations including JWT authorization, Stripe, and AI-powered retrieval.',
  experience: [
    {
      role: '.NET Backend & Frontend Development Intern',
      organization: 'Astrik',
      period: 'September 2026 – Present',
      points: [
        'Develop RESTful APIs and backend features using C# and ASP.NET Core.',
        'Integrate SQL Server operations through Entity Framework Core.',
        'Create responsive React.js interface components for end-to-end workflows.',
        'Implement CRUD functionality, JWT authentication, role-based authorization, layered architecture, and repository-based development.',
      ],
    },
  ],
  education: [
    {
      degree: 'BS Computer Science (BSCS)',
      organization: 'Karachi Institute of Economics and Technology (KIET)',
      period: '2022 – 2026',
    },
  ],
  skills: [
    {
      title: 'Programming Languages',
      items: ['C#', 'Java', 'JavaScript', 'Kotlin'],
    },
    {
      title: 'Backend',
      items: ['ASP.NET Core 8 Web API', 'RESTful API Development', 'CRUD Operations'],
    },
    {
      title: 'Frontend',
      items: ['React.js', 'HTML5', 'CSS3'],
    },
    {
      title: 'Databases & Data Access',
      items: ['SQL Server', 'PostgreSQL', 'SQLite', 'Dapper', 'Entity Framework Core'],
    },
    {
      title: 'Security & Architecture',
      items: [
        'JWT',
        'Claims',
        'Role-Based Authorization',
        'Clean / Layered Architecture',
        'Repository Pattern',
        'Dependency Injection',
      ],
    },
    {
      title: 'AI & Integrations',
      items: ['Ollama', 'RAG', 'Qdrant', 'Function Calling', 'Stripe'],
    },
    {
      title: 'Tools',
      items: ['Visual Studio', 'VS Code', 'SSMS', 'Swagger', 'Postman', 'Git', 'GitHub'],
    },
  ],
  projects: [
    {
      id: 'subflow',
      number: '01',
      title: 'SubFlow',
      subtitle: 'Software Subscription Management System',
      summary:
        'A full-stack subscription platform for plans, customers, renewals, payments, invoices, notifications, and administrative reporting.',
      description:
        'SubFlow combines JWT-protected customer and SuperAdmin workflows with Stripe test-mode checkout and webhook processing. It also includes an Ollama and Qdrant-based RAG chatbot, document ingestion, embeddings, source citations, and customer-scoped function calling.',
      stack: ['.NET 8', 'React.js', 'SQL Server', 'Dapper'],
      features: [
        'Subscription, renewal, invoice, and payment workflows',
        'Stripe test-mode checkout and webhook status updates',
        'Ollama + Qdrant RAG chatbot with source citations',
        'Customer-scoped function calling and Clean Architecture',
      ],
      images: [
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.39 AM (1).jpeg',
          alt: 'SubFlow subscription plans',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.40 AM (1).jpeg',
          alt: 'SubFlow categories',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.40 AM (2).jpeg',
          alt: 'SubFlow customers',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.40 AM (3).jpeg',
          alt: 'SubFlow add product',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.40 AM.jpeg',
          alt: 'SubFlow subscriptions',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.41 AM (1).jpeg',
          alt: 'SubFlow customers workspace',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.41 AM (2).jpeg',
          alt: 'SubFlow add customer',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.41 AM.jpeg',
          alt: 'SubFlow payments',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.42 AM (1).jpeg',
          alt: 'SubFlow invoice',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.42 AM.jpeg',
          alt: 'SubFlow notifications',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.43 AM (1).jpeg',
          alt: 'SubFlow audit logs',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.43 AM (2).jpeg',
          alt: 'SubFlow features',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.43 AM.jpeg',
          alt: 'SubFlow AI chatbot',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.44 AM (1).jpeg',
          alt: 'SubFlow available plans',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.44 AM (2).jpeg',
          alt: 'SubFlow welcome dashboard',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.44 AM.jpeg',
          alt: 'SubFlow software products',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.45 AM.jpeg',
          alt: 'SubFlow my subscriptions',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.46 AM (1).jpeg',
          alt: 'SubFlow customer available plans',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.46 AM.jpeg',
          alt: 'SubFlow customer dashboard',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.47 AM.jpeg',
          alt: 'SubFlow customer products',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.48 AM.jpeg',
          alt: 'SubFlow customer subscriptions',
        },
      ],
    },
    {
      id: 'library',
      number: '02',
      title: 'Library Lending Management',
      subtitle: 'Role-based library operations platform',
      summary:
        'A responsive library system for books, authors, categories, members, loans, reservations, fines, and weighted book recommendations.',
      description:
        'This project uses ASP.NET Core 8 RESTful APIs and a React.js interface to support Admin, Librarian, and Member roles. It includes JWT permissions, CRUD operations, input validation, relational database functionality, and recommendation scoring.',
      stack: ['ASP.NET Core 8', 'C#', 'EF Core', 'SQL Server', 'React.js'],
      features: [
        'Admin, Librarian, and Member role permissions',
        'Books, authors, categories, loans, reservations, and fines',
        'JWT authentication, validation, and relational workflows',
        'Weighted-scoring book recommendations',
      ],
      images: [
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.27 AM (1).jpeg',
          alt: 'Library user management',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.27 AM.jpeg',
          alt: 'Library admin dashboard',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.28 AM (1).jpeg',
          alt: 'Library books',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.28 AM.jpeg',
          alt: 'Library authors',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.29 AM.jpeg',
          alt: 'Library reservations',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.30 AM (1).jpeg',
          alt: 'Library recommendation feedback',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.30 AM.jpeg',
          alt: 'Library fines',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.31 AM.jpeg',
          alt: 'Library add author',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.32 AM.jpeg',
          alt: 'Library issued books',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.33 AM (1).jpeg',
          alt: 'Library add copy',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.33 AM.jpeg',
          alt: 'Library issue a book',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.34 AM (1).jpeg',
          alt: 'Library add category',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.34 AM.jpeg',
          alt: 'Library fines management',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.35 AM (1).jpeg',
          alt: 'Library fine details',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.35 AM (2).jpeg',
          alt: 'Library reserve a book',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.35 AM.jpeg',
          alt: 'Library reservations workspace',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.36 AM (1).jpeg',
          alt: 'Library fine management',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.36 AM (2).jpeg',
          alt: 'Library librarian dashboard',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.36 AM.jpeg',
          alt: 'Library dashboard',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.37 AM (1).jpeg',
          alt: 'Library sidebar',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.37 AM (2).jpeg',
          alt: 'Library books workspace',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.37 AM.jpeg',
          alt: 'Library member dashboard',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.38 AM (1).jpeg',
          alt: 'Library authors workspace',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.38 AM (2).jpeg',
          alt: 'Library categories',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.38 AM.jpeg',
          alt: 'Library books workspace',
        },
        {
          src: '/images/WhatsApp Image 2026-12-24 at 10.52.39 AM.jpeg',
          alt: 'Library recommendations',
        },
      ],
    },
    {
      id: 'smartswap',
      number: '03',
      title: 'SmartSwap',
      subtitle: 'Android peer-learning platform',
      summary:
        'A final-year Android project for intermediate students to create profiles and connect with peers for subject-based skill exchange.',
      description:
        'SmartSwap supports profile creation and subject-based matching between learners who want to teach and those seeking to learn different subjects.',
      stack: ['Kotlin', 'Android Studio', 'XML', 'PostgreSQL'],
      features: [
        'Student profile creation',
        'Subject-based learner matching',
        'Teach-and-learn exchange workflow',
      ],
      images: [
        {
          src: '/images/s.jpeg',
          alt: 'SmartSwap splash screen',
        },
        {
          src: '/images/d.jpeg',
          alt: 'SmartSwap dashboard',
        },
        {
          src: '/images/d (2).jpeg',
          alt: 'SmartSwap teaching and learning session cards',
        },
        {
          src: '/images/c.jpeg',
          alt: 'SmartSwap session management options',
        },
        {
          src: '/images/q.jpeg',
          alt: 'SmartSwap booked teaching sessions',
        },
        {
          src: '/images/v.jpeg',
          alt: 'SmartSwap booked session details',
        },
        {
          src: '/images/e.jpeg',
          alt: 'SmartSwap profile reviews',
        },
        {
          src: '/images/r.jpeg',
          alt: 'SmartSwap five-star profile reviews',
        },
        {
          src: '/images/f.jpeg',
          alt: 'SmartSwap uploaded biology notes',
        },
        {
          src: '/images/sub.jpeg',
          alt: 'SmartSwap quiz subject selection',
        },
        {
          src: '/images/x.jpeg',
          alt: 'SmartSwap generate notes screen',
        },
      ],
    },
  ],
  languages: [
    { name: 'English', level: 'Intermediate' },
    { name: 'Urdu', level: 'Native' },
  ],
}
