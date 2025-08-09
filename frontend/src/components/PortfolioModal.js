import React, { useEffect } from 'react';

const PortfolioModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="modal fade in" 
      style={{ display: 'block' }}
      role="dialog"
      onClick={handleBackdropClick}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <a className="close" onClick={onClose}>
              <span className="glyphicon glyphicon-remove"></span>
            </a>
            <img className="img-res" src={project.image} alt={project.title} />
          </div>
          <div className="modal-body">
            <h4 className="modal-title">{project.title}</h4>
            <p>{project.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioModal;
