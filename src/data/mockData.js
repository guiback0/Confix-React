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
];
