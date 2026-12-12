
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
    new translation_string(TR_NO_PATCH_TITLE, "Patch 1.0.1.0 non installata"),
    new translation_string(TR_NO_PATCH_MESSAGE, "La tua installazione di Caesar 3 non comprende la patch 1.0.1.0. Puoi scaricare la patch da:\n" + URL_PATCHES +"\nContinua a tuo rischio e pericolo."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Font mancanti"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "La tua installazione di Caesar 3 richiede font extra. Puoi scaricare le font per la tua lingua da:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Editor non installato"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "La tua installazione di Caesar 3 non comprende l'editor delle mappe. Puoi scaricarlo da:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Cartella della lingua non valida"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "La cartella selezionata non contiene un pacchetto di lingua corretto. Per favore controlla il log degli errori."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Tutti"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "Cancella"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Ripristina default"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Configura tasti rapidi"),
    new translation_string(TR_CONFIG_TITLE, "Opzioni di configurazione di Julius"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Lingua:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(default)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Ridimensionamento display:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Ridimensionamento cursore:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Modifiche all'interfaccia utente"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Modifiche al gioco"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Riproduci video introduttivo"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Informazioni extra nel pannello di controllo"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Abilita lo scorrimento fluido"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Disabilia lo scorrimento col mouse a bordo finestra"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Disabilita lo spostamento della mappa col tasto destro"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Migliora l'aspetto liberando il terreno"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Consente la costruzione di ogni tempio in successione"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Mostra la copertura di cisterne, fontane e pozzi"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Mostra le dimensioni della costruzione durante il trascinamento"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Evidenzia la legione al passaggio del cursore"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Abilita il pannello militare"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Correggi il bug dell'immigrazione al livello molto difficile"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Corregge il bug dei centenari"),
    new translation_string(TR_HOTKEY_TITLE, "Configurazione delle scorciatoie da tastiera"),
    new translation_string(TR_HOTKEY_LABEL, "Tasto"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Alternativa"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Pulsanti frecce"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Scorciatoie globali"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Scorciatoie città"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Consiglieri"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Tabelle"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Segnalibri mappa città"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Editor"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Scorciatoie costruzione"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Su"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Giù"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Sinistra"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Destra"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Tutto schermo"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Centra la finestra"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Finestra a 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Finestra a 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Finestra a 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Salva Schermata"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Salva Schermata dell'intera città"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Clona l'edificio sotto il cursore"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Carica file"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Salva file"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Aumenta velocità gioco"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Diminuisci velocità gioco"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Pausa"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Scorri le legioni"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Ruota la mappa a sinistra"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Ruota la mappa a destra"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Consigliere del lavoro"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Consigliere militare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Consigliere dell'Impero"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Consigliere dei livelli"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Consigliere commerciale"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Consigliere della popolazione"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Consigliere della sanità"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Consigliere dell'educazione"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Consigliere degli intrattenimenti"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Consigliere religioso"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Consigliere finanziario"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Consigliere capo"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Cambia la tabella corrente"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Tabella acqua"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Tabella fuoco"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Tabella danni"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Tabella crimine"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Tabella problemi"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Va al segnaposto 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Va al segnaposto 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Va al segnaposto 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Va al segnaposto 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Fissa il segnaposto 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Fissa il segnaposto 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Fissa il segnaposto 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Fissa il segnaposto 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Informazioni sulla battaglia"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Premi un nuovo tasto"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Scorciatoia già utilizzata"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Questa scorciatoia è già stata assegnata all'azione seguente:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Schermata salvata: "),
];
export function translation_italian(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
