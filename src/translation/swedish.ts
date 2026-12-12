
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
    new translation_string(TR_NO_PATCH_TITLE, "Uppdatering 1.0.1.0 inte installerad"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Din Caesar 3-installation har inte uppdatering 1.0.1.0 installerad. Du kan ladda ner installationen från:\n" + URL_PATCHES +"\nFortsätt på egen risk."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Saknade typsnitt"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Din Caesar 3-installation behöver extra typsnittsfiler. Du kan ladda ner dem för ditt språk från:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Redigeringsverktyg inte installerade"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Din Caesar 3-installation saknar redigeringsfilerna. Du kan ladda ner dom från:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Ogiltig språkmapp"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "Den valda mappen innehåller inte ett giltigt språkpaket. Kolla i loggen efter fel."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Alla"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "Avbryt"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Återställ förval"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Kortkommando"),
    new translation_string(TR_CONFIG_TITLE, "Julius konfigurationer"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Språk:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(förval)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Bildskärmsskala:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Markörskala:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Användargränssnittsändringar"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Spelinställningar"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Visa inledningsfilmer"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Extra information i kontrollpanelen"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Mjuk skrollning"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Stäng av förflyttning av kartan vid fönstrets kanter"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Inaktivera att högerklick drar kartan"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Öka visuell återkoppling vid rensning av land"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Tillåt att bygga varje tempel i följd"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Visa räckvidd vid bygge av reservoarer, fontäner och brunnar"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Visa dragbar byggnadsstorlek"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Framhäv legion när muspekaren är över den"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Använd militärsidopanelen"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Fixa invandringsproblem med svårighetsgraden Väldigt Svårt"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Fixa 100-års spöken"),
    new translation_string(TR_HOTKEY_TITLE, "Julius kortkommandon"),
    new translation_string(TR_HOTKEY_LABEL, "Kortkommando"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Alternativ"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Piltangenter"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Globala kortkommandon"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Stadskortkommandon"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Rådgivare"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Översikt"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Stadskartebokmärken"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Redigeringsverktyg"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Byggnadskortkommandon"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Upp"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Ner"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Vänster"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Höger"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Fullskärm"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Centrera fönster"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Sätt fönster till 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Sätt fönster till 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Sätt fönster till 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Spara skärmdump"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Spara staden som skärmdump"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Klona byggnad under pekaren"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Öppna fil"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Spara fil"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Öka spelhastighet"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Minska spelhastighet"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Pausa"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Växla mellan legioner"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Rotera kartan vänster"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Rotera kartan höger"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Arbetarrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Militärrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Imperierådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Ställningsrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Handelsrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Befolkningsrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Hälsorådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Utbildningsrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Nöjesrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Religionsrådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Ekonomirådgivare"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Huvudrådgivare"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Slå på/av nuvarande översikt"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Vattenöversikt"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Eldöversikt"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Skadeöversikt"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Brottsöversikt"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Problemöversikt"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Gå till bokmärke 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Gå till bokmärke 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Gå till bokmärke 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Gå till bokmärke 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Sätt bokmärke 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Sätt bokmärke 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Sätt bokmärke 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Sätt bokmärke 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Slå på/av stridsinformation"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Nytt kortkommando"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Kortkommando används redan"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Den här knappkombinationen används redan till följande:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Skärmdumpen sparad: "),
];
export function translation_swedish(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
