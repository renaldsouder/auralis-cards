# Changelog

## 0.30.1

- **Lumières, Pièce** : une intensité réglée à 0 % est attendue comme une extinction. La carte n'affiche plus « n'a pas confirmé la commande » quand la lampe s'est bien éteinte.
- **Dépôt** : les images de la page de démonstration passent de la racine à `demo-public/`, et `salon.png`, inutilisée, est supprimée. Le bundle distribué ne change pas.

## 0.30.0

- **Météo** : la carte suit enfin le thème clair. En `halo` et `aurora`, la façade prend un ciel pâle dans la teinte du temps (bleu ciel au soleil, gris-bleu sous la pluie, lavande la nuit), avec un texte sombre et des couleurs de température assombries pour rester lisibles. Elle reste sombre en `carbon` et `mono`, ou avec une photo de fond.

## 0.29.2

- **PC, UNRAID, Proxmox** : les blocs s'empilent depuis le haut avec un écart régulier de 14 px. Plus de hauteur minimale de 530 px ni de bloc du bas repoussé au pied de la carte, qui laissaient un grand vide dans une colonne étroite. Le bloc d'informations (utilisateur, array) occupe toute la largeur.
- **PC** : le titre du bloc Performance n'est plus répété avec le nom de la carte (« Fonctionne normalement », « Hors ligne », « État indisponible »).
- **UNRAID** : l'état de l'array s'affiche en français (« Démarré », « Arrêté ») au lieu de « started ».

## 0.29.1

- **Toutes les cartes** : une carte placée dans une autre (onglets de la page Pièces, par exemple) garde son état « en attente » jusqu'à la confirmation de l'appareil, avec « Allumage… » / « Extinction… » dans la fenêtre d'une pièce. Les deux cartes ne suivent plus la même commande chacune de leur côté.

## 0.29.0

- **Toutes les cartes** : retour immédiat après un appui. L'état demandé s'affiche aussitôt (interrupteur basculé, lampe allumée, curseur à sa nouvelle valeur, volet à sa position, volume, mode du thermostat, verrou…) et l'élément pulse doucement jusqu'à ce que l'appareil confirme. Plus d'attente sans réaction pendant qu'une lampe Zigbee ou un volet répond.
- **Toutes les cartes** : un second appui sur le même marche/arrêt est ignoré tant que l'appareil n'a pas répondu, pour éviter d'allumer puis d'éteindre par erreur. Les réglages (intensité, position, volume) restent modifiables aussitôt.
- **Toutes les cartes** : sans confirmation de l'appareil dans les 10 secondes, l'état réel revient et un message nomme l'appareil (« « Plafond » n'a pas confirmé la commande. »). Une commande refusée par Home Assistant revient tout de suite à l'état réel.
- **Pièce** : dans la fenêtre de la photo, les lignes indiquent « Allumage… », « Extinction… », « Verrouillage… » pendant l'attente.
- **Lumières** : les boutons allumer et éteindre (groupe et lampe) signalent l'attente de la même façon.
- **Prises et interrupteurs** : la carte utilise désormais ce suivi commun (10 s au lieu de 5 s).

## 0.28.1

- **Pièce** : le groupe Éclairage de la fenêtre de la photo commence par une ligne « Toutes les lumières » : marche/arrêt, intensité et couleur de toutes les lumières en une seule commande. Comme dans la carte Lumières, l'intensité et la couleur ne changent que les lampes allumées (toutes si aucune ne l'est), pour ne pas rallumer toute la pièce.
- **Pièce** : les capteurs de la pièce s'appellent « Température » et « Humidité » dans la fenêtre de la photo et sur les courbes, au lieu du nom technique de l'appareil. Un nom donné dans `entity_labels` reste prioritaire.

## 0.28.0

- **Pièce** : la fenêtre de la photo est rangée par groupes, **Éclairage**, **Volets**, **Multimédia**, **Température et humidité** et **Autres**, avec les réglages directement dans chaque ligne, comme dans la fenêtre de la carte Lumières : intensité, couleur et marche/arrêt ; position et ouvrir/stop/fermer ; marche/arrêt, lecture et volume ; consigne −/+ et mode du thermostat ; interrupteur, bouton, liste, curseur ou aperçu de caméra. « Tout allumer / Tout éteindre » en tête de l'éclairage, commande groupée des volets, bouton « Historique » pour les courbes de température. Un appui long sur une ligne ouvre toujours la fiche Home Assistant.
- **Pièce** : nouvelle option `extra_entities` pour ajouter d'autres appareils à la fenêtre ; chacun rejoint le groupe de son type. Avec `area`, les autres appareils de la zone (prises, ventilateurs, détecteurs…) y sont repris automatiquement.

## 0.27.0

- **Volets** : nouvelle option `compact: true`, des tuiles carrées plus petites (nom, état et les trois commandes sur la photo) pour une colonne étroite comme l'accueil d'une tablette. Deux groupes restent côte à côte même sur un téléphone.
- **Consommation par appareil** : un appareil choisi (ou la maison) affiche sous son graphe « 7 jours comparés » : une paire de barres par jour, semaine en cours et semaine précédente, les deux totaux et l'écart en %. Survol ou toucher d'un jour pour lire ses valeurs. Il faut un compteur d'énergie (`energy_entity`, ou `total_energy_entity` pour la maison).

