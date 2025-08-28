import './Loading.css';

const Loading = ({ 
  size = 'medium', 
  text = 'Chargement...', 
  showText = true,
  color = '#3498db'
}) => {
  const spinnerStyle = {
    borderTopColor: color
  };

  return (
    <div className={`loading loading-${size}`}>
      <div className="loading-spinner" style={spinnerStyle}></div>
      {showText && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default Loading;