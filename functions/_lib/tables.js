// Description des tables gérées par le back-office.
export const TABLES = {
  inscriptions: {
    table: 'inscriptions',
    statuts: ['pré-inscrit', 'contacté', 'payé', 'confirmé', 'annulé'],
    columns: [
      ['id', 'N°'], ['created_at', 'Date (UTC)'], ['statut', 'Statut'], ['formule', 'Formule'],
      ['prenom', 'Prénom'], ['nom', 'Nom'], ['email', 'E-mail'], ['telephone', 'Téléphone'],
      ['sexe', 'Catégorie'], ['date_naissance', 'Date de naissance'], ['universite', 'Club / entreprise / école'],
      ['ville', 'Ville'], ['taille_tshirt', 'T-shirt'], ['niveau', 'Niveau'], ['nom_equipe', 'Équipe'],
      ['membres_equipe', 'Membres'], ['comment_connu', 'Connu via'], ['message', 'Message'], ['note', 'Note interne'],
    ],
  },
  sponsors: {
    table: 'sponsors',
    statuts: ['nouveau', 'contacté', 'en discussion', 'signé', 'refusé'],
    columns: [
      ['id', 'N°'], ['created_at', 'Date (UTC)'], ['statut', 'Statut'], ['niveau', 'Niveau'],
      ['entreprise', 'Entreprise'], ['secteur', 'Secteur'], ['site_web_entreprise', 'Site web'],
      ['contact_nom', 'Contact'], ['fonction', 'Fonction'], ['email', 'E-mail'], ['telephone', 'Téléphone'],
      ['ville', 'Ville'], ['types_partenariat', 'Types de partenariat'], ['budget', 'Budget'],
      ['message', 'Message'], ['note', 'Note interne'],
    ],
  },
};

export function getTable(type) {
  return Object.prototype.hasOwnProperty.call(TABLES, type) ? TABLES[type] : null;
}
