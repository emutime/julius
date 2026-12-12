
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
    new translation_string(TR_NO_PATCH_TITLE, "パッチ 1.0.1.0が適用されていません"),
    new translation_string(TR_NO_PATCH_MESSAGE, "インストールされているCaesar 3にパッチ1.0.1.0が適用されていません。 パッチはこちらからダウンロードできます:\n" + URL_PATCHES +"\n続行される場合は自己責任でお願いします。"),
    new translation_string(TR_MISSING_FONTS_TITLE, "Missing fonts"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Your Caesar 3 installation requires extra font files. You can download them for your language from:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "エディターがありません"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "インストールされているCaesar 3にエディターファイルがありません。 ファイルはこちらからダウンロードできます:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "不正な言語ディレクトリ"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "選択されたディレクトリには有効な言語パックがありません。 ログでエラー詳細をご確認ください。"),
    new translation_string(TR_BUILD_ALL_TEMPLES, "すべて"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "キャンセル"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "デフォルトに戻す"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "ホットキーを変更"),
    new translation_string(TR_CONFIG_TITLE, "Julius コンフィグ設定"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "言語:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(デフォルト)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "画面スケール:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "カーソルスケール:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "UI設定"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "ゲームプレイ設定"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "イントロビデオを再生"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "コントロールパネルに追加情報を表示"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "スムーズなスクロールを有効化"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "画面端へカーソル移動時のスクロールを無効化"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "右クリックによるマップのドラッグを無効化"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "整地時のビジュアル演出を改善"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "神殿の連続建設を許可"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "貯水場、噴水、井戸の建築時に範囲を表示"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "ドラッグ可能な建設サイズを表示"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "カーソルを合わせた軍団をハイライト"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "軍事サイドバーを有効化"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "「とても難しい」難易度の移民バグを修正"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "100歳の幽霊バグを修正"),
    new translation_string(TR_HOTKEY_TITLE, "Julius ホットキー設定"),
    new translation_string(TR_HOTKEY_LABEL, "ホットキーを変更"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "代替"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "矢印キー"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "グローバルホットキー"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "都市ホットキー"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "顧問"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "オーバーレイ"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "都市マップのブックマーク"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "エディターがありません"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "建設ホットキー"),
    new translation_string(TR_HOTKEY_ARROW_UP, "上"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "下"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "左"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "右"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "フルスクリーン切替"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "ウィンドウを中央へ移動"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "ウィンドウを640x480にリサイズ"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "ウィンドウを800x600にリサイズ"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "ウィンドウを1024x768にリサイズ"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "スクリーンショットを保存"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "都市全体図のｽｸﾘｰﾝｼｮｯﾄを保存"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "カーソル下の施設をクローン"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "ファイルをロード"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "ファイルをセーブ"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "ゲーム速度を上げる"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "ゲーム速度を下げる"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "ポーズ切替"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "軍団をサイクル選択"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "マップを左回転"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "マップを右回転"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "労働顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "軍事顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "皇帝顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "レーティング顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "交易顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "人口顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "健康顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "教育顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "娯楽顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "宗教顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "財務顧問"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "主任顧問"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "現在のオーバーレイを切替"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "水のオーバーレイを表示"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "火のオーバーレイを表示"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "ダメージオーバーレイ"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "犯罪オーバーレイ"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "問題オーバーレイ"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "ブックマーク1へ移動"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "ブックマーク2へ移動"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "ブックマーク3へ移動"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "ブックマーク4へ移動"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "ブックマーク1を設定"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "ブックマーク2を設定"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "ブックマーク3を設定"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "ブックマーク4を設定"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "戦闘情報の切替"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "新しいホットキーを押してください"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "ホットキーは使用中です"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "このキー操作は次の操作に割り当てられています:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "保存したスクリーンショット： "),
];
export function translation_japanese(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
