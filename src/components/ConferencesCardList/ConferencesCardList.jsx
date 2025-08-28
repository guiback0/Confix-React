import Card from '../../shared/Card/Card';
import './ConferencesCardList.css';

const ConferencesCardList = ({ conferences, showActions = false, onEdit, onDelete }) => {


  if (!conferences || conferences.length === 0) {
    return (
      <div className="conferences-empty">
        <p>Aucune conférence disponible pour le moment.</p>
      </div>
    );
  }

  return (
    <div className="conferences-card-list">
      <div className="conferences-grid">
        {conferences.map(conference => (
          <div key={conference.id} className="conference-card-container">
            <Card 
              conference={conference}
              showActions={showActions}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConferencesCardList;