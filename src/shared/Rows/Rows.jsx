import "./Rows.css";
import Button from "../Button/Button";

const Rows = ({
   data,
   type = "users", // 'users' ou 'conferences'
   onAction,
   emptyMessage = "Aucune donnée disponible",
}) => {
   if (!data || data.length === 0) {
      return (
         <div className="rows-empty">
            <p>{emptyMessage}</p>
         </div>
      );
   }

   const renderUserRow = (user, index) => (
      <div key={user.id} className="row-item">
         <div className="row-content">
            <div className="row-info">
               <div className="row-main">
                  <span className="row-id">#{user.id}</span>
               </div>
               <div className="row-meta">
                  <span className={`role-badge role-${user.type}`}>
                     {user.type === "admin" ? "Administrateur" : "Utilisateur"}
                  </span>
               </div>
            </div>
            <div className="row-actions">
               {user.type === "user" && onAction && (
                  <Button
                     variant="success"
                     size="small"
                     onClick={() => onAction("promote", user)}
                     className="promote-btn">
                     Promouvoir
                  </Button>
               )}
               {user.type === "admin" && onAction && (
                  <Button
                     variant="success"
                     size="small"
                     onClick={() => onAction("unpromote", user)}
                     className="unpromote-btn">
                     Dépromouvoir
                  </Button>
               )}
            </div>
         </div>
      </div>
   );

   const renderConferenceRow = (conference, index) => (
      <div key={conference.id} className="row-item">
         <div className="row-content">
            <div className="row-info">
               <div className="row-main">
                  <span className="row-title">{conference.title}</span>
                  <span className="row-date">
                     {new Date(conference.date).toLocaleDateString("fr-FR")}
                  </span>
               </div>
               <div className="row-meta">
                  <span className="conference-duration">
                     {conference.duration}
                  </span>
                  <span className="conference-location">
                     {conference.osMap?.city}
                  </span>
               </div>
            </div>
            <div className="row-actions">
               {onAction && (
                  <>
                     <Button
                        variant="secondary"
                        size="small"
                        onClick={() => onAction("edit", conference)}
                        className="edit-btn">
                        Modifier
                     </Button>
                     <Button
                        variant="danger"
                        size="small"
                        onClick={() => onAction("delete", conference)}
                        className="delete-btn">
                        Supprimer
                     </Button>
                  </>
               )}
            </div>
         </div>
      </div>
   );

   return (
      <div className="rows-container">
         <div className="rows-header">
            <span className="rows-count">
               {data.length}{" "}
               {type === "users" ? "utilisateur(s)" : "conférence(s)"}
            </span>
         </div>
         <div className="rows-list">
            {data.map((item, index) =>
               type === "users"
                  ? renderUserRow(item, index)
                  : renderConferenceRow(item, index)
            )}
         </div>
      </div>
   );
};

export default Rows;
