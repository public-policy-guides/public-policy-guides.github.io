"""Dépose à la racine du portail les fichiers d'habillage du socle (`_socle_*`, ignorés par git).

Thème (couleur principale des guides), mise en page de droite à gauche pour l'arabe, style des pages d'accueil.
Lancé avant chaque rendu (CI et local) : le portail suit le socle verrouillé dans uv.lock, sans copie.
"""

from pathlib import Path

from ppg_core.depots import contenu
from ppg_core.ressources import chemin_navigation

COULEUR = "#1b6b4f"   # couleur_principale des manifestes des guides (structure-*.yml)
RACINE = Path(__file__).resolve().parent.parent

fichiers = {
    "_socle_theme.scss": contenu("_socle_theme.scss", couleur=COULEUR),
    "_socle_rtl.scss": contenu("_socle_rtl.scss"),
    "_socle_accueil.html": chemin_navigation("accueil.html").read_text(encoding="utf-8"),
}
for nom, texte in fichiers.items():
    (RACINE / nom).write_text(texte, encoding="utf-8")
print("déposés :", ", ".join(fichiers))
