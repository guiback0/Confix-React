import { useState, useMemo } from "react";
import { mockUsers } from "../../data/mockData";
import SearchBar from "../../shared/SearchBar/SearchBar";
import Rows from "../../shared/Rows/Rows";
import Modal from "../../shared/Modal/Modal";
import "./AdminUsersPage.css";

const AdminUsersPage = () => {
   const [users, setUsers] = useState(mockUsers);
   const [searchTerm, setSearchTerm] = useState("");
   const [modalConfig, setModalConfig] = useState({
      isOpen: false,
      title: "",
      message: "",
      type: "confirm",
      onConfirm: null,
      confirmText: "Confirmer",
      cancelText: "Annuler"
   });

   // Filtrer les utilisateurs selon le terme de recherche
   const filteredUsers = useMemo(() => {
      if (!searchTerm) return users;

      return users.filter(
         (user) =>
            user.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
   }, [users, searchTerm]);

   const handlePromoteUser = (user) => {
      setModalConfig({
         isOpen: true,
         title: "Promouvoir l'utilisateur",
         message: `Êtes-vous sûr de vouloir promouvoir l'utilisateur "${user.id}" au rang d'administrateur ?`,
         type: "promote",
         confirmText: "Promouvoir",
         cancelText: "Annuler",
         onConfirm: () => {
            setUsers((prevUsers) =>
               prevUsers.map((u) =>
                  u.id === user.id ? { ...u, type: "admin" } : u
               )
            );
            setModalConfig({
               isOpen: true,
               title: "Succès",
               message: `L'utilisateur "${user.id}" a été promu administrateur avec succès !`,
               type: "success",
               confirmText: "OK",
               cancelText: "",
               onConfirm: () => {}
            });
         }
      });
   };

   const handleUnpromoteUser = (user) => {
      setModalConfig({
         isOpen: true,
         title: "Dépromouvoir l'utilisateur",
         message: `Êtes-vous sûr de vouloir dépromouvoir l'utilisateur "${user.id}" au rang d'utilisateur ?`,
         type: "unpromote",
         confirmText: "Dépromouvoir",
         cancelText: "Annuler",
         onConfirm: () => {
            setUsers((prevUsers) =>
               prevUsers.map((u) =>
                  u.id === user.id ? { ...u, type: "user" } : u
               )
            );
            setModalConfig({
               isOpen: true,
               title: "Succès",
               message: `L'utilisateur "${user.id}" a été dépromu au rang d'utilisateur avec succès !`,
               type: "success",
               confirmText: "OK",
               cancelText: "",
               onConfirm: () => {}
            });
         }
      });
   };

   const handleUserAction = (action, user) => {
      switch (action) {
         case "promote":
            handlePromoteUser(user);
            break;
         case "unpromote":
            handleUnpromoteUser(user);
            break;
         default:
            console.log(`Action ${action} non implémentée`);
          
      }
   };

   return (
      <div className="admin-users-page">
         <div className="admin-users-header">
            <h1>Administration - Gestion des Utilisateurs</h1>
            <p className="subtitle">
               Gérez les utilisateurs et leurs permissions
            </p>
         </div>{" "}
         <div className="admin-users-controls">
            <SearchBar
               searchTerm={searchTerm}
               onSearchChange={setSearchTerm}
               placeholder="Rechercher un utilisateur par ID ou rôle..."
            />
         </div>
         <div className="admin-users-content">
            <Rows
               data={filteredUsers}
               type="users"
               onAction={handleUserAction}
               emptyMessage="Aucun utilisateur trouvé"
            />
         </div>

         <Modal
            isOpen={modalConfig.isOpen}
            onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
            onConfirm={modalConfig.onConfirm}
            title={modalConfig.title}
            message={modalConfig.message}
            type={modalConfig.type}
            confirmText={modalConfig.confirmText}
            cancelText={modalConfig.cancelText}
         />
      </div>
   );
};

export default AdminUsersPage;
