import Button from "../Button/Button";
import "./Pagination.css";

const Pagination = ({
   currentPage,
   totalPages,
   onPageChange,
   itemsPerPage = 10,
   totalItems = 0
}) => {
   if (totalPages <= 1) return null;

   const getPageNumbers = () => {
      const pages = [];
      const maxVisiblePages = 5;
      
      if (totalPages <= maxVisiblePages) {
         for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
         }
      } else {
         if (currentPage <= 3) {
            for (let i = 1; i <= Math.min(4, totalPages); i++) {
               pages.push(i);
            }
            if (totalPages > 4) {
               pages.push('...');
               pages.push(totalPages);
            }
         } else if (currentPage >= totalPages - 2) {
            pages.push(1);
            if (totalPages > 4) {
               pages.push('...');
            }
            for (let i = Math.max(totalPages - 3, 2); i <= totalPages; i++) {
               pages.push(i);
            }
         } else {
            pages.push(1);
            pages.push('...');
            for (let i = currentPage - 1; i <= currentPage + 1; i++) {
               pages.push(i);
            }
            pages.push('...');
            pages.push(totalPages);
         }
      }
      
      return pages;
   };

   const startItem = (currentPage - 1) * itemsPerPage + 1;
   const endItem = Math.min(currentPage * itemsPerPage, totalItems);

   return (
      <div className="pagination-container">
         <div className="pagination-info">
            <span>
               Affichage {startItem}-{endItem} de {totalItems} éléments
            </span>
         </div>
         
         <div className="pagination-controls">
            <Button
               variant="outline"
               size="small"
               onClick={() => onPageChange(currentPage - 1)}
               disabled={currentPage === 1}
               className="pagination-button"
            >
               Précédent
            </Button>
            
            <div className="pagination-pages">
               {getPageNumbers().map((page, index) => (
                  <span key={index}>
                     {page === '...' ? (
                        <span className="pagination-ellipsis">...</span>
                     ) : (
                        <Button
                           variant={page === currentPage ? "primary" : "outline"}
                           size="small"
                           onClick={() => onPageChange(page)}
                           className="pagination-page"
                        >
                           {page}
                        </Button>
                     )}
                  </span>
               ))}
            </div>
            
            <Button
               variant="outline"
               size="small"
               onClick={() => onPageChange(currentPage + 1)}
               disabled={currentPage === totalPages}
               className="pagination-button"
            >
               Suivant
            </Button>
         </div>
      </div>
   );
};

export default Pagination;