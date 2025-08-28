import Button from "../Button/Button";
import "./Modal.css";

const Modal = ({
   isOpen,
   onClose,
   onConfirm,
   title,
   message,
   confirmText = "Confirmer",
   cancelText = "Annuler",
   type = "confirm"
}) => {
   if (!isOpen) return null;

   const handleOverlayClick = (e) => {
      if (e.target === e.currentTarget) {
         onClose();
      }
   };

   const handleConfirm = () => {
      onConfirm();
      onClose();
   };

   const getConfirmVariant = () => {
      switch (type) {
         case "promote":
         case "success":
            return "success";
         case "unpromote":
            return "secondary";
         case "delete":
            return "danger";
         default:
            return "primary";
      }
   };

   return (
      <div className="modal-overlay" onClick={handleOverlayClick}>
         <div className="modal-content">
            <div className="modal-header">
               <h3 className="modal-title">{title}</h3>
               <button className="modal-close" onClick={onClose}>
                  ×
               </button>
            </div>
            
            <div className="modal-body">
               <p className="modal-message">{message}</p>
            </div>
            
            <div className="modal-footer">
               {cancelText && (
                  <Button 
                     variant="outline"
                     onClick={onClose}
                     className="modal-cancel-btn"
                  >
                     {cancelText}
                  </Button>
               )}
               <Button 
                  variant={getConfirmVariant()}
                  onClick={handleConfirm}
                  className="modal-confirm-btn"
               >
                  {confirmText}
               </Button>
            </div>
         </div>
      </div>
   );
};

export default Modal;