
import { URL_PATCHES, URL_EDITOR } from './common';
import { language_type } from 'core/locale';
import { translation_key } from 'translation/translation';
import TR_NO_PATCH_TITLE = translation_key.TR_NO_PATCH_TITLE;
import TR_NO_PATCH_MESSAGE = translation_key.TR_NO_PATCH_MESSAGE;
import TR_MISSING_FONTS_TITLE = translation_key.TR_MISSING_FONTS_TITLE;
import TR_MISSING_FONTS_MESSAGE = translation_key.TR_MISSING_FONTS_MESSAGE;
import TR_NO_EDITOR_TITLE = translation_key.TR_NO_EDITOR_TITLE;
import TR_NO_EDITOR_MESSAGE = translation_key.TR_NO_EDITOR_MESSAGE;
import TR_INVALID_LANGUAGE_TITLE = translation_key.TR_INVALID_LANGUAGE_TITLE;
import TR_INVALID_LANGUAGE_MESSAGE = translation_key.TR_INVALID_LANGUAGE_MESSAGE;
import TR_BUILD_ALL_TEMPLES = translation_key.TR_BUILD_ALL_TEMPLES;
import TR_BUTTON_OK = translation_key.TR_BUTTON_OK;
import TR_BUTTON_CANCEL = translation_key.TR_BUTTON_CANCEL;
import TR_BUTTON_RESET_DEFAULTS = translation_key.TR_BUTTON_RESET_DEFAULTS;
import TR_BUTTON_CONFIGURE_HOTKEYS = translation_key.TR_BUTTON_CONFIGURE_HOTKEYS;
import TR_CONFIG_TITLE = translation_key.TR_CONFIG_TITLE;
import TR_CONFIG_LANGUAGE_LABEL = translation_key.TR_CONFIG_LANGUAGE_LABEL;
import TR_CONFIG_LANGUAGE_DEFAULT = translation_key.TR_CONFIG_LANGUAGE_DEFAULT;
import TR_CONFIG_DISPLAY_SCALE = translation_key.TR_CONFIG_DISPLAY_SCALE;
import TR_CONFIG_CURSOR_SCALE = translation_key.TR_CONFIG_CURSOR_SCALE;
import TR_CONFIG_HEADER_UI_CHANGES = translation_key.TR_CONFIG_HEADER_UI_CHANGES;
import TR_CONFIG_HEADER_GAMEPLAY_CHANGES = translation_key.TR_CONFIG_HEADER_GAMEPLAY_CHANGES;
import TR_CONFIG_SHOW_INTRO_VIDEO = translation_key.TR_CONFIG_SHOW_INTRO_VIDEO;
import TR_CONFIG_SIDEBAR_INFO = translation_key.TR_CONFIG_SIDEBAR_INFO;
import TR_CONFIG_SMOOTH_SCROLLING = translation_key.TR_CONFIG_SMOOTH_SCROLLING;
import TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING = translation_key.TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING;
import TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG = translation_key.TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG;
import TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE = translation_key.TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE;
import TR_CONFIG_ALLOW_CYCLING_TEMPLES = translation_key.TR_CONFIG_ALLOW_CYCLING_TEMPLES;
import TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE = translation_key.TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE;
import TR_CONFIG_SHOW_CONSTRUCTION_SIZE = translation_key.TR_CONFIG_SHOW_CONSTRUCTION_SIZE;
import TR_CONFIG_HIGHLIGHT_LEGIONS = translation_key.TR_CONFIG_HIGHLIGHT_LEGIONS;
import TR_CONFIG_SHOW_MILITARY_SIDEBAR = translation_key.TR_CONFIG_SHOW_MILITARY_SIDEBAR;
import TR_CONFIG_FIX_IMMIGRATION_BUG = translation_key.TR_CONFIG_FIX_IMMIGRATION_BUG;
import TR_CONFIG_FIX_100_YEAR_GHOSTS = translation_key.TR_CONFIG_FIX_100_YEAR_GHOSTS;
import TR_HOTKEY_TITLE = translation_key.TR_HOTKEY_TITLE;
import TR_HOTKEY_LABEL = translation_key.TR_HOTKEY_LABEL;
import TR_HOTKEY_ALTERNATIVE_LABEL = translation_key.TR_HOTKEY_ALTERNATIVE_LABEL;
import TR_HOTKEY_HEADER_ARROWS = translation_key.TR_HOTKEY_HEADER_ARROWS;
import TR_HOTKEY_HEADER_GLOBAL = translation_key.TR_HOTKEY_HEADER_GLOBAL;
import TR_HOTKEY_HEADER_CITY = translation_key.TR_HOTKEY_HEADER_CITY;
import TR_HOTKEY_HEADER_ADVISORS = translation_key.TR_HOTKEY_HEADER_ADVISORS;
import TR_HOTKEY_HEADER_OVERLAYS = translation_key.TR_HOTKEY_HEADER_OVERLAYS;
import TR_HOTKEY_HEADER_BOOKMARKS = translation_key.TR_HOTKEY_HEADER_BOOKMARKS;
import TR_HOTKEY_HEADER_EDITOR = translation_key.TR_HOTKEY_HEADER_EDITOR;
import TR_HOTKEY_HEADER_BUILD = translation_key.TR_HOTKEY_HEADER_BUILD;
import TR_HOTKEY_ARROW_UP = translation_key.TR_HOTKEY_ARROW_UP;
import TR_HOTKEY_ARROW_DOWN = translation_key.TR_HOTKEY_ARROW_DOWN;
import TR_HOTKEY_ARROW_LEFT = translation_key.TR_HOTKEY_ARROW_LEFT;
import TR_HOTKEY_ARROW_RIGHT = translation_key.TR_HOTKEY_ARROW_RIGHT;
import TR_HOTKEY_TOGGLE_FULLSCREEN = translation_key.TR_HOTKEY_TOGGLE_FULLSCREEN;
import TR_HOTKEY_CENTER_WINDOW = translation_key.TR_HOTKEY_CENTER_WINDOW;
import TR_HOTKEY_RESIZE_TO_640 = translation_key.TR_HOTKEY_RESIZE_TO_640;
import TR_HOTKEY_RESIZE_TO_800 = translation_key.TR_HOTKEY_RESIZE_TO_800;
import TR_HOTKEY_RESIZE_TO_1024 = translation_key.TR_HOTKEY_RESIZE_TO_1024;
import TR_HOTKEY_SAVE_SCREENSHOT = translation_key.TR_HOTKEY_SAVE_SCREENSHOT;
import TR_HOTKEY_SAVE_CITY_SCREENSHOT = translation_key.TR_HOTKEY_SAVE_CITY_SCREENSHOT;
import TR_HOTKEY_BUILD_CLONE = translation_key.TR_HOTKEY_BUILD_CLONE;
import TR_HOTKEY_LOAD_FILE = translation_key.TR_HOTKEY_LOAD_FILE;
import TR_HOTKEY_SAVE_FILE = translation_key.TR_HOTKEY_SAVE_FILE;
import TR_HOTKEY_INCREASE_GAME_SPEED = translation_key.TR_HOTKEY_INCREASE_GAME_SPEED;
import TR_HOTKEY_DECREASE_GAME_SPEED = translation_key.TR_HOTKEY_DECREASE_GAME_SPEED;
import TR_HOTKEY_TOGGLE_PAUSE = translation_key.TR_HOTKEY_TOGGLE_PAUSE;
import TR_HOTKEY_CYCLE_LEGION = translation_key.TR_HOTKEY_CYCLE_LEGION;
import TR_HOTKEY_ROTATE_MAP_LEFT = translation_key.TR_HOTKEY_ROTATE_MAP_LEFT;
import TR_HOTKEY_ROTATE_MAP_RIGHT = translation_key.TR_HOTKEY_ROTATE_MAP_RIGHT;
import TR_HOTKEY_SHOW_ADVISOR_LABOR = translation_key.TR_HOTKEY_SHOW_ADVISOR_LABOR;
import TR_HOTKEY_SHOW_ADVISOR_MILITARY = translation_key.TR_HOTKEY_SHOW_ADVISOR_MILITARY;
import TR_HOTKEY_SHOW_ADVISOR_IMPERIAL = translation_key.TR_HOTKEY_SHOW_ADVISOR_IMPERIAL;
import TR_HOTKEY_SHOW_ADVISOR_RATINGS = translation_key.TR_HOTKEY_SHOW_ADVISOR_RATINGS;
import TR_HOTKEY_SHOW_ADVISOR_TRADE = translation_key.TR_HOTKEY_SHOW_ADVISOR_TRADE;
import TR_HOTKEY_SHOW_ADVISOR_POPULATION = translation_key.TR_HOTKEY_SHOW_ADVISOR_POPULATION;
import TR_HOTKEY_SHOW_ADVISOR_HEALTH = translation_key.TR_HOTKEY_SHOW_ADVISOR_HEALTH;
import TR_HOTKEY_SHOW_ADVISOR_EDUCATION = translation_key.TR_HOTKEY_SHOW_ADVISOR_EDUCATION;
import TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT = translation_key.TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT;
import TR_HOTKEY_SHOW_ADVISOR_RELIGION = translation_key.TR_HOTKEY_SHOW_ADVISOR_RELIGION;
import TR_HOTKEY_SHOW_ADVISOR_FINANCIAL = translation_key.TR_HOTKEY_SHOW_ADVISOR_FINANCIAL;
import TR_HOTKEY_SHOW_ADVISOR_CHIEF = translation_key.TR_HOTKEY_SHOW_ADVISOR_CHIEF;
import TR_HOTKEY_TOGGLE_OVERLAY = translation_key.TR_HOTKEY_TOGGLE_OVERLAY;
import TR_HOTKEY_SHOW_OVERLAY_WATER = translation_key.TR_HOTKEY_SHOW_OVERLAY_WATER;
import TR_HOTKEY_SHOW_OVERLAY_FIRE = translation_key.TR_HOTKEY_SHOW_OVERLAY_FIRE;
import TR_HOTKEY_SHOW_OVERLAY_DAMAGE = translation_key.TR_HOTKEY_SHOW_OVERLAY_DAMAGE;
import TR_HOTKEY_SHOW_OVERLAY_CRIME = translation_key.TR_HOTKEY_SHOW_OVERLAY_CRIME;
import TR_HOTKEY_SHOW_OVERLAY_PROBLEMS = translation_key.TR_HOTKEY_SHOW_OVERLAY_PROBLEMS;
import TR_HOTKEY_GO_TO_BOOKMARK_1 = translation_key.TR_HOTKEY_GO_TO_BOOKMARK_1;
import TR_HOTKEY_GO_TO_BOOKMARK_2 = translation_key.TR_HOTKEY_GO_TO_BOOKMARK_2;
import TR_HOTKEY_GO_TO_BOOKMARK_3 = translation_key.TR_HOTKEY_GO_TO_BOOKMARK_3;
import TR_HOTKEY_GO_TO_BOOKMARK_4 = translation_key.TR_HOTKEY_GO_TO_BOOKMARK_4;
import TR_HOTKEY_SET_BOOKMARK_1 = translation_key.TR_HOTKEY_SET_BOOKMARK_1;
import TR_HOTKEY_SET_BOOKMARK_2 = translation_key.TR_HOTKEY_SET_BOOKMARK_2;
import TR_HOTKEY_SET_BOOKMARK_3 = translation_key.TR_HOTKEY_SET_BOOKMARK_3;
import TR_HOTKEY_SET_BOOKMARK_4 = translation_key.TR_HOTKEY_SET_BOOKMARK_4;
import TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO = translation_key.TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO;
import TR_HOTKEY_EDIT_TITLE = translation_key.TR_HOTKEY_EDIT_TITLE;
import TR_HOTKEY_DUPLICATE_TITLE = translation_key.TR_HOTKEY_DUPLICATE_TITLE;
import TR_HOTKEY_DUPLICATE_MESSAGE = translation_key.TR_HOTKEY_DUPLICATE_MESSAGE;
import TR_WARNING_SCREENSHOT_SAVED = translation_key.TR_WARNING_SCREENSHOT_SAVED;
import { translation_string } from 'translation/translation';
import { Ref } from '../../ext/crt';
let all_strings: translation_string[] = [
    new translation_string(TR_NO_PATCH_TITLE, "Patch 1.0.1.0 manquant"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Votre installation de Caesar 3 ne contient pas le patch 1.0.1.0. Vous pouvez le télécharger depuis : \n" + URL_PATCHES +"\nProcédez à vos risques et périls."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Polices manquantes"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Votre installation de Caesar 3 requiert des polices d'écriture supplémentaires. Vous pouvez les télécharger pour votre langue depuis : \n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Éditeur manquant"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Votre installation de Caesar 3 ne contient pas le fichier éditeur. Vous pouvez le télécharger depuis : \n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Répertoire de langue invalide"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "Le répertoire que vous avez sélectionné ne contient pas de pack de langue valide. Veuillez consulter les erreurs dans le fichier de log."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Tous"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "Annuler"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Réinitialiser"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Contrôles du clavier"),
    new translation_string(TR_CONFIG_TITLE, "Options de configuration de Julius"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Langue :"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(par défaut)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Mise à l'échelle de l'affichage :"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Taille du curseur de souris :"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Configuration de l'interface"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Configuration du jeu"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Jouer la vidéo d'introduction"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Informations supplémentaires dans le panneau latéral"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Activer le défilement doux"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Désactiver le défilement de la carte sur le bord de la fenêtre"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Désactiver le clic droit pour déplacer la vue de la cité"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Améliore le retour visuel durant le dégagement du terrain"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Permet de construire tous les temples successivement"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Voir la zone d'effet en plaçant les bâtiments de distribution d'eau"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Voir la taille des constructions durant le glissement de la souris"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Mettre en surbrillance les légions au survol du curseur"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Activer la barre latérale militaire"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Corrige le bug d'immigration en mode très difficile"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Corrige le bug des fantômes de 100 ans"),
    new translation_string(TR_HOTKEY_TITLE, "Configuration raccourcis clavier"),
    new translation_string(TR_HOTKEY_LABEL, "Touche"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Alternative"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Flèches directionnelles"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Contrôles globaux"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Contrôles de la cité"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Rapports des conseillers"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Cartes de visualisation"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Points d'intérêt de la cité"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Éditeur"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Contrôles de construction"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Haut"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Bas"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Gauche"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Droite"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Basculer en plein écran"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Centrer la fenêtre"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Redimensionner en 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Redimensionner en 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Redimensionner en 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Capturer l'écran de jeu"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Capturer la cité entière"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Cloner l'objet sous le curseur"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Charger une partie"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Sauvegarder une partie"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Augmenter la vitesse du jeu"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Diminuer la vitesse du jeu"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Mettre en pause"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Parcourir les légions en boucle"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Tourner la carte vers la gauche"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Tourner la carte vers la droite"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Main-d'œuvre"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Légion"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Empereur"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Évaluation"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Commerce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Population"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Hygiène"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Éducation"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Loisirs"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Religion"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Finances"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Conseiller"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Basculer sur la carte précédente"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Eau"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Incendies"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Dégâts"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Criminalité"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Problèmes"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Aller au point d'intérêt 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Aller au point d'intérêt 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Aller au point d'intérêt 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Aller au point d'intérêt 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Définir comme point d'intérêt 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Définir comme point d'intérêt 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Définir comme point d'intérêt 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Définir comme point d'intérêt 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Afficher les infos de bataille"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Appuyez sur une touche"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Raccourci déjà utilisé"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Cette combinaison de touches est déjà affectée à l'action suivante :"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Capture d'écran enregistrée : "),
];
export function translation_french(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
