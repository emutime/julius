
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
    new translation_string(TR_NO_PATCH_TITLE, "Patch 1.0.1.0 nie jest zainstalowany"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Twoja instalacja Cezara 3 nie ma zainstalowanej łatki 1.0.1.0.Łatkę możesz pobrać z:\n." + URL_PATCHES +"\nKontynuujesz na własne ryzyko."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Brakuje czcionek"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Twoja instalacja Cezara 3 wymaga dodatkowych czcionek.Możesz je pobrać dla własnego języka z:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Edytor nie jest zainstalowany"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Twoja instalacja Cezara 3 nie ma plików edytoraMożesz je pobrać z:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Nieprawidłowy folder językowy"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "Wybrany folder nie zawiera poprawnego pakietu językowegoProszę sprawdzić błędy w pliku log"),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Całość"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "Anuluj"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Ustaw domyślne"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Skróty klawiszowe"),
    new translation_string(TR_CONFIG_TITLE, "Julius - konfiguracja"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Język:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(domyślny)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Skala wyświetlacza:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Skala kursora:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Zmiany interfejsu użytkownika"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Zmiany gry"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Odgrywaj film wprowadzający"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Dodatkowe informacje w panelu sterowania"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Płynne przewijanie"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Wyłącz przeciąganie mapy prawym przyciskiem"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Wyłącz przewijanie mapy na krawędzi okna"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Pokaż wybrany obszar przy oczyszczaniu terenu"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Pozwól na budowę kolejno każdej ze świątyń"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Pokaż zasięg przy budowie rezerwuarów, fontann i studni"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Pokaż rozmiar budowy przy przeciąganiu kursorem"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Podświetl legion przy najechaniu kursorem"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Włącz boczny panel wojskowy"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Napraw błąd z imigracją na najwyższym poziomie trudności"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Napraw 100-letnie duchy"),
    new translation_string(TR_HOTKEY_TITLE, "Julius - konfiguracja skrótów klawiszowych"),
    new translation_string(TR_HOTKEY_LABEL, "Skrót klawiszowy"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Alternatywny"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Strzałki kierunkowe"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Globalne skróty klawiszowe"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Miejskie skróty klawiszowe"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Doradcy"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Widoki"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Miejskie miejsca skoku"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Edytor"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Skróty klawiszowe budynków"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Góra"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Dół"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Lewo"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Prawo"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Przełącz pełny ekran"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Wycentruj okno"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Zmień rozmiar okna do 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Zmień rozmiar okna do 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Zmień rozmiar okna do 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Zapisz zrzut ekranu"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Zapisz zrzut ekranu miasta"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Sklonuj budynek pod kursorem"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Wczytaj plik"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Zapisz plik"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Zwiększ prędkość gry"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Zmniejsz prędkość gry"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Pauza"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Przełącz między legionami"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Obróć mapę w lewo"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Obróć mapę w prawo"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Doradca zatrudnienia"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Doradca legionów"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Doradca imperialny"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Doradca wyników"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Doradca handlowy"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Doradca populacji"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Doradca zdrowia"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Doradca edukacji"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Doradca rozrywki"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Doradca religijny"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Doradca finansowy"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Główny doradca"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Przełącz między widokami"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Pokaż widok wody"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Pokaż widok pożarów"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Pokaż widok zniszczenia"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Pokaż widok zbrodni"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Pokaż widok problemów"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Przejdź do punktu skoku 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Przejdź do punktu skoku 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Przejdź do punktu skoku 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Przejdź do punktu skoku 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Ustaw punkt skoku 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Ustaw punkt skoku 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Ustaw punkt skoku 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Ustaw punkt skoku 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Przełącz informacje o bitwach"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Wprowadź skrót"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Ta kombinacja klawiszowa już jest wyznaczona dla tej czynności:"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Klawisz już użyty"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Zapisano zrzut ekranu: "),
];
export function translation_polish(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
