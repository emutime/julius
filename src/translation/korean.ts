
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
    new translation_string(TR_NO_PATCH_TITLE, "1.0.1.0 패치가 설치되지 않음"),
    new translation_string(TR_NO_PATCH_MESSAGE, "현재 설치된 시저 3는 1.0.1.0 패치를 포함하고 있지 않습니다. 패치는 이곳에서 다운로드하실 수 있습니다. \n" + URL_PATCHES +"\n패치 없이 진행하는 데 따른 문제는 본인 책임입니다."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Missing fonts"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Your Caesar 3 installation requires extra font files. You can download them for your language from:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "편집기가 설치되지 않음"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "현재 설치된 시저 3는 편집기 파일을 포함하고 있지 않습니다. 편집기는 이곳에서 다운로드하실 수 있습니다. \n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "잘못된 언어 디렉터리"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "현재 선택된 디렉터리는 사용 가능한 언어 팩을 포함하고 있지 않습니다. 기록에서 오류를 확인해 주세요."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "모두"),
    new translation_string(TR_BUTTON_OK, "확인"),
    new translation_string(TR_BUTTON_CANCEL, "취소"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "기본값으로 초기화"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "단축키 설정"),
    new translation_string(TR_CONFIG_TITLE, "Julius 설정 옵션"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "언어:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(기본)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "화면 배율:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "커서 배율:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "사용자 인터페이스 변경"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "게임플레이 변경"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "시작 영상 재생"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "게임 제어판에 추가 정보 표시"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "부드러운 화면이동 가능"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "창 가장자리 화면이동 끄기"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "오른 클릭 드래그 화면이동 끄기"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "지형 평탄화 시 시각적 표현 향상"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "각각의 신전을 연속으로 설치 가능"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "저수조, 분수와 우물 설치 시 범위 표시"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "드래그 건설 시 전체 크기 표시"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "커서가 올라간 군단 강조"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "군단 제어판 표시"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "매우 어려움 난이도 이주 문제 수정"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "100세 이상 고령 주민 문제 수정"),
    new translation_string(TR_HOTKEY_TITLE, "Julius 단축키 설정"),
    new translation_string(TR_HOTKEY_LABEL, "단축키"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "대체"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "화살표키"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "전역 단축키"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "도시 단축키"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "자문관"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "맵보기"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "도시 맵 즉시 이동"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "편집기"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "건설 단축키"),
    new translation_string(TR_HOTKEY_ARROW_UP, "위"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "아래"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "왼쪽"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "오른쪽"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "전체화면 전환"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "창을 화면 가운데로"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "창 크기 640x480으로 변경"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "창 크기 800x600으로 변경"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "창 크기 1024x768로 변경"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "스크린샷 저장"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "도시 전체 스크린샷 저장"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "커서 아래에 있는 건물 복제"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "파일 불러오기"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "파일 저장하기"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "게임 속도 증가"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "게임 속도 감소"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "일시 정지 전환"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "군단 돌아가며 보기"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "시계 반대 방향으로 맵 회전"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "시계 방향으로 맵 회전"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "노동 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "군단 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "황제 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "등급 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "무역 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "인구 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "보건 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "교육 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "오락 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "종교 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "재정 자문관"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "수석 자문관"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "현재 맵보기 전환"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "물공급 맵보기 전환"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "화재 맵보기 전환"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "손상 맵보기 전환"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "범죄 맵보기 전환"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "문제 맵보기 전환"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "1지점으로 이동"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "2지점으로 이동"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "3지점으로 이동"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "4지점으로 이동"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "1지점 설정"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "2지점 설정"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "3지점 설정"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "4지점 설정"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "전투 정보 전환"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "새 단축키 입력"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "단축키가 이미 사용 중"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "해당 키 조합은 이미 다음의 행동에 할당되어 있습니다:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "스크린샷이 저장되었습니다: "),
];
export function translation_korean(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
