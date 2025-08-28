import './ConferenceHeader.css';

const ConferenceHeader = ({ conference }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getBackgroundStyle = () => {
    return {
      backgroundImage: `
        linear-gradient(135deg, ${conference.design.mainColor}E6, ${conference.design.secondColor}E6),
        url('${conference.img}')
      `,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundBlendMode: 'overlay'
    };
  };

  return (
    <div
      className="conference-header"
      style={getBackgroundStyle()}
    >
      <div className="conference-header-overlay">
        <div className="conference-header-content">
          <div className="conference-meta-top">
            <span className="conference-type">Conférence</span>
            <span className="conference-date">{formatDate(conference.date)}</span>
          </div>
          
          <h1 className="conference-title">{conference.title}</h1>
          
          {conference.duration && (
            <div className="conference-duration">
              <span>Durée : {conference.duration}</span>
            </div>
          )}
          
          <div className="conference-accent-line" 
               style={{ backgroundColor: conference.design.mainColor }}>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConferenceHeader;