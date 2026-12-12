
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
    new translation_string(TR_NO_PATCH_TITLE, "Parche 1.0.1.0 no instalado"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Tu instalación de Caesar 3 no tiene el parche 1.0.1.0 instalado. Puedes descargar el parche en:\n" + URL_PATCHES +"\nContinúa bajo tu propio riesgo."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Faltan fuentes"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Tu instalación de Caesar 3 requiere archivos de fuente adicionales. Puedes descargar las fuentes requeridas para tu idioma en:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Editor no instalado"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Tu instalación de Caesar 3 no contiene los archivos del editor. Puedes descargar los archivos requeridos en:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Directorio de idioma inválido"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "El directorio que has seleccionado no contiene un paquete de idioma válido. Por favor, comprueba el registro de errores."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Todos"),
    new translation_string(TR_BUTTON_OK, "Aceptar"),
    new translation_string(TR_BUTTON_CANCEL, "Cancelar"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Por defecto"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Atajos"),
    new translation_string(TR_CONFIG_TITLE, "Opciones de configuración de Julius"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Idioma:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(Por defecto)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Escala del monitor:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Tamaño del cursor:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Cambios en la interfaz"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Cambios en el juego"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Reproducir vídeos al inicio"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Mostrar información adicional en el panel de control"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Activar desplazamiento suave del mapa"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Desactivar desplazamiento en el borde de la ventana"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Desactivar clic derecho para desplazar el mapa"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Mejorar la retroalimentación visual al limpiar terreno"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Permitir construcción secuencial de templos"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Mostrar área cubierta por depósitos, fuentes y pozos al construir"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Mostrar medidas de construcción al arrastrar"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Resaltar legión bajo el cursor"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Activar barra militar lateral"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Corregir bug impidiendo inmigración en Muy Difícil"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Corregir bug creando fantasmas con 100 años"),
    new translation_string(TR_HOTKEY_TITLE, "Configuración de atajos de teclado de Julius"),
    new translation_string(TR_HOTKEY_LABEL, "Principal"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Secundario"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Teclas de dirección"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Atajos globales"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Atajos de la ciudad"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Asesores"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Capas"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Atajos de mapa"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Editor"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Atajos de construcción"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Arriba"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Abajo"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Izquierda"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Derecha"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Activar pantalla completa"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Centrar pantalla"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Redimensionar a 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Redimensionar a 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Redimensionar a 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Capturar pantalla"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Capturar ciudad completa"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Clonar edificio bajo el cursor"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Cargar partida"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Guardar partida"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Subir velocidad de juego"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Bajar velocidad de juego"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Activar pausa"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Alternar entre legiones"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Rotar mapa a la izquierda"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Rotar mapa a la derecha"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Asesor laboral"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Asesor militar"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Asesor imperial"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Asesor de puntuación"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Asesor de comercio"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Asesor de población"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Asesor de sanidad"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Asesor de educación"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Asesor de entretenimiento"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Asesor de religión"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Asesor de finanzas"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Asesor jefe"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Capa actual"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Capa de agua"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Capa de riesgo de fuego"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Capa de riesgo de daño"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Capa de criminalidad"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Capa de problemas"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Ir a atajo de mapa 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Ir a atajo de mapa 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Ir a atajo de mapa 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Ir a atajo de mapa 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Definir atajo de mapa 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Definir atajo de mapa 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Definir atajo de mapa 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Definir atajo de mapa 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Activar información de batalla"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Presiona la nueva tecla"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Atajo actualmente en uso"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Esta combinación de teclas está actualmente en uso por la siguiente acción:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Captura de pantalla guardada: "),
];
export function translation_spanish(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
