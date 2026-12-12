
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
    new translation_string(TR_NO_PATCH_TITLE, "Atualização 1.0.1.0 não instalada"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Sua versão de Caesar III não tem a atualização 1.0.1.0 instalada. Você pode baixar a atualização em:\n" + URL_PATCHES +"\nContinue por seu próprio risco."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Fontes faltando"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Sua instalação de Caesar III precisa de outros arquivos de fontes. Você pode baixá-las para seu idioma em:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Editor não instalado"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Sua versão de Caesar III não possui os arquivos do Editor de Mapas. Você pode baixá-lo em:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Pasta de idioma inválida"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "A pasta selecionada não contém um pacote de idioma válido. Verifique o arquivo de registro para ver os erros"),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Tudo"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "Cancelar"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Redefinir padrões"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Configurar atalhos"),
    new translation_string(TR_CONFIG_TITLE, "Opções de Configurações do Julius"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Idioma:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(padrão)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Escala de exibição:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Escala do cursor:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Mudanças de interface"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Mudanças de jogabilidade"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Tocar vídeos de abertura"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Informação extra no painel de controle"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Ativar rolagem suave"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Desativar rolagem do mapa no limite da tela"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Desativar rolagem do mapa com botão direito do mouse"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Ativar indicador visual ao limpar o terreno"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Permitir construir cada templo em sequência"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Mostrar alcance ao construir reservatórios, fontes e poços"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Mostrar o tamanho da construção ao arrastar"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Realçar legiões focadas pelo mouse"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Mostrar barra lateral militar"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Consertar falha durante a imigração na dificuldade máxima"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Consertar falha dos 'fantasmas' de 100 anos"),
    new translation_string(TR_HOTKEY_TITLE, "Configurações de teclas de atalho do Julius"),
    new translation_string(TR_HOTKEY_LABEL, "Tecla de atalho"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Alternativa"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Teclas de seta"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Atalhos gerais"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Atalhos da cidade"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Conselheiros"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Mapa específicos"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Pontos de referência"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Editor"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Atalhos de construção"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Cima"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Baixo"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Esquerda"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Direita"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Tela Cheia"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Centralizar"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Redimensionar para 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Redimensionar para 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Redimensionar para 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Capturar tela"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Capturar imagem de cidade"),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Clonar construção sob o cursor"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Carregar jogo"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Salvar jogo"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Aumentar velocidade do jogo"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Reduzir velocidade do jogo"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Dar pausa"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Circular por legiões"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Girar no sentido anti-horário"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Girar no sentido horário"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Trabalho"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Militar"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Imperial"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Índices"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Comércio Exterior"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "População"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Saúde"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Educação"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Entretenimento"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Religião"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Finanças"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Conselheiro Chefe"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Alternar Mapa Atual/Padrão"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Mapa de Água"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Mapa de Fogo"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Mapa de Avarias"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Mapa de Criminalidade"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Mapa de Problemas"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Ir para marcador 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Ir para marcador 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Ir para marcador 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Ir para marcador 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Definir marcador 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Definir marcador 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Definir marcador 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Definir marcador 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Mostrar informações de batalha"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Nova tecla de atalho"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Atalho já utilizado"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Esta combinação de teclas já está designada para a seguinte ação:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Captura de tela salva: "),
];
export function translation_portuguese(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
