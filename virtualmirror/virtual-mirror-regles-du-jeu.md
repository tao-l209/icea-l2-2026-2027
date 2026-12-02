# 📜 Règles du Jeu : VIRTUAL MIRROR (Game Design Document)

---

## 1. Concept & Univers
* **Genre :** Action-RPG / Dungeon Crawler Hybride (2D / 3D).
* **Direction Artistique :** Style *Pixel-Art* dynamique et coloré inspiré de *Soul Knight*.
* **Univers :** Un monde **semi-médiéval, semi-contemporain** mêlant architecture gothique, chevaliers et donjons anciens avec des technologies modernes, des armes à feu avancées, de la magie arcanique et des capacités surhumaines.

---

## 2. Direction Artistique & Interface (UI)
L'interface et l'esthétique s'inspirent directement de **Soul Knight** pour offrir une lisibilité immédiate et un feeling arcade nerveux :
* **Barres de statut (Haut-Gauche) :**
  * ❤️ **Points de Vie (PV) :** Représentés par une jauge rouge segmentée.
  * 🛡️ **Armure / Bouclier :** Jauge grise/bleue qui se régénère automatiquement hors combat.
  * ⚡ **Énergie / Mana :** Jauge bleue consommée par les armes technologiques, la magie et les compétences surhumaines.
* **Mini-carte & Salle (Haut-Droite) :** Aperçu en temps réel des salles explorées, des portails et des coffres.
* **Commandes Tactiles / Action (Bas-Droite) :** Boutons circulaires iconographiques (Attaque principale, Compétence spéciale, Roulade, Saut, Verrouillage de cible).
* **Stick Virtuel (Bas-Gauche) :** Déplacement fluide adapté au mode actif (4 axes ou 360°).

---

## 3. Gameplay & Mécaniques Duales

Le cœur de **Virtual Mirror** repose sur l'alternance entre deux dimensions de jeu complémentaires :

### 🟦 Section 2D : Vue du Dessus (Top-Down)
Exploration rapide et combats nerveux façon *dungeon crawler* classique.
* **Déplacements :** Directionnels sur un plan en vue aérienne.
* **Attaques :** Frappes et tirs dans **4 directions distinctes** (Haut, Bas, Gauche, Droite).
* **Mobilité & Défense :**
  * **Saut :** Permet d'esquiver les ondes de choc au sol et de franchir des obstacles bas.
  * **Parade :** Bloque ou dévie les projectiles et coups au corps-à-corps avec un bon timing.
  * **Roulade (4 directions) :** Esquive rapide avec frames d'invulnérabilité (Haut, Bas, Gauche, Droite).
* **Combos :** Enchaînement fluide entre sauts, roulades, parades et attaques directionnelles pour briser la garde des ennemis.

### 🟥 Section 3D : Vue à la 3e Personne (Third-Person)
Complexification tactique et immersion totale lors des phases clés ou donjons profonds.
* **Liberté de mouvement (360°) :** Déplacements et attaques orientables dans toutes les directions sur 360 degrés.
* **Conservation de l'arsenal :** Toutes les capacités de la section 2D (saut, parade, roulade, magie, capacités surhumaines) sont conservées et transposées dans l'espace tridimensionnel.
* **Gestion de la Caméra :**
  * **Caméra libre :** Placée derrière le personnage, contrôlable librement par le joueur pour observer l'environnement.
  * **Verrouillage de cible (Lock-On) :** Maintenir le bouton dédié permet de focaliser la caméra sur un ennemi précis. Le joueur reste automatiquement orienté vers sa cible, facilitant les esquives latérales, les parades et les contre-attaques en duel.

---

## 4. Tableau Comparatif des Modes

| Mécanique | Section 2D (Vue du dessus) | Section 3D (3e Personne) |
| :--- | :--- | :--- |
| **Angle de vue** | Vue aérienne fixe (*Top-Down*) | Caméra libre derrière le personnage |
| **Axes d'attaque** | 4 directions cardinales | 360° (omnidirectionnel) |
| **Roulade / Esquive** | 4 directions | 360° (ou latérale/arrière si verrouillé) |
| **Saut & Parade** | Actifs (esquive d'ondes et blocage) | Actifs (adaptés à la profondeur 3D) |
| **Gestion de cible** | Visée directionnelle rapide | Bouton de verrouillage (*Lock-On*) maintenu |

---

## 5. Système de Combat & Combinaisons
1. **Transition Dimensionnelle :** Le passage de la 2D à la 3D modifie la lecture spatiale des affrontements tout en gardant les mêmes réflexes musculaires.
2. **Synergie Magie & Technologie :** Le joueur combine des armes contemporaines (fusils à énergie, lames vibrantes) avec des pouvoirs surhumains (ruées arcaniques, boucliers cinétiques).
3. **Maîtrise du Timing :** La parade parfaite suivie d'une roulade directionnelle permet d'ouvrir une fenêtre de contre-attaque critique.
