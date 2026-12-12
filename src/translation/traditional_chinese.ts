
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
    new translation_string(TR_NO_PATCH_TITLE, "未安裝1.0.1.0補丁"),
    new translation_string(TR_NO_PATCH_MESSAGE, "《凱撒大帝3》未安裝1.0.1.0補丁。補丁下載連結:\n" + URL_PATCHES +"\n繼續遊戲風險自擔。"),
    new translation_string(TR_MISSING_FONTS_TITLE, "缺失字體"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "《凱撒大帝3》需要額外字體檔。語言包下載連結:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "未安裝地圖編輯器"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "《凱撒大帝3》未檢測到地圖編輯器檔。地圖編輯器下載連結:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "語言包路徑無效"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "指定路徑未檢測到有效語言包。請檢視日志查看錯誤。"),
    new translation_string(TR_BUILD_ALL_TEMPLES, "全部"),
    new translation_string(TR_BUTTON_OK, "確定"),
    new translation_string(TR_BUTTON_CANCEL, "取消"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "重置默認"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "熱鍵綁定"),
    new translation_string(TR_CONFIG_TITLE, "Julius 遊戲配置"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "語言包:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "默認"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "顯示比例:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "滑鼠比例:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "使用者介面更變"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "遊戲內容更變"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "播放啓動動畫"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "控制台更多資訊"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "平滑視角滾動"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "禁用螢幕邊緣滾動地圖"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "禁用右鍵拖動地圖"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "優化清理土地視覺回饋"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "允許連續建造每種神廟"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "建造時顯示貯水池水泉及水井覆蓋範圍"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "顯示拖動建設大小"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "滑鼠懸停時高亮軍團"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "顯示軍隊資訊側欄"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "修復非常困難不來人BUG"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "修復人口百歲仍占房BUG"),
    new translation_string(TR_HOTKEY_TITLE, "Julius 熱鍵綁定"),
    new translation_string(TR_HOTKEY_LABEL, "熱鍵"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "可替代鍵"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "方向鍵"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "全域熱鍵"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "城市熱鍵"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "顧問"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "覆層"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "城市地圖視角標簽"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "編輯器"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "建造熱鍵"),
    new translation_string(TR_HOTKEY_ARROW_UP, "上"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "下"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "左"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "右"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "全屏切換"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "中心視窗化"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "重置解析度至640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "重置解析度至800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "重置解析度至1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "保存截圖"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "保存城市全景截圖"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "克隆滑鼠下的建築"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "載入文件"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "保存檔"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "加快遊戲速度"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "減慢遊戲速度"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "暫停切換"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "切換各軍團所在視角"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "順時針旋轉地圖視角"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "逆時針旋轉地圖視角"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "勞工顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "軍事顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "皇帝顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "評比顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "貿易顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "人口顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "健康顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "教育顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "娛樂顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "宗教顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "財政顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "首席顧問"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "當前覆層視角切換"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "顯示供水覆層"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "顯示火災覆層"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "顯示損壞覆層"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "顯示犯罪覆層"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "顯示問題覆層"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "前往視角標簽 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "前往視角標簽 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "前往視角標簽 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "前往視角標簽 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "設定視角標簽 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "設定視角標簽 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "設定視角標簽 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "設定視角標簽 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "戰鬥資訊切換"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "按下新熱鍵"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "熱鍵已佔用"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "該鍵位已設定為以下功能:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "截圖已保存: "),
];
export function translation_traditional_chinese(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
