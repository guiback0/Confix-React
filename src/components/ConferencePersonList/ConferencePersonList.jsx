import './ConferencePersonList.css';

const ConferencePersonList = ({ 
  people, 
  title, 
  type = 'speakers', // 'speakers' or 'stakeholders'
  emptyMessage 
}) => {
  if (!people || people.length === 0) {
    return (
      <div className="person-list-section">
        <h2>{title}</h2>
        <p>{emptyMessage || `Aucun ${type === 'speakers' ? 'intervenant' : 'partie prenante'} défini pour cette conférence.`}</p>
      </div>
    );
  }

  const renderPersonCard = (person, index) => {
    const hasImage = person.img && type === 'stakeholders';
    const initials = `${person.firstname[0]}${person.lastname[0]}`;
    
    return (
      <div key={index} className={`person-card person-card-${type}`}>
        <div className="person-avatar">
          {hasImage ? (
            <>
              <img
                src={person.img}
                alt={`${person.firstname} ${person.lastname}`}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="avatar-fallback" style={{ display: 'none' }}>
                {initials}
              </div>
            </>
          ) : (
            <div className={`avatar-generated avatar-${type}`}>
              {initials}
            </div>
          )}
        </div>
        <div className="person-info">
          <h3>
            {person.firstname} {person.lastname}
          </h3>
          {person.job && type === 'stakeholders' && (
            <p className="person-job">{person.job}</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="person-list-section">
      <h2>{title}</h2>
      <div className={`person-list person-list-${type}`}>
        {people.map(renderPersonCard)}
      </div>
    </div>
  );
};

export default ConferencePersonList;