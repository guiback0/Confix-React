import { useState, useEffect } from "react";
import Button from "../../shared/Button/Button";
import "./ConferenceForm.css";

const ConferenceForm = ({
   conference = null,
   onSubmit,
   onCancel,
   mode = "create", // "create" ou "edit"
   loading = false,
}) => {
   const [formData, setFormData] = useState({
      title: "",
      date: "",
      description: "",
      img: "",
      content: "",
      duration: "",
      osMap: {
         addressl1: "",
         addressl2: "",
         postalCode: "",
         city: "",
         coordinates: [48.8566, 2.3522], // Default to Paris coordinates instead of [0,0]
      },
      speakers: [{ firstname: "", lastname: "" }],
      stakeholders: [{ firstname: "", lastname: "", job: "", img: "" }],
      design: {
         mainColor: "#3498db",
         secondColor: "#2980b9",
      },
   });

   const [errors, setErrors] = useState({});

   useEffect(() => {
      if (conference && mode === "edit") {
         setFormData({
            ...conference,
            speakers:
               conference.speakers?.length > 0
                  ? conference.speakers
                  : [{ firstname: "", lastname: "" }],
            stakeholders:
               conference.stakeholders?.length > 0
                  ? conference.stakeholders
                  : [{ firstname: "", lastname: "", job: "", img: "" }],
         });
      }
   }, [conference, mode]);

   const validateForm = () => {
      const newErrors = {};

      if (!formData.title.trim()) newErrors.title = "Le titre est obligatoire";

      if (!formData.date) {
         newErrors.date = "La date est obligatoire";
      } else {
         const selectedDate = new Date(formData.date);
         const today = new Date();
         today.setHours(0, 0, 0, 0);
         if (selectedDate < today) {
            newErrors.date = "La date ne peut pas être dans le passé";
         }
      }

      if (!formData.description.trim())
         newErrors.description = "La description est obligatoire";
      if (!formData.img.trim()) newErrors.img = "L'image est obligatoire";
      if (!formData.content.trim())
         newErrors.content = "Le contenu est obligatoire";
      if (!formData.design.mainColor)
         newErrors.mainColor = "La couleur principale est obligatoire";
      if (!formData.design.secondColor)
         newErrors.secondColor = "La couleur secondaire est obligatoire";

      // Validation des speakers
      formData.speakers.forEach((speaker, index) => {
         if (!speaker.firstname.trim()) {
            newErrors[`speaker_firstname_${index}`] =
               "Le prénom est obligatoire";
         }
         if (!speaker.lastname.trim()) {
            newErrors[`speaker_lastname_${index}`] = "Le nom est obligatoire";
         }
      });

      // Validation des stakeholders
      formData.stakeholders.forEach((stakeholder, index) => {
         if (!stakeholder.firstname.trim()) {
            newErrors[`stakeholder_firstname_${index}`] =
               "Le prénom est obligatoire";
         }
         if (!stakeholder.lastname.trim()) {
            newErrors[`stakeholder_lastname_${index}`] =
               "Le nom est obligatoire";
         }
      });

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
   };

   const handleSubmit = (e) => {
      e.preventDefault();
      if (validateForm()) {
         const dataToSubmit =
            mode === "edit"
               ? { ...formData, id: conference.id }
               : { ...formData };

         // Remove id for creation mode
         if (mode === "create" && dataToSubmit.id) {
            delete dataToSubmit.id;
         }

         // Clean up empty fields and ensure proper data types
         const cleanedData = {
            ...dataToSubmit,
            osMap: {
               addressl1: dataToSubmit.osMap.addressl1 || "",
               addressl2: dataToSubmit.osMap.addressl2 || "",
               postalCode: dataToSubmit.osMap.postalCode || "",
               city: dataToSubmit.osMap.city || "",
               coordinates:
                  dataToSubmit.osMap.coordinates.length === 2
                     ? dataToSubmit.osMap.coordinates.map((coord) =>
                          typeof coord === "string"
                             ? parseFloat(coord) || 0
                             : coord
                       )
                     : [48.8566, 2.3522], // Default to Paris coordinates
            },
            speakers: dataToSubmit.speakers.filter(
               (speaker) => speaker.firstname.trim() && speaker.lastname.trim()
            ),
            stakeholders: dataToSubmit.stakeholders
               .map((stakeholder) => ({
                  firstname: stakeholder.firstname,
                  lastname: stakeholder.lastname,
                  job: stakeholder.job || "",
                  img: stakeholder.img || "",
               }))
               .filter(
                  (stakeholder) =>
                     stakeholder.firstname.trim() && stakeholder.lastname.trim()
               ),
         };

         console.log(
            "Données nettoyées avant envoi:",
            JSON.stringify(cleanedData, null, 2)
         );
         onSubmit(cleanedData);
      }
   };

   const handleInputChange = (field, value) => {
      if (field.includes(".")) {
         const [parent, child] = field.split(".");
         setFormData((prev) => ({
            ...prev,
            [parent]: {
               ...prev[parent],
               [child]: value,
            },
         }));
      } else {
         setFormData((prev) => ({
            ...prev,
            [field]: value,
         }));
      }

      if (errors[field]) {
         setErrors((prev) => ({ ...prev, [field]: null }));
      }
   };

   const addSpeaker = () => {
      setFormData((prev) => ({
         ...prev,
         speakers: [...prev.speakers, { firstname: "", lastname: "" }],
      }));
   };

   const removeSpeaker = (index) => {
      if (formData.speakers.length > 1) {
         setFormData((prev) => ({
            ...prev,
            speakers: prev.speakers.filter((_, i) => i !== index),
         }));
      }
   };

   const updateSpeaker = (index, field, value) => {
      setFormData((prev) => ({
         ...prev,
         speakers: prev.speakers.map((speaker, i) =>
            i === index ? { ...speaker, [field]: value } : speaker
         ),
      }));
   };

   const addStakeholder = () => {
      setFormData((prev) => ({
         ...prev,
         stakeholders: [
            ...prev.stakeholders,
            { firstname: "", lastname: "", job: "", img: "" },
         ],
      }));
   };

   const removeStakeholder = (index) => {
      if (formData.stakeholders.length > 1) {
         setFormData((prev) => ({
            ...prev,
            stakeholders: prev.stakeholders.filter((_, i) => i !== index),
         }));
      }
   };

   const updateStakeholder = (index, field, value) => {
      setFormData((prev) => ({
         ...prev,
         stakeholders: prev.stakeholders.map((stakeholder, i) =>
            i === index ? { ...stakeholder, [field]: value } : stakeholder
         ),
      }));
   };

   return (
      <div className="conference-form-container">
         <h2>
            {mode === "create"
               ? "Nouvelle conférence"
               : "Modifier la conférence"}
         </h2>

         <form onSubmit={handleSubmit} className="conference-form">
            {/* Informations de base */}
            <section className="form-section">
               <h3>Informations générales</h3>

               <div className="form-group">
                  <label htmlFor="title">Titre *</label>
                  <input
                     id="title"
                     type="text"
                     value={formData.title}
                     onChange={(e) =>
                        handleInputChange("title", e.target.value)
                     }
                     className={errors.title ? "error" : ""}
                  />
                  {errors.title && (
                     <span className="error-message">{errors.title}</span>
                  )}
               </div>

               <div className="form-group">
                  <label htmlFor="date">Date *</label>
                  <input
                     id="date"
                     type="date"
                     value={formData.date}
                     onChange={(e) => handleInputChange("date", e.target.value)}
                     className={errors.date ? "error" : ""}
                  />
                  {errors.date && (
                     <span className="error-message">{errors.date}</span>
                  )}
               </div>

               <div className="form-group">
                  <label htmlFor="duration">Durée</label>
                  <input
                     id="duration"
                     type="text"
                     placeholder="ex: 2h30"
                     value={formData.duration}
                     onChange={(e) =>
                        handleInputChange("duration", e.target.value)
                     }
                  />
               </div>

               <div className="form-group">
                  <label htmlFor="description">Description *</label>
                  <textarea
                     id="description"
                     rows="3"
                     value={formData.description}
                     onChange={(e) =>
                        handleInputChange("description", e.target.value)
                     }
                     className={errors.description ? "error" : ""}
                  />
                  {errors.description && (
                     <span className="error-message">{errors.description}</span>
                  )}
               </div>

               <div className="form-group">
                  <label htmlFor="content">Contenu détaillé *</label>
                  <textarea
                     id="content"
                     rows="5"
                     value={formData.content}
                     onChange={(e) =>
                        handleInputChange("content", e.target.value)
                     }
                     className={errors.content ? "error" : ""}
                  />
                  {errors.content && (
                     <span className="error-message">{errors.content}</span>
                  )}
               </div>

               <div className="form-group">
                  <label htmlFor="img">URL de l'image *</label>
                  <input
                     id="img"
                     type="url"
                     placeholder="https://..."
                     value={formData.img}
                     onChange={(e) => handleInputChange("img", e.target.value)}
                     className={errors.img ? "error" : ""}
                  />
                  {errors.img && (
                     <span className="error-message">{errors.img}</span>
                  )}
               </div>
            </section>

            {/* Localisation */}
            <section className="form-section">
               <h3>Localisation</h3>

               <div className="form-row">
                  <div className="form-group">
                     <label htmlFor="addressl1">Adresse ligne 1</label>
                     <input
                        id="addressl1"
                        type="text"
                        value={formData.osMap.addressl1}
                        onChange={(e) =>
                           handleInputChange("osMap.addressl1", e.target.value)
                        }
                     />
                  </div>
                  <div className="form-group">
                     <label htmlFor="addressl2">Adresse ligne 2</label>
                     <input
                        id="addressl2"
                        type="text"
                        value={formData.osMap.addressl2}
                        onChange={(e) =>
                           handleInputChange("osMap.addressl2", e.target.value)
                        }
                     />
                  </div>
               </div>

               <div className="form-row">
                  <div className="form-group">
                     <label htmlFor="postalCode">Code postal</label>
                     <input
                        id="postalCode"
                        type="text"
                        value={formData.osMap.postalCode}
                        onChange={(e) =>
                           handleInputChange("osMap.postalCode", e.target.value)
                        }
                     />
                  </div>
                  <div className="form-group">
                     <label htmlFor="city">Ville</label>
                     <input
                        id="city"
                        type="text"
                        value={formData.osMap.city}
                        onChange={(e) =>
                           handleInputChange("osMap.city", e.target.value)
                        }
                     />
                  </div>
               </div>
            </section>

            {/* Speakers */}
            <section className="form-section">
               <div className="section-header">
                  <h3>Intervenants</h3>
                  <Button
                     type="button"
                     variant="success"
                     size="small"
                     onClick={addSpeaker}>
                     Ajouter
                  </Button>
               </div>

               {formData.speakers.map((speaker, index) => (
                  <div key={index} className="dynamic-item">
                     <div className="form-row">
                        <div className="form-group">
                           <label>Prénom *</label>
                           <input
                              type="text"
                              value={speaker.firstname}
                              onChange={(e) =>
                                 updateSpeaker(
                                    index,
                                    "firstname",
                                    e.target.value
                                 )
                              }
                              className={
                                 errors[`speaker_firstname_${index}`]
                                    ? "error"
                                    : ""
                              }
                           />
                           {errors[`speaker_firstname_${index}`] && (
                              <span className="error-message">
                                 {errors[`speaker_firstname_${index}`]}
                              </span>
                           )}
                        </div>
                        <div className="form-group">
                           <label>Nom *</label>
                           <input
                              type="text"
                              value={speaker.lastname}
                              onChange={(e) =>
                                 updateSpeaker(
                                    index,
                                    "lastname",
                                    e.target.value
                                 )
                              }
                              className={
                                 errors[`speaker_lastname_${index}`]
                                    ? "error"
                                    : ""
                              }
                           />
                           {errors[`speaker_lastname_${index}`] && (
                              <span className="error-message">
                                 {errors[`speaker_lastname_${index}`]}
                              </span>
                           )}
                        </div>
                        <div className="form-group">
                           <Button
                              type="button"
                              variant="danger"
                              size="small"
                              onClick={() => removeSpeaker(index)}
                              disabled={formData.speakers.length === 1}>
                              Supprimer
                           </Button>
                        </div>
                     </div>
                  </div>
               ))}
            </section>

            {/* Stakeholders */}
            <section className="form-section">
               <div className="section-header">
                  <h3>Parties prenantes</h3>
                  <Button
                     type="button"
                     variant="success"
                     size="small"
                     onClick={addStakeholder}>
                     Ajouter
                  </Button>
               </div>

               {formData.stakeholders.map((stakeholder, index) => (
                  <div key={index} className="dynamic-item">
                     <div className="form-row">
                        <div className="form-group">
                           <label>Prénom *</label>
                           <input
                              type="text"
                              value={stakeholder.firstname}
                              onChange={(e) =>
                                 updateStakeholder(
                                    index,
                                    "firstname",
                                    e.target.value
                                 )
                              }
                              className={
                                 errors[`stakeholder_firstname_${index}`]
                                    ? "error"
                                    : ""
                              }
                           />
                           {errors[`stakeholder_firstname_${index}`] && (
                              <span className="error-message">
                                 {errors[`stakeholder_firstname_${index}`]}
                              </span>
                           )}
                        </div>
                        <div className="form-group">
                           <label>Nom *</label>
                           <input
                              type="text"
                              value={stakeholder.lastname}
                              onChange={(e) =>
                                 updateStakeholder(
                                    index,
                                    "lastname",
                                    e.target.value
                                 )
                              }
                              className={
                                 errors[`stakeholder_lastname_${index}`]
                                    ? "error"
                                    : ""
                              }
                           />
                           {errors[`stakeholder_lastname_${index}`] && (
                              <span className="error-message">
                                 {errors[`stakeholder_lastname_${index}`]}
                              </span>
                           )}
                        </div>
                     </div>
                     <div className="form-row">
                        <div className="form-group">
                           <label>Poste</label>
                           <input
                              type="text"
                              value={stakeholder.job}
                              onChange={(e) =>
                                 updateStakeholder(index, "job", e.target.value)
                              }
                           />
                        </div>
                        <div className="form-group">
                           <label>URL Image</label>
                           <input
                              type="url"
                              value={stakeholder.img}
                              onChange={(e) =>
                                 updateStakeholder(index, "img", e.target.value)
                              }
                           />
                        </div>
                        <div className="form-group">
                           <Button
                              type="button"
                              variant="danger"
                              size="small"
                              onClick={() => removeStakeholder(index)}
                              disabled={formData.stakeholders.length === 1}>
                              Supprimer
                           </Button>
                        </div>
                     </div>
                  </div>
               ))}
            </section>

            {/* Design */}
            <section className="form-section">
               <h3>Design</h3>

               <div className="form-row">
                  <div className="form-group">
                     <label htmlFor="mainColor">Couleur principale *</label>
                     <div className="color-input-group">
                        <input
                           id="mainColor"
                           type="color"
                           value={formData.design.mainColor}
                           onChange={(e) =>
                              handleInputChange(
                                 "design.mainColor",
                                 e.target.value
                              )
                           }
                        />
                        <input
                           type="text"
                           value={formData.design.mainColor}
                           onChange={(e) =>
                              handleInputChange(
                                 "design.mainColor",
                                 e.target.value
                              )
                           }
                           className={errors.mainColor ? "error" : ""}
                        />
                     </div>
                     {errors.mainColor && (
                        <span className="error-message">
                           {errors.mainColor}
                        </span>
                     )}
                  </div>
                  <div className="form-group">
                     <label htmlFor="secondColor">Couleur secondaire *</label>
                     <div className="color-input-group">
                        <input
                           id="secondColor"
                           type="color"
                           value={formData.design.secondColor}
                           onChange={(e) =>
                              handleInputChange(
                                 "design.secondColor",
                                 e.target.value
                              )
                           }
                        />
                        <input
                           type="text"
                           value={formData.design.secondColor}
                           onChange={(e) =>
                              handleInputChange(
                                 "design.secondColor",
                                 e.target.value
                              )
                           }
                           className={errors.secondColor ? "error" : ""}
                        />
                     </div>
                     {errors.secondColor && (
                        <span className="error-message">
                           {errors.secondColor}
                        </span>
                     )}
                  </div>
               </div>
            </section>

            {/* Actions */}
            <div className="form-actions">
               <Button
                  type="button"
                  variant="secondary"
                  onClick={onCancel}
                  disabled={loading}>
                  Annuler
               </Button>
               <Button type="submit" variant="primary" disabled={loading}>
                  {loading
                     ? "En cours..."
                     : mode === "create"
                     ? "Créer la conférence"
                     : "Enregistrer les modifications"}
               </Button>
            </div>
         </form>
      </div>
   );
};

export default ConferenceForm;
