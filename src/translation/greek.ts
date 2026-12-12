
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
    new translation_string(TR_NO_PATCH_TITLE, "Το patch 1.0.1.0 δεν είναι εγκατεστημένο"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Η εγκατεστημένη έκδοση του Caesar 3 δεν περιλαμβάνει το patch 1.0.1.0 Μπορείτε να κατεβάσετε το patch από εδώ:\n" + URL_PATCHES +"\nΣυνεχίζετε με δική σας ευθύνη."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Missing fonts"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Your Caesar 3 installation requires extra font files. You can download them for your language from:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Ο επεξεργαστής δεν έχει εγκατασταθεί"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Η εγκατάστασή σας στο Caesar 3 δεν περιέχει τα αρχεία του επεξεργαστή. Μπορείτε να τα κατεβάσετε από εδώ:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Μη έγκυρος γλωσσικός κατάλογος"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "Ο κατάλογος που επιλέξατε δεν περιέχει έγκυρο πακέτο γλωσσών. Ελέγξτε το αρχείο καταγραφής για σφάλματα."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Όλοι"),
    new translation_string(TR_BUTTON_OK, "ΟΚ"),
    new translation_string(TR_BUTTON_CANCEL, "Ακύρωση"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Επαναφορά προεπιλογών"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Πλήκτρα συντομεύσεων"),
    new translation_string(TR_CONFIG_TITLE, "Επιλογές διαμόρφωσης Julius"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Γλώσσα:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(προεπιλογή)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Κλίμακα απεικόνισης:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Κλίμακα κέρσορα:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Αλλαγές διεπαφής χρήστη"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Αλλαγές παιχνιδιού"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Αναπαραγωγή εισαγωγικών βίντεο"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Πρόσθετες πληροφορίες στον πίνακα ελέγχου"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Ενεργοποίηση ομαλής κύλισης"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Απενεργοποίηση κύλισης χάρτη στην άκρη του παραθύρου"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Απενεργοποίηση κύλισης με το δεξί κουμπί του ποντικιού"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Βελτίωση της οπτικής ανατροφοδότησης κατά την εκκαθάριση γης"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Δυνατότητα κατασκευής κάθε ναού διαδοχικά"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Εμφάνιση εύρους κατά την οικοδόμηση δεξαμενών, σιντριβανιών και πηγαδιών"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Εμφάνιση συρόμενου μεγέθους κατασκευής"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Επισήμανση λεγεώνας στο πέρασμα του κέρσορα"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Ενεργοποίηση πλευρικής στήλης στρατού"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Επιδιόρθωση σφάλματος μετανάστευσης στο πολύ δύσκολο επίπεδο"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Επιδιόρθωση φαντασμάτων 100 ετών"),
    new translation_string(TR_HOTKEY_TITLE, "Ρύθμιση πλήκτρων συντομεύσεων του Julius"),
    new translation_string(TR_HOTKEY_LABEL, "Πλήκτρα συντόμευσης"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Εναλλακτικά"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Πλήκτρα βέλους"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Γενικά πλήκτρα συντόμευσης"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Πλήκτρα συντομεύσεων πόλης"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Σύμβουλοι"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Επικαλύψεις"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Σελιδοδείκτες χάρτη πόλης"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Επεξεργαστής"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Πλήκτρα συντόμευσης κατασκευών"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Πάνω"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Κάτω"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Αριστερά"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Δεξιά"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Εναλλαγή πλήρους οθόνης"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Παράθυρο στο κέντρο"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Αλλαγή μεγέθους παραθύρου σε 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Αλλαγή μεγέθους παραθύρου σε 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Αλλαγή μεγέθους παραθύρου σε 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Αποθήκευση στιγμιότυπου οθόνης"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Αποθήκευση στιγμιoτύπου οθόνης ολόκληρης της πόλης"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Κλωνοποίηση κτιρίου κάτω από τον κέρσορα"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Φόρτωση αρχείου"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Αποθήκευση αρχείου"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Αύξηση ταχύτητας παιχνιδιού"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Μείωση ταχύτητας παιχνιδιού"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Εναλλαγή παύσης"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Περιοδεία στις λεγεώνες"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Περιστροφή χάρτη αριστερά"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Περιστροφή χάρτη δεξιά"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Σύμβουλος εργασίας"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Σύμβουλος στρατού"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Σύμβουλος Αυτοκράτορα"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Σύμβουλος αξιολογήσεων"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Σύμβουλος εμπορίου"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Σύμβουλος πληθυσμού"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Σύμβουλος υγείας"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Σύμβουλος εκπαίδευσης"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Σύμβουλος ψυχαγωγίας"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Σύμβουλος θρησκείας"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Σύμβουλος οικονομικών"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Επικεφαλής σύμβουλος"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Εναλλαγή τρέχουσας επικάλυψης"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Επικάλυψη νερού"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Επικάλυψη πυρκαγιάς"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Επικάλυψη ζημιών"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Επικάλυψη εγκλήματος"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Επικάλυψη προβλημάτων"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Μετάβαση στο σελιδοδείκτη 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Μετάβαση στο σελιδοδείκτη 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Μετάβαση στο σελιδοδείκτη 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Μετάβαση στο σελιδοδείκτη 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Ορισμός σελιδοδείκτη 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Ορισμός σελιδοδείκτη 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Ορισμός σελιδοδείκτη 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Ορισμός σελιδοδείκτη 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Εναλλαγή πληροφοριών μάχης"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Πατήστε το νέο πλήκτρο συντόμευσης"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Το πλήκτρο συντόμευσης έχει ήδη χρησιμοποιηθεί"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Αυτός ο συνδυασμός πλήκτρων έχει ήδη εκχωρηθεί στην ακόλουθη ενέργεια:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Το στιγμιότυπο οθόνης αποθηκεύτηκε: "),
];
export function translation_greek(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
