/* ========================================================================= */
/* UI / EDITOR.JS                                                           */
/* Setup Monaco Editor menggantikan <textarea> polos di versi MVP.         */
/* Menyediakan Syntax Highlight, Line Number, Auto Indent, Auto Complete,  */
/* dan tema terang senada dengan warna amber/cream game (bukan dark mode). */
/* ========================================================================= */
import * as monaco from 'monaco-editor';
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';

// Monaco butuh Web Worker untuk fitur bahasa (tokenizing, dsb). Karena kita
// hanya memakai bahasa dasar (python/javascript/dst tanpa language service
// server), satu worker generik ini sudah cukup untuk semua bahasa yang
// didukung di halaman Pengaturan.
self.MonacoEnvironment = {
    getWorker() {
        return new editorWorker();
    }
};

// Memetakan value radio button "Bahasa Koding" ke id bahasa Monaco.
const LANGUAGE_MAP = {
    python: 'python',
    javascript: 'javascript',
    java: 'java',
    cpp: 'cpp'
};

// Autocomplete Removed (v2.1) - Commands are now managed in src/game/commands.js

// Tema kustom terang, senada dengan palet amber/cream panel-inner & input-box
// di style.css (bukan vs-dark bawaan Monaco).
monaco.editor.defineTheme('labyrinthLight', {
    base: 'vs',
    inherit: true,
    rules: [
        { token: 'comment', foreground: '92400e', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'b45309', fontStyle: 'bold' },
        { token: 'string', foreground: '15803d' },
        { token: 'number', foreground: 'b91c1c' },
        { token: 'identifier', foreground: '78350f' }
    ],
    colors: {
        'editor.background': '#fff7d6',
        'editor.foreground': '#78350f',
        'editor.lineHighlightBackground': '#fde68a80',
        'editor.lineHighlightBorder': '#00000000',
        'editorLineNumber.foreground': '#d97706',
        'editorLineNumber.activeForeground': '#92400e',
        'editorCursor.foreground': '#b45309',
        'editor.selectionBackground': '#fbbf2466',
        'editorIndentGuide.background': '#f3d38a',
        'editorIndentGuide.activeBackground': '#d97706',
        'editorGutter.background': '#fef3c7',
        'editorWidget.background': '#fef3c7',
        'editorWidget.border': '#f59e0b',
        'editorSuggestWidget.background': '#fff7d6',
        'editorSuggestWidget.foreground': '#78350f',
        'editorSuggestWidget.border': '#f59e0b',
        'editorSuggestWidget.selectedBackground': '#fde68a',
        'editorSuggestWidget.selectedForeground': '#78350f',
        'editorSuggestWidget.highlightForeground': '#b45309',
        'editorSuggestWidget.focusHighlightForeground': '#92400e'
    }
});

let editorInstance = null;


/**
 * Membuat instance Monaco Editor di dalam elemen container yang diberikan.
 * @param {string} containerId - id elemen DOM tempat editor dirender.
 * @param {string} initialValue - kode awal (starterCode level pertama).
 * @param {string} [initialLanguage='python']
 * @returns {monaco.editor.IStandaloneCodeEditor}
 */
export function createEditor(containerId, initialValue, initialLanguage = 'python') {
    const container = document.getElementById(containerId);

    editorInstance = monaco.editor.create(container, {
        value: initialValue,
        language: LANGUAGE_MAP[initialLanguage] || 'python',
        theme: 'labyrinthLight',
        fontSize: 13,
        fontFamily: "'Courier New', Courier, monospace",
        fontWeight: 'bold',
        minimap: { enabled: false },
        automaticLayout: true,
        scrollBeyondLastLine: false,
        renderLineHighlight: 'all',
        tabSize: 4,
        wordWrap: 'on',
        fixedOverflowWidgets: true,
        suggest: {
            showIcons: false,
            showStatusBar: false
        },
        quickSuggestions: false,
        suggestOnTriggerCharacters: false,
        acceptSuggestionOnEnter: 'off',
        tabCompletion: 'off',
        wordBasedSuggestions: 'off'
    });

    return editorInstance;
}

/** Mengambil seluruh isi kode dari editor. */
export function getEditorValue() {
    return editorInstance ? editorInstance.getValue() : '';
}

/** Mengganti seluruh isi kode di editor (dipakai saat pindah/reset level). */
export function setEditorValue(value) {
    if (editorInstance) editorInstance.setValue(value);
}

/** Mengganti bahasa syntax highlighting sesuai pilihan di halaman Pengaturan. */
export function setEditorLanguage(language) {
    if (editorInstance) {
        monaco.editor.setModelLanguage(editorInstance.getModel(), LANGUAGE_MAP[language] || 'python');
    }
}