## 0.26.1

- **Volets** : deux groupes restent côte à côte dans une colonne de tableau de bord sur tablette (environ 350 px de contenu) ; la carte ne passe sur une colonne qu'en dessous de 330 px, comme sur un téléphone.
- **Pièce** : un appui sur la photo ouvre la vue d'ensemble de la pièce, comme sur les autres cartes ; la petite icône de réglages le signale, dans le premier coin laissé libre par le thermostat et le bouton Ambiance. Les commandes posées sur la photo gardent leur propre action.
- **Pièce** : la vue d'ensemble liste toutes les entités de la carte (lumières, volets, thermostat, température, humidité, lecteur, commandes latérales), chacune ouvrant sa fiche Home Assistant.

## 0.26.0

- **Consommation par appareil** : nouvelle carte `custom:auralis-consumption-card`. Un graphe global avec une courbe par appareil, comme celui des températures : puissance (W) ou énergie cumulée sur la période (kWh), sur 24 h, 3 jours ou 7 jours. À droite, la liste des appareils (puissance actuelle, énergie de la période) ; un appui isole une courbe. La maison (`total_power_entity`, `total_energy_entity`) sert de référence en tête de liste. Résumé : puissance de la maison, part des appareils suivis, plus gros poste. Voir [docs/CONSUMPTION_CARD.md](docs/CONSUMPTION_CARD.md).

## 0.25.1

- **Énergie** : nouvelle option `navigation_path`. Un appui sur l'en-tête de la carte ouvre la vue indiquée (une page Énergie détaillée, par exemple) ; un chevron le signale.
- **Lumières** : le chevron d'accès aux réglages disparaît, la photo suffit. Les boutons allumer et éteindre prennent sa place, à droite du nom du groupe : une rangée de moins, la carte est plus basse.
- **Toutes les cartes** : la petite icône de réglages de la carte Lumières marque désormais chaque image qui ouvre une fenêtre : groupes de volets (à la place du chevron), groupes d'interrupteurs et de prises, vignettes de caméras et pochette du lecteur multimédia.

## 0.25.0

