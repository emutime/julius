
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
    new translation_string(TR_NO_PATCH_TITLE, "Patch 1.0.1.0 ist nicht installiert"),
    new translation_string(TR_NO_PATCH_MESSAGE, "Deine Caesar 3 Installation wurde noch nicht auf Version 1.0.1.0 aktualisiert. Der Patch kann hier heruntergeladen werden:\n" + URL_PATCHES +"\nFortfahren auf eigene Gefahr."),
    new translation_string(TR_MISSING_FONTS_TITLE, "Schriftarten fehlen"),
    new translation_string(TR_MISSING_FONTS_MESSAGE, "Deine Caesar 3 Installation benötigt zusätzliche Schriftarten. Du kannst Schriftarten für deine Sprache hier herunterladen:\n" + URL_PATCHES),
    new translation_string(TR_NO_EDITOR_TITLE, "Editor nicht installiert"),
    new translation_string(TR_NO_EDITOR_MESSAGE, "Deiner Caesar 3 Installation fehlen die Dateien für den Editor. Du kannst die fehlenden Dateien hier herunterladen:\n" + URL_EDITOR),
    new translation_string(TR_INVALID_LANGUAGE_TITLE, "Ungültiges Sprachverzeichnis"),
    new translation_string(TR_INVALID_LANGUAGE_MESSAGE, "Das gewählte Verzeichnis enthält kein gültiges Sprachpaket. Bitte überprüfe das Protokoll auf Fehler."),
    new translation_string(TR_BUILD_ALL_TEMPLES, "Alle"),
    new translation_string(TR_BUTTON_OK, "OK"),
    new translation_string(TR_BUTTON_CANCEL, "Abbrechen"),
    new translation_string(TR_BUTTON_RESET_DEFAULTS, "Zurücksetzen"),
    new translation_string(TR_BUTTON_CONFIGURE_HOTKEYS, "Tastenkombinationen"),
    new translation_string(TR_CONFIG_TITLE, "Julius Einstellungen"),
    new translation_string(TR_CONFIG_LANGUAGE_LABEL, "Sprache:"),
    new translation_string(TR_CONFIG_LANGUAGE_DEFAULT, "(Standard)"),
    new translation_string(TR_CONFIG_DISPLAY_SCALE, "Skalierung der Anzeige:"),
    new translation_string(TR_CONFIG_CURSOR_SCALE, "Skalierung des Mauszeigers:"),
    new translation_string(TR_CONFIG_HEADER_UI_CHANGES, "Benutzeroberfläche"),
    new translation_string(TR_CONFIG_HEADER_GAMEPLAY_CHANGES, "Spielablauf"),
    new translation_string(TR_CONFIG_SHOW_INTRO_VIDEO, "Intro-Videos abspielen"),
    new translation_string(TR_CONFIG_SIDEBAR_INFO, "Zusätzliche Informationen am rechten Bildschirmrand anzeigen"),
    new translation_string(TR_CONFIG_SMOOTH_SCROLLING, "Sanftes Scrollen aktivieren"),
    new translation_string(TR_CONFIG_DISABLE_MOUSE_EDGE_SCROLLING, "Verschieben der Karte am Fensterrand deaktivieren"),
    new translation_string(TR_CONFIG_DISABLE_RIGHT_CLICK_MAP_DRAG, "Verschieben der Karte mit der rechten Maustaste deaktivieren"),
    new translation_string(TR_CONFIG_VISUAL_FEEDBACK_ON_DELETE, "Das visuelle Feedback beim Planieren verbessern"),
    new translation_string(TR_CONFIG_ALLOW_CYCLING_TEMPLES, "Erlaube alle Tempel nacheinander zu bauen"),
    new translation_string(TR_CONFIG_SHOW_WATER_STRUCTURE_RANGE, "Zeige Reichweite beim Bauen von Reservoirs und Brunnen"),
    new translation_string(TR_CONFIG_SHOW_CONSTRUCTION_SIZE, "Zeige Konstruktionsgröße beim Bauen"),
    new translation_string(TR_CONFIG_HIGHLIGHT_LEGIONS, "Hebe Soldaten bei Berührung mit der Maus hervor"),
    new translation_string(TR_CONFIG_SHOW_MILITARY_SIDEBAR, "Zeige Legionen am rechten Bildschirmrand"),
    new translation_string(TR_CONFIG_FIX_IMMIGRATION_BUG, "Behebe Immigrationsfehler auf 'Sehr schwierig'"),
    new translation_string(TR_CONFIG_FIX_100_YEAR_GHOSTS, "Behebe '100 Jahre alte Geister'"),
    new translation_string(TR_HOTKEY_TITLE, "Julius Tastenkombinationen einstellen"),
    new translation_string(TR_HOTKEY_LABEL, "Tastenkombination"),
    new translation_string(TR_HOTKEY_ALTERNATIVE_LABEL, "Alternativ"),
    new translation_string(TR_HOTKEY_HEADER_ARROWS, "Richtungstasten"),
    new translation_string(TR_HOTKEY_HEADER_GLOBAL, "Globale Tastenkombinationen"),
    new translation_string(TR_HOTKEY_HEADER_CITY, "Stadt"),
    new translation_string(TR_HOTKEY_HEADER_ADVISORS, "Berater"),
    new translation_string(TR_HOTKEY_HEADER_OVERLAYS, "Spezialkarten"),
    new translation_string(TR_HOTKEY_HEADER_BOOKMARKS, "Lesezeichen für Stadtkarten"),
    new translation_string(TR_HOTKEY_HEADER_EDITOR, "Editor"),
    new translation_string(TR_HOTKEY_HEADER_BUILD, "Tastenkombinationen zum Bauen"),
    new translation_string(TR_HOTKEY_ARROW_UP, "Hoch"),
    new translation_string(TR_HOTKEY_ARROW_DOWN, "Runter"),
    new translation_string(TR_HOTKEY_ARROW_LEFT, "Links"),
    new translation_string(TR_HOTKEY_ARROW_RIGHT, "Rechts"),
    new translation_string(TR_HOTKEY_TOGGLE_FULLSCREEN, "Vollbild ein-/ausschalten"),
    new translation_string(TR_HOTKEY_CENTER_WINDOW, "Fenster zentrieren"),
    new translation_string(TR_HOTKEY_RESIZE_TO_640, "Fenstergröße: 640x480"),
    new translation_string(TR_HOTKEY_RESIZE_TO_800, "Fenstergröße: 800x600"),
    new translation_string(TR_HOTKEY_RESIZE_TO_1024, "Fenstergröße: 1024x768"),
    new translation_string(TR_HOTKEY_SAVE_SCREENSHOT, "Screenshot speichern"),
    new translation_string(TR_HOTKEY_SAVE_CITY_SCREENSHOT, "Stadtweiten Screenshot sp."),
    new translation_string(TR_HOTKEY_BUILD_CLONE, "Gebäude am Mauszeiger klonen"),
    new translation_string(TR_HOTKEY_LOAD_FILE, "Datei laden"),
    new translation_string(TR_HOTKEY_SAVE_FILE, "Datei speichern"),
    new translation_string(TR_HOTKEY_INCREASE_GAME_SPEED, "Spielgeschwindigkeit erhöhen"),
    new translation_string(TR_HOTKEY_DECREASE_GAME_SPEED, "Spielgeschwindigkeit reduzieren"),
    new translation_string(TR_HOTKEY_TOGGLE_PAUSE, "Spiel pausieren"),
    new translation_string(TR_HOTKEY_CYCLE_LEGION, "Durch Legionen schalten"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_LEFT, "Karte nach links drehen"),
    new translation_string(TR_HOTKEY_ROTATE_MAP_RIGHT, "Karte nach rechts drehen"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_LABOR, "Arbeitsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_MILITARY, "Militärberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_IMPERIAL, "Imperiumsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RATINGS, "Wertungsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_TRADE, "Handelsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_POPULATION, "Bevölkerungsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_HEALTH, "Gesundheitsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_EDUCATION, "Bildungsbearter"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_ENTERTAINMENT, "Unterhaltungsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_RELIGION, "Religionsberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_FINANCIAL, "Finanzberater"),
    new translation_string(TR_HOTKEY_SHOW_ADVISOR_CHIEF, "Hauptberater"),
    new translation_string(TR_HOTKEY_TOGGLE_OVERLAY, "Akt. Spezialkarte umschalten"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_WATER, "Wasserkarte"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_FIRE, "Feuerkarte"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_DAMAGE, "Schadenskarte"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_CRIME, "Kriminalitätskarte"),
    new translation_string(TR_HOTKEY_SHOW_OVERLAY_PROBLEMS, "Problemkarte"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_1, "Gehe zu Lesezeichen 1"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_2, "Gehe zu Lesezeichen 2"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_3, "Gehe zu Lesezeichen 3"),
    new translation_string(TR_HOTKEY_GO_TO_BOOKMARK_4, "Gehe zu Lesezeichen 4"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_1, "Setze Lesezeichen 1"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_2, "Setze Lesezeichen 2"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_3, "Setze Lesezeichen 3"),
    new translation_string(TR_HOTKEY_SET_BOOKMARK_4, "Setze Lesezeichen 4"),
    new translation_string(TR_HOTKEY_EDITOR_TOGGLE_BATTLE_INFO, "Kampfinfos ein-/ausblenden"),
    new translation_string(TR_HOTKEY_EDIT_TITLE, "Neue Tastenkombination"),
    new translation_string(TR_HOTKEY_DUPLICATE_TITLE, "Tastenkombination bereits in Verwendung"),
    new translation_string(TR_HOTKEY_DUPLICATE_MESSAGE, "Diese Tastenkombination ist bereits folgender Aktion zugewiesen:"),
    new translation_string(TR_WARNING_SCREENSHOT_SAVED, "Screenshot gespeichert: "),
];
export function translation_german(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
