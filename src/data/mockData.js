// Mock data pour les conférences
export const mockConferences = [
   {
      id: "1",
      title: "Cybersécurité et Intelligence Artificielle",
      date: "2024-03-15",
      description:
         "Une conférence passionnante sur l'intersection entre la cybersécurité et l'intelligence artificielle. Découvrez les dernières innovations et défis dans ce domaine en constante évolution.",
      img: "https://images.unsplash.com/photo-1551808525-51a94da548ce?w=400",
      content:
         "Cette conférence explore les dernières avancées en cybersécurité appliquées aux systèmes d'intelligence artificielle. Nous aborderons les vulnérabilités spécifiques aux modèles d'IA, les techniques d'attaque et de défense, ainsi que les frameworks de sécurité émergents.",
      duration: "2h30",
      osMap: {
         addressl1: "123 Avenue de la Technologie",
         addressl2: "Bâtiment Innovation",
         postalCode: "75001",
         city: "Paris",
         coordinates: [48.8566, 2.3522],
      },
      speakers: [
         {
            firstname: "Marie",
            lastname: "Dubois",
         },
         {
            firstname: "Pierre",
            lastname: "Martin",
         },
      ],
      stakeholders: [
         {
            firstname: "Jean",
            lastname: "Dupont",
            job: "Expert en Cybersécurité",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
         },
         {
            firstname: "Sophie",
            lastname: "Laurent",
            job: "Chercheur en IA",
            img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
         },
      ],
      design: {
         mainColor: "#e74c3c",
         secondColor: "#c0392b",
      },
   },
   {
      id: "2",
      title: "DevOps et Cloud Computing",
      date: "2024-04-20",
      description:
         "Explorez les meilleures pratiques DevOps et les solutions cloud modernes. Cette conférence couvre les outils, processus et méthodologies pour une transformation digitale réussie.",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400",
      content:
         "Découvrez comment optimiser vos déploiements avec les pratiques DevOps modernes. Nous couvrirons Docker, Kubernetes, CI/CD, Infrastructure as Code, et les stratégies de monitoring et de scaling dans le cloud.",
      duration: "3h00",
      osMap: {
         addressl1: "456 Rue du Cloud",
         addressl2: "Centre de Conférences Tech",
         postalCode: "69000",
         city: "Lyon",
         coordinates: [45.764, 4.8357],
      },
      speakers: [
         {
            firstname: "Thomas",
            lastname: "Bernard",
         },
         {
            firstname: "Claire",
            lastname: "Moreau",
         },
      ],
      stakeholders: [
         {
            firstname: "Alexandre",
            lastname: "Petit",
            job: "DevOps Engineer",
            img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
         },
         {
            firstname: "Émilie",
            lastname: "Roux",
            job: "Cloud Architect",
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
         },
      ],
      design: {
         mainColor: "#3498db",
         secondColor: "#2980b9",
      },
   },
   {
      id: "3",
      title: "Développement Web Frontend",
      date: "2024-05-10",
      description:
         "Les tendances actuelles du développement frontend : React, Vue.js, et les nouveaux frameworks. Participez aux ateliers pratiques et rencontrez la communauté des développeurs.",
      img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400",
      content:
         "Plongez dans l'écosystème frontend moderne avec les dernières versions de React, Vue.js, Angular et les nouveaux frameworks comme Svelte. Ateliers pratiques sur les hooks, la gestion d'état, et les performances.",
      duration: "4h00",
      osMap: {
         addressl1: "789 Boulevard des Développeurs",
         addressl2: "Campus Numérique",
         postalCode: "33000",
         city: "Bordeaux",
         coordinates: [44.8378, -0.5792],
      },
      speakers: [
         {
            firstname: "Lucas",
            lastname: "Durand",
         },
         {
            firstname: "Camille",
            lastname: "Leroy",
         },
      ],
      stakeholders: [
         {
            firstname: "Nicolas",
            lastname: "Garcia",
            job: "Frontend Developer",
            img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
         },
         {
            firstname: "Julia",
            lastname: "Simon",
            job: "UX/UI Designer",
            img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
         },
      ],
      design: {
         mainColor: "#27ae60",
         secondColor: "#229954",
      },
   },
   {
      id: "4",
      title: "Intelligence Artificielle et Machine Learning",
      date: "2024-06-15",
      description:
         "Découvrez les applications pratiques de l'IA et du ML dans l'industrie moderne. Atelier sur TensorFlow, PyTorch et les modèles de deep learning.",
      img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400",
      content:
         "Cette conférence explore les techniques avancées d'apprentissage automatique et leurs applications concrètes. Formation pratique sur les réseaux de neurones, vision par ordinateur et traitement du langage naturel.",
      duration: "5h00",
      osMap: {
         addressl1: "456 Rue de l'Innovation",
         addressl2: "Centre IA",
         postalCode: "69000",
         city: "Lyon",
         coordinates: [45.764, 4.8357],
      },
      speakers: [
         {
            firstname: "Dr. Alice",
            lastname: "Chen",
         },
         {
            firstname: "Mohamed",
            lastname: "Benali",
         },
      ],
      stakeholders: [
         {
            firstname: "Sarah",
            lastname: "Johnson",
            job: "AI Research Scientist",
            img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
         },
         {
            firstname: "Alex",
            lastname: "Rodriguez",
            job: "ML Engineer",
            img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
         },
      ],
      design: {
         mainColor: "#9b59b6",
         secondColor: "#8e44ad",
      },
   },
   {
      id: "5",
      title: "Blockchain et Cryptomonnaies",
      date: "2024-07-20",
      description:
         "Comprendre la technologie blockchain et ses applications au-delà des cryptomonnaies. Smart contracts, DeFi et NFTs expliqués.",
      img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400",
      content:
         "Plongez dans l'écosystème blockchain avec une approche technique et pratique. Développement de smart contracts, création de DApps et analyse des protocoles DeFi populaires.",
      duration: "3h30",
      osMap: {
         addressl1: "123 Crypto Avenue",
         addressl2: "Blockchain Hub",
         postalCode: "13000",
         city: "Marseille",
         coordinates: [43.2965, 5.3698],
      },
      speakers: [
         {
            firstname: "David",
            lastname: "Kim",
         },
         {
            firstname: "Emma",
            lastname: "Wilson",
         },
      ],
      stakeholders: [
         {
            firstname: "Michael",
            lastname: "Thompson",
            job: "Blockchain Developer",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
         },
         {
            firstname: "Lisa",
            lastname: "Zhang",
            job: "DeFi Specialist",
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
         },
      ],
      design: {
         mainColor: "#f39c12",
         secondColor: "#e67e22",
      },
   },
   {
      id: "6",
      title: "UX/UI Design et Prototypage",
      date: "2024-08-10",
      description:
         "Méthodes modernes de design d'interface utilisateur. Figma, Adobe XD, et techniques de prototypage rapide pour créer des expériences exceptionnelles.",
      img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400",
      content:
         "Formation complète sur les principes du design UX/UI moderne. Création de wireframes, design systems, tests utilisateurs et optimisation de l'expérience utilisateur.",
      duration: "4h30",
      osMap: {
         addressl1: "789 Design Street",
         addressl2: "Creative Center",
         postalCode: "44000",
         city: "Nantes",
         coordinates: [47.2184, -1.5536],
      },
      speakers: [
         {
            firstname: "Sophie",
            lastname: "Martin",
         },
         {
            firstname: "Thomas",
            lastname: "Dubois",
         },
      ],
      stakeholders: [
         {
            firstname: "Marie",
            lastname: "Lefebvre",
            job: "Senior UX Designer",
            img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
         },
         {
            firstname: "Pierre",
            lastname: "Moreau",
            job: "UI/UX Consultant",
            img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
         },
      ],
      design: {
         mainColor: "#e91e63",
         secondColor: "#c2185b",
      },
   },
   {
      id: "7",
      title: "Data Science et Analytics",
      date: "2024-09-05",
      description:
         "Analyse de données avancée avec Python, R et SQL. Visualisation de données, statistiques prédictives et business intelligence.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
      content:
         "Maîtrisez les outils et techniques de data science moderne. Pandas, NumPy, Matplotlib, analyse prédictive et création de tableaux de bord interactifs.",
      duration: "6h00",
      osMap: {
         addressl1: "321 Data Boulevard",
         addressl2: "Analytics Campus",
         postalCode: "31000",
         city: "Toulouse",
         coordinates: [43.6047, 1.4442],
      },
      speakers: [
         {
            firstname: "Dr. Robert",
            lastname: "Anderson",
         },
         {
            firstname: "Julia",
            lastname: "Garcia",
         },
      ],
      stakeholders: [
         {
            firstname: "Carlos",
            lastname: "Silva",
            job: "Data Scientist",
            img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
         },
         {
            firstname: "Anna",
            lastname: "Kowalski",
            job: "Analytics Manager",
            img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
         },
      ],
      design: {
         mainColor: "#00bcd4",
         secondColor: "#0097a7",
      },
   },
   {
      id: "8",
      title: "Mobile Development React Native",
      date: "2024-10-12",
      description:
         "Développement d'applications mobiles cross-platform avec React Native. iOS, Android, et déploiement sur les stores.",
      img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
      content:
         "Formation pratique sur React Native : navigation, état global, intégration API, notifications push et publication sur App Store et Google Play.",
      duration: "5h30",
      osMap: {
         addressl1: "654 Mobile Ave",
         addressl2: "Tech Innovation Center",
         postalCode: "67000",
         city: "Strasbourg",
         coordinates: [48.5734, 7.7521],
      },
      speakers: [
         {
            firstname: "Kevin",
            lastname: "O'Connor",
         },
         {
            firstname: "Fatima",
            lastname: "Al-Rashid",
         },
      ],
      stakeholders: [
         {
            firstname: "James",
            lastname: "Brown",
            job: "Mobile App Developer",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
         },
         {
            firstname: "Priya",
            lastname: "Sharma",
            job: "React Native Expert",
            img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
         },
      ],
      design: {
         mainColor: "#ff5722",
         secondColor: "#d84315",
      },
   },
   {
      id: "9",
      title: "Architecture Microservices",
      date: "2024-11-18",
      description:
         "Conception et déploiement d'architectures microservices. Docker, Kubernetes, API Gateway et monitoring distribué.",
      img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400",
      content:
         "Apprenez à concevoir des systèmes distribués robustes. Patterns microservices, orchestration avec Kubernetes, service mesh et observabilité.",
      duration: "7h00",
      osMap: {
         addressl1: "987 Architecture Lane",
         addressl2: "Enterprise Solutions Hub",
         postalCode: "59000",
         city: "Lille",
         coordinates: [50.6292, 3.0573],
      },
      speakers: [
         {
            firstname: "Ahmed",
            lastname: "Hassan",
         },
         {
            firstname: "Elena",
            lastname: "Popov",
         },
      ],
      stakeholders: [
         {
            firstname: "Mark",
            lastname: "Williams",
            job: "Solutions Architect",
            img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
         },
         {
            firstname: "Yuki",
            lastname: "Tanaka",
            job: "DevOps Engineer",
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
         },
      ],
      design: {
         mainColor: "#795548",
         secondColor: "#5d4037",
      },
   },
   {
      id: "10",
      title: "Sécurité Web et Ethical Hacking",
      date: "2024-12-08",
      description:
         "Formation sur la sécurité des applications web. OWASP Top 10, tests de pénétration et techniques de protection avancées.",
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400",
      content:
         "Sécurisez vos applications web contre les menaces modernes. XSS, CSRF, injection SQL, authentification sécurisée et audit de sécurité.",
      duration: "4h00",
      osMap: {
         addressl1: "147 Security Boulevard",
         addressl2: "CyberSec Institute",
         postalCode: "35000",
         city: "Rennes",
         coordinates: [48.1173, -1.6778],
      },
      speakers: [
         {
            firstname: "Captain",
            lastname: "Security",
         },
         {
            firstname: "Hana",
            lastname: "Kim",
         },
      ],
      stakeholders: [
         {
            firstname: "Victor",
            lastname: "Petrov",
            job: "Security Consultant",
            img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
         },
         {
            firstname: "Nadia",
            lastname: "Ben-Ali",
            job: "Penetration Tester",
            img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
         },
      ],
      design: {
         mainColor: "#607d8b",
         secondColor: "#455a64",
      },
   },
   {
      id: "11",
      title: "Flutter et Développement Multi-plateforme",
      date: "2025-01-15",
      description:
         "Créez des applications natives iOS et Android avec Flutter. Dart, widgets personnalisés et intégration avec Firebase.",
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400",
      content:
         "Formation complète Flutter : widgets, navigation, gestion d'état, animations, API REST et déploiement sur les stores mobiles.",
      duration: "6h30",
      osMap: {
         addressl1: "258 Flutter Street",
         addressl2: "Mobile Dev Center",
         postalCode: "34000",
         city: "Montpellier",
         coordinates: [43.6110, 3.8767],
      },
      speakers: [
         {
            firstname: "Raj",
            lastname: "Patel",
         },
         {
            firstname: "Ingrid",
            lastname: "Nielsen",
         },
      ],
      stakeholders: [
         {
            firstname: "Diego",
            lastname: "Fernandez",
            job: "Flutter Developer",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
         },
         {
            firstname: "Olivia",
            lastname: "Johnson",
            job: "Mobile UX Designer",
            img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
         },
      ],
      design: {
         mainColor: "#2196f3",
         secondColor: "#1976d2",
      },
   },
   {
      id: "12",
      title: "GraphQL et APIs Modernes",
      date: "2025-02-22",
      description:
         "Maîtrisez GraphQL pour des APIs plus efficaces. Apollo, Relay, subscriptions en temps réel et optimisation des requêtes.",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
      content:
         "Découvrez GraphQL comme alternative moderne à REST. Schema design, resolvers, caching, sécurité et intégration avec React/Vue.",
      duration: "5h00",
      osMap: {
         addressl1: "369 GraphQL Avenue",
         addressl2: "API Development Center",
         postalCode: "21000",
         city: "Dijon",
         coordinates: [47.3220, 5.0415],
      },
      speakers: [
         {
            firstname: "Sam",
            lastname: "Taylor",
         },
         {
            firstname: "Mei",
            lastname: "Wong",
         },
      ],
      stakeholders: [
         {
            firstname: "Ryan",
            lastname: "Murphy",
            job: "Backend Developer",
            img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
         },
         {
            firstname: "Zara",
            lastname: "Ahmed",
            job: "API Architect",
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
         },
      ],
      design: {
         mainColor: "#4caf50",
         secondColor: "#388e3c",
      },
   },
];

// Mock data pour les utilisateurs
export const mockUsers = [
   {
      id: "1",
      password: "admin123",
      type: "admin",
   },
   {
      id: "2",
      password: "user123",
      type: "user",
   },
   {
      id: "3",
      password: "moderator456",
      type: "user",
   },
   {
      id: "4",
      password: "admin456",
      type: "admin",
   },
   {
      id: "5",
      password: "guest789",
      type: "user",
   },
   {
      id: "6",
      password: "user456",
      type: "user",
   },
   {
      id: "7",
      password: "test123",
      type: "user",
   },
   {
      id: "8",
      password: "demo789",
      type: "admin",
   },
   {
      id: "9",
      password: "manager123",
      type: "user",
   },
];
