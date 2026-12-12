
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
    new translation_string(TR_NO_PATCH_TITLE, "Патч 1.0.1.0 не установлен"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Установленная версия игры не содержит патча 1.0.1.0.Вы можете скачать патч по следующему адресу:\n" + URL_PATCHES +"\nПродолжение работы без установки патча может вызвать сбои и ошибки!"),
    new translation_string(TR_MISSING_FONTS_TITLE, "Шрифты не найдены"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Для данной версии игры требуются дополнительные файлы шрифтов.Вы можете скачать файлы шрифтов для своей локализации по адресу:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Редактор не установлен"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Установленная версия игры не содержит файлов редактора карт.Вы можете скачать файлы редактора по адресу:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Ошибка пути к локализации"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "Выбранная папка не содержит необходимых файлов локализации.Для просмотра ошибок обратитесь к log-файлу."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Все"),
    new translation_string(TR_BUTTON_OK, "Да"),
    new translation_string(TR_BUTTON_CANCEL, "Отмена"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Все по умолчанию"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Горячие клавиши"),
    new translation_string(TR_CONFIG_TITLE, "Настройки Julius"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Язык:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(по умолчанию)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Размер экрана:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Размер курсора:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Настройки интерфейса"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Настройки геймплея"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Воспроизводить вступительные видео"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Дополнительная информация на контрольной панели"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Включить плавный скроллинг"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Откл. перемещение по карте при движении за край дисплея"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Откл. перемещение по карте по клику правой кнопкой"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Улучшить граф. эффект при очистке территории"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Постройка храмов в циклической последовательности"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Зона покрытия при постройке резервуаров, колодцев и фонтанов"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Показывать область при групповой стройке зданий"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Подсвечивать легион под курсором"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Отображать боковую панель армии"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Исправить баг иммиграции в режиме \"Очень сложный\""),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Исправить баг 100-летних жителей"),
    new translation_string(TR_HOTKEY_TITLE, "Горячие клавиши Julius"),
    new translation_string(TR_HOTKEY_LABEL, "Горячие клавиши"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Альтернативные"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Клавиши стрелок"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Общие"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "В режиме города"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Советники"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Слои"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Точки на карте города"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Редактор карт"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Клавиши постройки зданий"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Вверх"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Вниз"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Влево"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Вправо"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "На весь экран/оконный режим"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Окно по центру"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Изменить размер на 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Изменить размер на 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Изменить размер на 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Скриншот видимого"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Скриншот всего города"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Клонировать здание под курсором"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Загрузить"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Сохранить"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Увеличить скорость игры"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Уменьшить скорость игры"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Пауза/продолжить"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Перейти к след. легиону"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Поворот карты влево"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Повернуть карту вправо"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Труд"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Оборона"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Империя"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Рейтинги"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Торговля"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Население"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Здоровье"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Образование"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Развлечения"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Религия"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Финансы"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Главный советник"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Вкл./выкл. слой"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Слой водоснабжения"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Слой опасности пожара"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Слой опасности разрушения"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Слой опасности преступлений"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Слой проблем"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Перейти к точке 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Перейти к точке 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Перейти к точке 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Перейти к точке 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Установить точку 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Установить точку 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Установить точку 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Установить точку 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Вкл./выкл. инфо о битвах"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Новая клавиша"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Горячая клавиша уже назначена"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Эта комбинация клавиш уже назначена на следующее действие:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Скриншот сохранен: "),
];
export function translation_russian(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
