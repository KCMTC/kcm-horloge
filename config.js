/* Site global : pilote les trois clubs. Chaque club range ses fichiers dans son propre dépôt. */
var CONFIG = {
  depot: 'KCMTC/kcm-horloge', // dépôt de cette page : la clé chiffrée (acces.json) y est rangée
  defaut: '',                 // club affiché par index.html sans ?club= (vide : horloge seule)
  clubs: [
    { cle: 'ducos', nom: 'Ducos', depot: 'KCMTC/kcm-horloge-ducos', site: 'https://kcmtc.github.io/kcm-horloge-ducos/', dossier: '' },
    { cle: 'fort-de-france', nom: 'Fort-de-France', depot: 'KCMTC/kcm-horloge-fort-de-france', site: 'https://kcmtc.github.io/kcm-horloge-fort-de-france/', dossier: '' },
    { cle: 'robert', nom: 'Le Robert', depot: 'KCMTC/kcm-horloge-robert', site: 'https://kcmtc.github.io/kcm-horloge-robert/', dossier: '' }
  ]
};
