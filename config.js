/* Clubs et emplacement de leurs fichiers.
   Quand un club aura son propre dépôt, il suffira de changer ses trois dernières valeurs :
   depot: 'KCMTC/kcm-horloge-ducos', site: 'https://kcmtc.github.io/kcm-horloge-ducos/', dossier: '' */
var CONFIG = {
  depot: 'KCMTC/kcm-horloge', // dépôt de cette page : la clé chiffrée (acces.json) y est rangée
  clubs: [
    { cle: 'ducos', nom: 'Ducos', depot: 'KCMTC/kcm-horloge', site: 'https://kcmtc.github.io/kcm-horloge/', dossier: 'clubs/ducos/' },
    { cle: 'fort-de-france', nom: 'Fort-de-France', depot: 'KCMTC/kcm-horloge', site: 'https://kcmtc.github.io/kcm-horloge/', dossier: 'clubs/fort-de-france/' },
    { cle: 'robert', nom: 'Le Robert', depot: 'KCMTC/kcm-horloge', site: 'https://kcmtc.github.io/kcm-horloge/', dossier: 'clubs/robert/' }
  ]
};
