import { Link } from 'react-router-dom';
import './Card.css';

const Card = ({ 
  conference, 
  showActions = false, 
  onEdit, 
  onDelete 
}) => {
  const { id, title, date, description, img, design } = conference;
  
 

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="card" >
      {img && (
        <div className="card-image">
          <img src={img} alt={title} />
        </div>
      )}
      
      <div className="card-content">
        <h3 className="card-title">
          <Link 
            to={`/conference/${id}`} 
            style={{ color: design?.mainColor || '#3498db' }}
          >
            {title}
          </Link>
        </h3>

        <p className="card-date" style={{ color: design?.secondColor || '#2980b9' }}>{formatDate(date)}</p>

        <p className="card-description">
          {description?.length > 150 
            ? `${description.substring(0, 150)}...` 
            : description
          }
        </p>
        
        {showActions && (
          <div className="card-actions">
            <button 
              className="btn-action btn-edit" 
              onClick={() => onEdit(conference)}
            >
              Modifier
            </button>
            <button 
              className="btn-action btn-delete" 
              onClick={() => onDelete(conference)}
            >
              Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;