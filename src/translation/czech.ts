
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
    new translation_string(TR_NO_PATCH_TITLE, "Patch 1.0.1.0 není nainstalován"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Vaše instalace Caesar 3 nemá nainstalovaný patch 1.0.1.0. Můžete stáhnout patch z:\n" + URL_PATCHES +"\nPokračujte na vlastní nebezpečí."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Chybějící písma"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Vaše instalace Caesar 3 vyžaduje dodatečné soubory s písmy. Můžete je stáhnout pro váš jazyk z:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Editor není nainstalován"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Vaše instalace Caesar 3 neobsahuje soubory editoru. Můžete je stáhnout z:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Neplatný adresář s jazyky"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "Adresář, který jste zvolili neobsahuje platný jazykový balíček. Prosím zkontrolujte záznam pro výskyt chyb."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Vše"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "Zrušit"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Výchozí nastavení"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Horké klávesy"),
    new translation_string(TR_CONFIG_TITLE, "Konfigurační volby Juliuse"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Jazyk:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(výchozí)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Měřítko displeje:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Měřítko kurzoru:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Změny uživatelského rozhraní"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Změny hratelnosti"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Přehrát úvodní videa"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Dodatečné informace v kontrolním panelu"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Povolit plynulé posouvání"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Vypnout posouvání mapy okrajem obrazovky"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Zakázat posouvání mapy pravým tlačítkem myši"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Vylepšit vizuální odezvu při čištění země"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Povolit stavbu každého chrámu po sobě"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Zobrazit dosah při stavbě nádrží, fontán a studní"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Zobrazit velikost konstrukce při přetahování"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Zvýraznit legii při najetí kurzorem"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Povolit vojenský postranní panel"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Opravit chybu imigrace na velmi těžkou obtížnost"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Opravit chybu stoletých duchů"),
    new translation_string(TR_HOTKEY_TITLE, "Nastavení klávesových zkratek Juliuse"),
    new translation_string(TR_HOTKEY_LABEL, "Klávesa"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Alternativní"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Šipky"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Globální klávesové zkratky"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Městské zkratky"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Poradci"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Překryvy"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Záložky na mapě města"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Editor"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Konstrukční klávesové zkratky"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Nahoru"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Dolů"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Doleva"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Doprava"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Přepnout na celou obrazovku"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Vycentrovat okno"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Změnit velikost okna na 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Změnit velikost okna na 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Změnit velikost okna na 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Uložit snímek obrazovky"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Uložit snímek obrazovky celého města"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Klonovat budovu pod kurzorem"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Našíst soubor"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Uložit soubor"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Zvýšit rychlost hry"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Snížit rychlost hry"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Přepnout pauzu"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Procházet legiemi"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Otočit mapu vlevo"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Otočit mapu vpravo"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Pracovní poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Vojenský poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Císařský poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Poradce pro hodnocení"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Obchodní poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Populační poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Zdravotní poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Poradce pro vzdělávání"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Zábavní poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Náboženský poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Finanční poradce"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Hlavní poradce"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Přepnout aktuální překryv"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Překryv vody"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Překryv požárů"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Překryv poškození"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Překryv kriminality"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Překryv problémů"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Přejít na záložku 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Přejít na záložku 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Přejít na záložku 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Přejít na záložku 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Nastavit záložku 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Nastavit záložku 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Nastavit záložku 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Nastavit záložku 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Přepnout informace o bitvě"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Stiskněte novou klávesovou zkratku"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Klávesová zkratka již použita"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Tato kombinace kláves je již přiřazena k následující akci:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Snímek obrazovky byl uložen: "),
];
export function translation_czech(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
