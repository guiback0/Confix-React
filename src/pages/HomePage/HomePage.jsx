import { useState, useEffect } from 'react';
import ConferencesCardList from '../../components/ConferencesCardList/ConferencesCardList';
import Loading from '../../shared/Loading/Loading';
import './HomePage.css';

const HomePage = () => {
  const [conferences, setConferences] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data pour les conférences
  const mockConferences = [
    {
      id: '1',
      title: 'Cybersécurité et Intelligence Artificielle',
      date: '2024-03-15',
      description: 'Une conférence passionnante sur l\'intersection entre la cybersécurité et l\'intelligence artificielle. Découvrez les dernières innovations et défis dans ce domaine en constante évolution.',
      img: 'https://images.unsplash.com/photo-1551808525-51a94da548ce?w=400',
      design: {
        mainColor: '#e74c3c',
        secondColor: '#c0392b'
      }
    },
    {
      id: '2',
      title: 'DevOps et Cloud Computing',
      date: '2024-04-20',
      description: 'Explorez les meilleures pratiques DevOps et les solutions cloud modernes. Cette conférence couvre les outils, processus et méthodologies pour une transformation digitale réussie.',
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
      design: {
        mainColor: '#3498db',
        secondColor: '#2980b9'
      }
    },
    {
      id: '3',
      title: 'Développement Web Frontend',
      date: '2024-05-10',
      description: 'Les tendances actuelles du développement frontend : React, Vue.js, et les nouveaux frameworks. Participez aux ateliers pratiques et rencontrez la communauté des développeurs.',
      img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
      design: {
        mainColor: '#27ae60',
        secondColor: '#229954'
      }
    }
  ];

  useEffect(() => {
    // Simuler un appel API
    const fetchConferences = () => {
      setTimeout(() => {
        setConferences(mockConferences);
        setLoading(false);
      }, 1500);
    };

    fetchConferences();
  }, []);

  if (loading) {
    return <Loading text="Chargement des conférences..." />;
  }

  return (
    <div className="home-page">
      <h1>Liste des Conférences</h1>
      <p>Bienvenue sur notre plateforme de gestion de conférences.</p>
      
      <ConferencesCardList conferences={conferences} />
    </div>
  );
};

export default HomePage;