- **Températures** : nouvelle disposition `layout: chart`, un graphe global avec une courbe par pièce et, à droite, la liste des pièces sur deux colonnes (valeurs actuelles, légende, bordure à la couleur du palier de température). Deux boutons passent de la température à l'humidité, trois autres changent la période (24 h, 3 jours, 7 jours) ; la moyenne intérieure (hors capteurs `outdoor`) est tracée en trait épais et placée en tête de la liste ; un appui sur une pièce n'affiche que sa courbe, un nouvel appui revient à toutes. Survol ou toucher pour lire l'heure et la valeur de chaque courbe, aussi au clavier. L'extérieur n'est tracé que seul, pour ne pas écraser les courbes intérieures. Couleurs validées pour le daltonisme, en version claire et sombre ; `color` par pièce pour en imposer une. Options `layout` et `chart_metric` dans l'éditeur visuel. Voir [docs/CLIMATE_CARD.md](docs/CLIMATE_CARD.md#graphe-global).
- **Températures** : le résumé affiche aussi l'humidité moyenne des pièces intérieures.

## 0.24.2

- **Lumières** : chaque groupe ne garde sur la carte que l'essentiel (allumer, éteindre, intensité). Un appui sur la photo ouvre la fenêtre du groupe avec la couleur, les couleurs prédéfinies, les ambiances et chaque lampe, comme pour les autres cartes. Une petite icône sur la photo l'indique. `show_colors: true` remet couleurs et ambiances sur la carte ; `show_lights: true` liste toujours les lampes sur la carte.
- **Navigation** : nouvelle option `floating`. La barre se détache de 12 px du bord de l'écran, ses quatre coins arrondis restent visibles et une ombre la pose au-dessus des cartes. En haut ou en bas, sa largeur s'ajuste aux onglets (une barre d'icônes seules devient une pastille compacte) ; elle défile si les onglets ne tiennent pas. L'espace laissé sous les cartes inclut cet écart. Réglable dans l'éditeur visuel (« Barre flottante »). La carte affichée dans l'éditeur ne flotte pas.
- **Navigation** : les quatre coins de la barre sont bien arrondis. Le fond intérieur restait carré (il héritait l'arrondi du slot de `ha-card`, à 0 px) et dessinait un rectangle par-dessus la carte arrondie, comme une seconde barre dessous.
- **Navigation** : avec `show_labels: false`, la barre en haut ou en bas s'ajuste à ses boutons (56 px chacun) au lieu de les étirer sur 720 px.

## 0.24.1

Affichage sur téléphone.

- **Pièce** : la photo garde sa taille et reste centrée même quand rien n'est affiché à gauche ou à droite ; le bandeau des volets est centré sous la photo et n'est plus rogné sur une carte étroite.
- **Pièce** : sur un téléphone d'environ 360 px de large, la carte garde sa disposition habituelle (commandes de part et d'autre de la photo) ; seules les pastilles de climat passent sous le titre. La disposition empilée est réservée aux cartes très étroites, et quand un seul côté a des commandes, elles occupent toute la largeur au lieu d'être tronquées dans une moitié.
- **Actions** : `columns` est désormais un maximum. Une tuile ne descend plus sous 150 px : quatre colonnes deviennent deux rangées de deux sur un téléphone, au lieu de quatre tuiles illisibles.
- **Multimédia** : la carte ne déborde plus sur un écran étroit (le curseur de volume l'élargissait).
- **PC** : les libellés des jauges retrouvent leur petite taille de texte et ne sont plus tronqués ; la ligne d'informations du bas passe à la ligne au lieu de couper chaque valeur (aussi pour Unraid).
- **Thermostat** : le libellé de la consigne passe sur deux lignes au lieu d'être tronqué à côté des boutons − / +.

## 0.24.0

- **Onglets** : nouvel éditeur visuel. Chaque onglet reçoit ses cartes avec le sélecteur de cartes de Home Assistant, comme une pile : « + Carte » pour en ajouter une, puis la carte se règle dans son propre formulaire (ou en YAML). Les cartes se déplacent, se dupliquent et se suppriment depuis l'éditeur ; les onglets se déplacent et se suppriment. Si le sélecteur de Home Assistant n'est pas disponible, les cartes de l'onglet restent modifiables en YAML.
- **Onglets** : un onglet sans carte n'est plus une erreur ; il affiche « Cet onglet n'a pas encore de carte. » le temps d'en ajouter une.
- **Onglets** : dans l'éditeur, « Afficher les noms » apparaît activé par défaut, comme sur la carte.

## 0.23.1

- **Pièce** : avec `area`, une zone qui ne contient qu'un thermostat, un lecteur ou une télévision s'affiche au lieu du message « zone vide ».

## 0.23.0

### Nouvelles cartes
- **Onglets** (`auralis-tabs-card`) : plusieurs cartes, Auralis ou non, sous des onglets avec icônes, pastilles (`badge_entity`), onglet par défaut et mémorisation du dernier onglet. Voir [docs/TABS_CARD.md](docs/TABS_CARD.md).
- **Batteries et alertes** (`auralis-batteries-card`) : piles faibles et appareils indisponibles de toute la maison, trouvés automatiquement. Voir [docs/BATTERIES_CARD.md](docs/BATTERIES_CARD.md).
- **Veille d'écran** (`auralis-screensaver-card`) : horloge, date, météo et valeurs en plein écran après quelques minutes sans contact ; le premier toucher réveille sans actionner ce qui est dessous. Voir [docs/SCREENSAVER_CARD.md](docs/SCREENSAVER_CARD.md).
- **Arrosage** (`auralis-irrigation-card`) : état des vannes, temps restant, prochain arrosage, arrosage minuté par la minuterie de la vanne (jamais par le navigateur), pause de la programmation, pile, erreurs et pluie prévue. Voir [docs/IRRIGATION_CARD.md](docs/IRRIGATION_CARD.md).

### Pour toutes les cartes
- Une carte ne se redessine plus que lorsqu'une entité qu'elle affiche change : beaucoup moins de travail pour une tablette allumée en permanence.
- Commandes : état « en cours » sur le bouton et message visible quand Home Assistant refuse une commande. Un bouton jamais pressé (`unknown`) ou un volet sans position reste commandable.
- Fenêtres de détail : Échap ferme, le focus va dans la fenêtre puis revient au bouton d'origine. Une fenêtre ouverte juste après en avoir fermé une autre ne se referme plus toute seule.
- Appui long ou clic droit : fiche Home Assistant de l'entité.
- Seuils d'alerte `alert_levels` (CPU, RAM, disques, températures) : mesures en ambre puis en rouge.
- Lisibilité : aucun texte sous 11 px, cibles tactiles de 44 px, titres harmonisés, « Indisponible » écrit en toutes lettres.
- Thème clair : les surfaces et les fenêtres suivent le thème ; les façades photo (machines, météo, média, caméras) restent sombres.
- Éditeur visuel : libellés en français partout, exemples valides dans le sélecteur de cartes.

### Cartes maison
- **Pièce** : `area` remplit la carte depuis une zone Home Assistant (lumières, volets, capteurs, thermostat, lecteur) ; `area_exclude`, `area_include_switches`. « Luminosité générale » ne règle que les lumières allumées. Thermostat : un seul envoi après plusieurs appuis, « — » sans consigne. Fenêtre des volets avec position et fiche par volet. Accepte des `switch.*` dans `lights`.
- **Lumières** : curseurs fluides, réglages de groupe sans allumer les lumières éteintes, blancs en température de couleur, `background_image` (alias de `image`), `show_header`.
- **Volets** : en-tête (`name`, `icon`, `show_header`), position volet par volet, `columns` (alias de `group_columns`), thème clair ; un volet ouvert à 5 % ne compte plus comme ouvert.
- **Prises** : tout allumer ou éteindre dans la fenêtre, état demandé affiché jusqu'à confirmation, `columns`.
- **Thermostats** : consigne sans attente (envoi groupé), minimum et maximum réglables en mode auto, thème clair.
- **Climat** : minimum, maximum et moyenne calculés sur les vraies mesures.

### Cartes machines et mesures
- **UNRAID, Proxmox, PC** : commandes de nouveau disponibles avec des `button.*` jamais pressés ; démarrage et arrêt groupés avec bilan des échecs ; machines indisponibles distinguées des machines arrêtées ; seuils d'alerte sur barres, cadrans, températures et onduleur.
- **UNRAID** : `healthy_disks_entity`, `total_disks_entity` et `disk_temperature_entity` affichés ; commandes du serveur seulement en ligne.
- **Proxmox** : `nodes` affichés dans la fenêtre du cluster, avec leurs commandes.
- **PC** : `status_entity` (`online_entity` reste accepté), bouton de réveil sur la carte, `icon` utilisé.
- **Énergie** : coût du jour, de J−7 et des 7 jours (`price`, `price_entity`, `currency`, `subscription_per_day`, heures creuses `offpeak_price` / `offpeak_hours`) ; nouvel essai 30 s après une erreur ; index dans l'unité choisie. Voir [docs/ENERGY_CARD.md](docs/ENERGY_CARD.md).
- **Frigo** : plus de « 0 °C » sans mesure, seuils `fridge_alert_above` et `freezer_alert_above`, réglage groupé de la consigne, tuile congélateur masquée sans congélateur, `status_entity`.

### Cartes récentes
- **Navigation** : une seule barre par tableau de bord, conservée d'une vue à l'autre ; position `left` complète ; marge du bas qui tient compte des téléphones à encoche.
- **Caméras** : image suivante demandée seulement après réception de la précédente, à la taille de la tuile ; pause derrière la fenêtre ; nouvel essai du direct. `show_header` n'est plus affiché par défaut sans `name`.
- **Média** : curseur de position stable, lecteur qui ne change plus sous le doigt, échec signalé pour chaque commande.
- **Météo** : nouvel essai des prévisions, prévisions conservées pendant une coupure, vigilance cliquable, pluie heure par heure, `accent_color` appliqué.
- **Actions** : « Entité introuvable », `accent_color` sur les tuiles, fiche par appui long même indisponible, confirmation rouge seulement avec `danger: true`.

## 0.22.2

- Barre de navigation : une barre de plus s’ajoutait à chaque changement de vue. La carte, déjà retirée de la page par Home Assistant, terminait une mise à jour et recréait sa barre flottante, que plus rien ne supprimait. Une carte retirée de la page ne crée plus de barre.

## 0.22.1

- Barre de navigation : `hide_native_header` ne masque plus l’en-tête aux administrateurs. Son menu ⋮ étant le seul accès au mode modification, un administrateur ne pouvait plus modifier le tableau de bord. Les autres comptes restent sans en-tête.

## 0.22.0

- Carte Proxmox : les VM et les LXC lisent `stop_entity`, `pause_entity` et `resume_entity`. Une charge active propose Pause, Redémarrer, Éteindre ou Arrêter et Console ; une charge suspendue Reprendre. Redémarrer et arrêter demandent confirmation, comme sur la carte UNRAID.
- Cartes Lumières, Volets et Énergie : `accent_color` et `card_background` sont pris en compte, sur la carte et dans ses fenêtres. Sans ces options, l’apparence ne change pas.
- Carte Pièce : `accent_color` colore toute la carte (commandes latérales, avatar, halo, dock des volets, fenêtre Ambiance), et plus seulement la photo.

## 0.21.0

- Carte Lumières : accepte les éclairages commandés par relais (`switch.*`), seuls ou mêlés aux lampes. Un groupe d’interrupteurs n’affiche ni intensité ni couleur.
- Carte Frigo : accepte un réfrigérateur ou un congélateur exposé comme thermostat (`climate_entity`, `freezer_climate_entity`), avec température, consigne réglable et préréglages. Sans congélateur configuré, la tuile Réfrigérateur occupe toute la largeur.
- Carte Énergie : suit aussi un compteur de gaz ou d’eau dans son unité (m³, L…), avec titre, icône et libellés adaptés ; `unit` et `decimals` permettent de les choisir.
- Cartes UNRAID et Proxmox : `wake_entity` ajoute un bouton de démarrage, visible seulement quand la machine est hors ligne.
- Barre de navigation : la pastille d’un onglet (`badge_entity`) n’affiche plus que le nombre, sans unité (« 3 » et non « 3 notifications »). Elle disparaît à zéro et affiche « 99+ » au-delà de 99.

## 0.20.0

- Ajoute la carte Auralis Média : un ou plusieurs lecteurs (ampli, enceintes, télévision) avec pochette en fond flou, titre, artiste et progression de la lecture.
- Affiche, pour un ampli sans morceau en cours, la source et le mode sonore actifs.
- Règle le volume au curseur ou par pas, plafonné par `max_volume`, avec sourdine et affichage sur l’échelle de l’ampli (`volume_scale`).
- Propose des sources favorites renommables avec icônes, et dans la fenêtre toutes les sources, les modes sonores, la lecture aléatoire et la répétition.

## 0.19.0

- Ajoute la carte Auralis Caméras : mosaïque ou grande image avec vignettes, rafraîchie uniquement quand la carte est visible.
- Met en avant les caméras dont le détecteur de mouvement est actif et signale les images figées ou en erreur.
- Ouvre chaque caméra en grand, en direct avec le lecteur de Home Assistant (ou en images rafraîchies), avec navigation au clavier.
- Ajoute des commandes par caméra (projecteur, sirène…) au format de la carte Actions, avec confirmation possible.

## 0.18.0

- Ajoute la carte Auralis Actions : tuiles à un appui pour scripts, boutons, scènes, automatisations, interrupteurs, services libres et navigation.
- Affiche sur chaque tuile la dernière utilisation ou l’état de l’entité, une roue pendant l’exécution puis « Fait » ou « Échec ».
- Demande une confirmation, avec bouton rouge pour les actions sensibles, quand `confirm` est défini.
- Propose une présentation en pastilles (`layout: compact`) et ouvre la fiche de l’entité par appui long.

## 0.17.0

- Ajoute la carte Auralis Météo : salutation, date, heure, température et temps actuels, humidité, vent, risque de pluie et prochain lever ou coucher du soleil.
- Colore le fond selon le temps et passe en mode nuit avec `sun.sun`.
- Affiche un bandeau de prévisions (jours, heures ou jour et nuit) avec des barres de températures colorées par palier.
- Ouvre une fenêtre avec les mesures détaillées, la courbe et le risque de pluie des 24 prochaines heures, et les prochains jours.
- Accepte un capteur de température local et une entité de vigilance.

## 0.16.0

- Ajoute la carte Auralis Climat des pièces : une tuile par pièce avec température colorée par palier de confort, humidité, batterie faible et courbe de la période.
- Résume la moyenne intérieure, la pièce la plus fraîche, la plus chaude et la température extérieure.
- Ouvre pour chaque pièce les courbes de température et d’humidité sur 24 heures ou 7 jours.
- Permet de personnaliser les paliers de couleur intérieurs et extérieurs.

## 0.15.1

- Affiche la carte Énergie sur 12 colonnes par défaut dans les vues Sections et améliore la lisibilité du bandeau en demi-largeur.
- Ajoute l’éditeur visuel de la carte Énergie pour sélectionner les capteurs et modifier la présentation depuis Home Assistant.

## 0.15.0

- Ajoute la carte Auralis Énergie avec un graphique interactif des sept derniers jours comparés aux mêmes jours de la semaine précédente.
- Affiche la consommation d’aujourd’hui et de J−7, l’index du compteur et la puissance instantanée si elle est configurée.

## 0.14.8

- Désactive Stop pour les volets qui ne prennent pas en charge cette commande et explique pourquoi dans les fenêtres des cartes Pièce et Volets.
- En commande groupée, arrête uniquement les volets compatibles afin qu'un volet incompatible ne bloque pas les autres.
- Indique clairement quand aucun volet n'est configuré dans la fenêtre de la carte Pièce.

## 0.14.7

- Ferme la fenêtre ouverte d'une carte avec le geste retour Android ou le bouton retour du navigateur, sans quitter immédiatement le tableau de bord.
- Retire l'étape temporaire de navigation quand la fenêtre est fermée avec son bouton ou en touchant l'arrière-plan.

## 0.14.6

- Masque temporairement la barre de navigation Auralis quand une fenêtre d'une carte est ouverte, afin de laisser toute la fenêtre visible et accessible sur Android.
- Rétablit la barre à la fermeture de la dernière fenêtre ouverte.

## 0.14.5

- Corrige le défilement tactile des sous-menus de toutes les cartes sur Android, sans faire défiler le tableau de bord en arrière-plan.
- Adapte la hauteur des sous-menus à la zone visible du navigateur mobile.

## 0.14.4

- Réserve la hauteur de la navbar fixée pour que les dernières cartes restent entièrement accessibles au défilement.
- Ajoute `hide_native_header` pour masquer les onglets et l'en-tête Home Assistant hors mode édition.
- Permet une navbar mobile de 56 px avec `compact: true` sans couper ses boutons.

## 0.14.3

- Ajoute `extra_sections` à la carte PC pour afficher et ouvrir d'autres entités dans sa fenêtre Détails.

## 0.14.2

- Permet de masquer l'en-tête de la carte et le libellé des groupes avec `show_header` et `show_group_label`.
- Ouvre le détail en cliquant sur toute la zone descriptive du groupe et retire la flèche.
- Remplace les deux commandes de groupe par un interrupteur unique avec états éteint, mixte et allumé ; la pop-up reste dédiée aux interrupteurs individuels.

## 0.14.1

- Étend un groupe unique sur toute la largeur de la carte, même si `group_columns` vaut 2 ou plus.
- Remplace les libellés des commandes de groupe par un interrupteur à deux options avec icônes marche/arrêt.
- Centre horizontalement la flèche qui ouvre le détail du groupe.

## 0.14.0

- Ajoute la carte Interrupteurs pour piloter un ou plusieurs `switch` Home Assistant.
- Permet d'allumer ou d'éteindre chaque groupe depuis la carte et d'ouvrir la liste des interrupteurs avec la flèche blanche.
- Reprend les réglages visuels des autres cartes Auralis, notamment les images de fond, les couleurs, l'opacité et la disposition.

## 0.13.9

- Permet de placer la navbar à droite sur tablette Android avec `tablet_position: right`, y compris en paysage.
- Réserve 176 px au contenu du dashboard pour empêcher la navbar de recouvrir les cartes.
- Ajoute `phone_position` pour conserver la navigation en bas sur téléphone.

## 0.13.8

- Réunit les neuf cartes Auralis dans le bundle unique `auralis-cards.js` pour HACS et l'installation manuelle.
- Ajoute les exemples de configuration Lumières, Frigo connecté et Thermostats avec le chemin de ressource commun.
- Vérifie l'enregistrement de toutes les cartes et conserve les bundles autonomes lors de la compilation principale.

## 0.13.7

- Adapte la hauteur de la carte Pièce à son contenu dans les vues Sections au lieu de réserver sept lignes.
- Garde la navbar dans la grille pendant l'édition du tableau de bord et ne l'épingle qu'en affichage normal.

## 0.13.6

- Place la navbar en bas par défaut lorsque `position` est absent ; `position: inline` reste disponible.
- Ajoute `height_desktop`, `height_tablet` et `height_mobile` pour régler séparément sa hauteur.
- Éloigne le bouton Ambiance du thermostat sur les cartes Pièce étroites.

## 0.13.5

- Centre la navigation fixe dans la zone du tableau de bord, même lorsque la barre latérale Home Assistant est ouverte.
- Affiche la navigation fixe hors des conteneurs du dashboard afin qu'elle reste attachée au bord visible sur Android.

## 0.13.4

- Permet de fixer la barre de navigation en haut, en bas, à gauche ou à droite de l'écran avec `position`.
- Conserve le placement dans la grille avec `position: inline` et réduit l'empreinte de la carte lorsqu'elle est fixée.

## 0.13.3

- Retire le texte visible des trois commandes directes des groupes de volets, en conservant leurs libellés accessibles.
- Ajoute `group_columns` (1 à 4) et affiche automatiquement un groupe unique sur toute la largeur.

## 0.13.2

- Supprime l'en-tête global et le compteur de disponibilité sous chaque groupe de la carte Volets.
- Place le nom à côté de l'icône et le chevron au niveau de l'état, tout en conservant les commandes directes.

## 0.13.1

- Affiche l'état de chaque groupe de volets directement sur sa tuile.
- Ajoute les commandes **Monter**, **Stop** et **Descendre** sur les tuiles, sans ouvrir la pop-up.
- Adapte la hauteur de la carte au nombre de groupes dans les vues Sections.

## 0.13.0

- Ajoute `custom:auralis-covers-card` avec quatre groupes photographiques configurables et une pop-up de commandes groupées et individuelles.
- Intègre les images de démonstration au bundle et permet de remplacer le fond de chaque groupe.

## 0.12.3

- Corrige la hauteur par défaut de Proxmox dans les vues Sections : la grille suit le contenu au lieu de réserver 11 lignes et de laisser un espace vide sous la carte.
- Documente `grid_options.rows: auto` pour les cartes existantes dont la hauteur a été enregistrée dans le dashboard.

## 0.12.2

- Ajoute une zone Proxmox de tuiles libres avec `info_items` : entités, attributs, libellés, icônes et ordre configurables, sans limite de nombre.
- Propose les formats état, durée, date/heure et utilisé/total, avec texte conditionnel (par exemple une sauvegarde en cours).
- Permet de régler le nombre de colonnes avec `info_columns` et masque par défaut les informations indisponibles.

## 0.12.1

- Masque les cases de sélection des VM et LXC Proxmox actifs, tout en conservant l’alignement des lignes.
- Retire de la sélection de démarrage les éléments qui deviennent actifs, suspendus ou indisponibles.

## 0.12.0

- Harmonise PC, UNRAID et Proxmox avec deux cadrans circulaires CPU/RAM côte à côte.
- Recentre la carte Proxmox sur un nœud : état sous le nom, sans bloc Nœuds redondant.
- Ajoute une liste illimitée de `storages` configurables et une pop-up Stockages et disques avec `disks`.
- Sépare les pop-ups VM et LXC et colore leurs icônes selon leur état.
- Réserve Détails aux informations du nœud et déplace la commande de sauvegarde dans cette pop-up.
- Préserve les anciennes clés `cluster_usage_entity`, `storage_entity` et `storage_label_entity`.

## 0.11.0

- Ajoute `custom:auralis-navbar-card` pour naviguer entre les vues et sous-vues Lovelace sans rechargement.
- Détecte automatiquement la route active, prend en charge les sous-routes, les libellés masquables et les badges d’entité.
- Réorganise la carte UNRAID autour de la jauge d’occupation et de l’état de l’array, avec deux jauges compactes CPU/RAM.
- Sépare les pop-up Détails, Docker, VM et Disques ; Docker et VM ne mélangent plus leurs listes.
- Colore les icônes des conteneurs, VM et boutons du rail lorsqu’une charge est active.
- Ajoute `docker_group_labels` et `vm_group_labels` pour renommer les groupes, ainsi que `show_on_card` pour choisir les disques de la synthèse.

## 0.10.1

- Restaure la composition PC Auralis Frame d'origine : cadran CPU, contexte session/uptime et panneau inférieur.
- Supprime le bouton « Détails » en double et conserve l'accès unique dans le panneau inférieur.
- Affiche tous les volumes HASS.Agent valides dans le panneau inférieur, sans libellé imposé « Stockage principal ».
- Masque les métriques, températures et sections dont l'entité est absente, indisponible ou invalide.
- Partage `card_background` (`solid`, `gradient`, `grid`) entre les cartes Pièce, PC et UNRAID.
- Ajoute `show_grid` pour afficher ou masquer indépendamment la trame décorative.
- Confirme l'enregistrement de `custom:auralis-unraid-card` dans le bundle principal.

## 0.10.0

- Recompose la carte PC autour des informations prioritaires : état, batterie et charges CPU/RAM/GPU.
- Ajoute un second niveau compact pour la session, l'uptime, le stockage principal et la sortie audio.
- Étend la pop-up avec les disques HASS.Agent, l'audio, l'alimentation, le système et les interfaces réseau.
- Accepte un capteur numérique disponible comme indicateur `online_entity`.
- Calcule l'uptime depuis `last_boot_entity` et lit directement les attributs des volumes HASS.Agent.
- Ajoute une configuration Skynet fondée sur 188 entités UNRAID réelles, avec 19 conteneurs, 5 VM et 13 volumes exploitables.
- Regroupe les disques par rôle, prend en charge les capteurs de santé inversés et masque les commandes Docker/VM non disponibles.
- Hiérarchise les métriques secondaires UNRAID dans Explorer : version, mises à jour, notifications, activité Docker, réseau et onduleur.

## 0.9.4

- Ajoute `image_opacity` de 0 à 100 pour régler l'opacité de l'image de fond de la carte PC.
- Conserve les textes, commandes, indicateurs et la grille à pleine opacité.

## 0.9.3

- Ajoute `card_background.mode` avec les variantes `grid`, `solid` et `gradient` pour la carte Pièce.
- Ajoute `card_background.color` et `card_background.gradient` pour personnaliser précisément le fond.
- Complète les pop-up UNRAID avec les commandes contextuelles de démarrage, arrêt, redémarrage, pause, reprise et console pour Docker et les VM.
- Distingue les charges UNRAID arrêtées des entités indisponibles et neutralise leurs commandes.
- Ajoute le détail des disques, leur occupation et température, la température maximale, les erreurs de parité et le trafic réseau à la vue UNRAID.

## 0.9.2

- Applique à la carte Pièce la trame technique discrète utilisée en arrière-plan de la carte PC.
- Ajoute un léger halo lié à `accent_color` afin d'unifier le langage graphique Auralis Frame.

## 0.9.1

- Rétablit automatiquement `dist/orbit-home-cards.js` à chaque build comme bundle de compatibilité.
- Permet de conserver temporairement l'ancien chemin de ressource et `custom:orbit-room-card` pour la carte Salon.

## 0.9.0

- Renomme la collection **Auralis Cards** et son langage graphique **Auralis Frame**.
- Renomme les composants en `custom:auralis-room-card`, `custom:auralis-pc-card`, `custom:auralis-unraid-card` et `custom:auralis-proxmox-card`.
- Renomme le bundle de distribution en `auralis-cards.js` et met à jour HACS, les exemples et la documentation.
- Conserve des alias `custom:orbit-*` pour assurer la transition des tableaux de bord existants.

## 0.8.1

- Rétablit un seul bouton « Ambiance » sur la photographie au lieu d'un bouton par scène.
- Ajoute une pop-up compacte qui liste les modes d'éclairage configurés et active le mode sélectionné.
- Ajoute `ambiance.label`, `ambiance.icon` et `ambiance.position` pour personnaliser le bouton unique.
- Ajoute `popup_titles.ambiance` pour personnaliser le titre de la pop-up.
- Enrichit la synthèse immersive Proxmox avec les ratios VM/LXC, la capacité de stockage, Ceph, la prochaine sauvegarde et les alertes facultatives.
- Distingue les métriques et états Proxmox indisponibles des valeurs nulles, et neutralise leurs commandes.

## 0.8.0

- Permet de placer le thermostat dans chacun des quatre coins de la photo avec `thermostat.position`.
- Ajoute une liste `scenes` acceptant plusieurs ambiances avec libellé et icône propres.
- Conserve la compatibilité avec l'ancienne option `scene_entity`.

## 0.7.3

- Force directement `border: none` lorsque `thermostat.show_border` vaut `false`.
- Force un fond transparent sans flou ni ombre lorsque `thermostat.show_background` vaut `false`.
- Resynchronise le bundle principal avec le bundle de distribution.

## 0.7.2

- Ajoute `thermostat.show_border` pour afficher ou masquer la bordure du thermostat.
- Ajoute `thermostat.show_background` pour rendre le fond complètement transparent et supprimer le flou.

## 0.7.1

- Corrige l'activation du bouton Mode soirée en appelant explicitement le service Home Assistant `scene.turn_on`.
- Ajoute un test automatisé pour l'activation des scènes.

## 0.7.0

- Ajoute deux zones de commandes configurables de chaque côté de la photographie.
- Centre automatiquement une commande unique et empile deux commandes dans la même colonne.
- Ajoute les commandes latérales Lumières, Volets, Climat, Musique, TV, Scène et Entité libre.
- Ajoute une pop-up TV avec alimentation, lecture/pause, volume et accès aux détails Home Assistant.
- Ajoute un thermostat superposé à la photo avec consigne, boutons −/+ et couleurs entièrement configurables.
- Raccourcit le sous-titre dynamique de la pièce et ajoute l'option `subtitle`.
- Ajoute un fichier YAML complet fondé sur les entités réelles fournies pour le Salon.

## 0.6.2

- Masque par défaut le bloc redondant « Valeurs actuelles » de la pop-up Température et humidité.
- Conserve `show_current_values: true` pour permettre son affichage volontaire.

## 0.6.1

- Remplace le grand bloc d'allumage général par une commande compacte et explicite sans chevron.
- Ajoute le réglage de couleur global et individuel pour les éclairages compatibles.
- Affiche une ampoule pleine, colorée et lumineuse lorsqu'une lumière est allumée.
- Désactive les commandes unitaires des lumières indisponibles.

## 0.6.0

- Ajoute `entity_labels` pour renommer les lumières, volets, capteurs, thermostats et lecteurs multimédias dans toutes les pop-up.
- Ajoute `popup_titles` pour personnaliser les titres des pop-up Détails, Lumières, Volets, Température/Humidité et Multimédia.
- Remplace le titre Climat par Température et humidité par défaut.
- Ajoute un graphe Home Assistant distinct pour chaque capteur configuré dans `climate_popup.graph_entities`.
- Permet de régler la période des graphes en heures, jours ou mois, ainsi que d'afficher ou masquer le résumé, les valeurs actuelles et le thermostat.

## 0.5.3

- Ajoute `cover_labels` pour personnaliser le libellé de chaque volet dans la carte Salon.
- Réutilise ces libellés dans la pop-up Volets et dans la liste détaillée des appareils.
- Conserve automatiquement le nom Home Assistant lorsque aucun libellé personnalisé n'est défini.

## 0.5.2

- Simplifie la pop-up Volets de la carte Pièce avec trois commandes directes par volet : ouvrir, stop et fermer.
- Supprime les curseurs et toutes les positions en pourcentage de cette pop-up.
- Conserve une commande groupée identique pour piloter tous les volets de la pièce.

## 0.5.1

- Aligne la carte Salon sur la maquette « Cadre vivant » validée.
- Conserve les commandes latérales jusqu’aux cartes très étroites au lieu de les déplacer trop tôt.
- Ajoute une photographie de salon intégrée par défaut pour éviter le grand espace vide lorsque `background_image` n’est pas configuré.
- Conserve le thème Carbon de la maquette de référence, avec température et humidité groupées dans l’en-tête.
- Rend le titre de la pièce cliquable pour conserver l’accès à la vue détaillée sans ajouter de bouton visuel.

## 0.5.0

- Ajout de `custom:orbit-proxmox-card` avec quorum, nœuds, VM, conteneurs LXC, Ceph et sauvegardes.
- Ajout des commandes de démarrage, reprise, redémarrage, console et démarrage multiple pour les charges Proxmox.
- Ajout des confirmations pour le redémarrage et l’arrêt des nœuds ou du cluster.
- Unification du design immersif PC, UNRAID et Proxmox.
- Ajout des options `accent_color`, `background_position`, `image_brightness` et `glass_opacity`.

## 0.4.0

- Nouvelle carte Pièce cinématique centrée sur une image, avec climat, éclairage, média et volets accessibles directement.
- Nouvelle présentation immersive des cartes PC et UNRAID avec jauge, rail d'actions et panneau de synthèse.
- Refonte de toutes les pop-up : résumé, sections fonctionnelles, listes détaillées et zone sensible séparée.
- Ajout de pop-up Orbit dédiées au climat et au lecteur multimédia.
- Ajout des options `background_image`, `media_player_entity`, `scene_entity` et `session_entity`.
- Mise en page responsive vérifiée de 318 px à 668 px sans débordement horizontal.

## 0.3.2

- Empêche les libellés des secteurs de déborder sur les cartes étroites.
- Remplace l'agrandissement mobile de l'orbite par une adaptation à la largeur réelle de la carte.
- Rend la ligne de résumé compacte et sûre lorsque l'espace horizontal manque.

## 0.3.1

- Correction de la hauteur déclarée dans les vues Sections et Masonry.
- Suppression du chevauchement d’une carte voisine sous le pied de carte.
- Isolation du rendu et ajustement de l’espacement inférieur.

## 0.3.0

- Retour à la carte orbitale validée : quatre secteurs remplis autour de la pièce.
- Lumières, volets, température et humidité sont affichés dans les secteurs.
- Ajout du résumé des ouvertures et des appareils indisponibles.
- Popup Lumières aligné sur la maquette avec action générale et interrupteurs.

## 0.2.0

- Refonte visuelle de la carte Pièce pour correspondre aux maquettes Halo.
- Anneau SVG précis avec segments d’état indépendants.
- Nouvelle hiérarchie typographique, surfaces tonales et badges d’équipements.
- Commandes compactes corrigées pour les petites largeurs.

## 0.1.0

- Première version de la carte de pièce Orbit.
- Carte PC avec métriques et commandes sécurisées.
- Carte UNRAID avec array, Docker et machines virtuelles.
- Thèmes Halo, Carbon, Mono et Aurora.
- Popups pour le contrôle individuel et groupé.
