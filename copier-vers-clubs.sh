#!/bin/sh
# Copie les pages du site global vers les dossiers des trois clubs (à côté de celui-ci).
# Ne touche jamais à leurs contenus : ecran.json, medias/ et acces.json restent en place.
set -e
cd "$(dirname "$0")"
copier() { # clé, nom
  d="../kcm-horloge-$1"
  mkdir -p "$d"
  cp -r index.html gestion.html gestion.js github.js regles.js images polices .nojekyll "$d/"
  cat > "$d/config.js" <<FIN
/* Site du club $2. */
var CONFIG = {
  depot: 'KCMTC/kcm-horloge-$1',
  defaut: '$1',
  clubs: [
    { cle: '$1', nom: '$2', depot: 'KCMTC/kcm-horloge-$1', site: 'https://kcmtc.github.io/kcm-horloge-$1/', dossier: '' }
  ]
};
FIN
  cat > "$d/LISEZMOI.txt" <<FIN
Ecran TV du club $2 : horloge, images et videos.
Depot PUBLIC : ne jamais y ecrire de cle GitHub ni de mot de passe.
Les pages sont copiees depuis kcm-horloge (copier-vers-clubs.sh) : ne pas les modifier ici.
ecran.json et medias/ sont ecrits par la page de gestion.
FIN
}
copier ducos "Ducos"
copier fort-de-france "Fort-de-France"
copier robert "Le Robert"
