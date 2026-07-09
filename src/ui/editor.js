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

const COMMANDS = [
    {
        label: 'move_up()',
        insertText: 'move_up()',
        detail: 'Move robot up',
        kind: monaco.languages.CompletionItemKind.Function
    },
    {
        label: 'move_down()',
        insertText: 'move_down()',
        detail: 'Move robot down',
        kind: monaco.languages.CompletionItemKind.Function
    },
    {
        label: 'move_left()',
        insertText: 'move_left()',
        detail: 'Move robot left',
        kind: monaco.languages.CompletionItemKind.Function
    },
    {
        label: 'move_right()',
        insertText: 'move_right()',
        detail: 'Move robot right',
        kind: monaco.languages.CompletionItemKind.Function
    },
    {
        label: 'collect()',
        insertText: 'collect()',
        detail: 'Collect a star on the current tile',
        kind: monaco.languages.CompletionItemKind.Function
    }
];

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
        'editorSuggestWidget.border': '#f59e0b',
        'editorSuggestWidget.selectedBackground': '#fde68a'
    }
});

let editorInstance = null;
let completionProvidersRegistered = false;
let autoSuggestTimer = null;

function getCompletionRange(model, position) {
    const word = model.getWordUntilPosition(position);
    return new monaco.Range(position.lineNumber, word.startColumn, position.lineNumber, word.endColumn);
}

function isEmptyLine(model, position) {
    return model.getLineContent(position.lineNumber).trim().length === 0;
}

function triggerSuggestSoon() {
    if (!editorInstance) return;

    if (autoSuggestTimer) {
        window.clearTimeout(autoSuggestTimer);
    }

    autoSuggestTimer = window.setTimeout(() => {
        if (!editorInstance) return;
        editorInstance.trigger('labyrinth-autocomplete', 'editor.action.triggerSuggest', {});
    }, 0);
}

function registerCompletionProviders() {
    if (completionProvidersRegistered) return;

    Object.values(LANGUAGE_MAP).forEach((languageId) => {
        monaco.languages.registerCompletionItemProvider(languageId, {
            triggerCharacters: ['m', 'c', 'r', 'u', 'd', 'l', 'f', 'i', 'e', 'w', '('],
            provideCompletionItems(model, position) {
                const range = getCompletionRange(model, position);

                return {
                    suggestions: COMMANDS.map((command, index) => ({
                        label: command.label,
                        kind: command.kind,
                        insertText: command.insertText,
                        detail: command.detail,
                        filterText: command.label,
                        sortText: String(index).padStart(2, '0'),
                        range,
                        preselect: index === 0
                    }))
                };
            }
        });
    });

    completionProvidersRegistered = true;
}

/**
 * Membuat instance Monaco Editor di dalam elemen container yang diberikan.
 * @param {string} containerId - id elemen DOM tempat editor dirender.
 * @param {string} initialValue - kode awal (starterCode level pertama).
 * @param {string} [initialLanguage='python']
 * @returns {monaco.editor.IStandaloneCodeEditor}
 */
export function createEditor(containerId, initialValue, initialLanguage = 'python') {
    const container = document.getElementById(containerId);

    registerCompletionProviders();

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
            showIcons: true,
            showStatusBar: false
        },
        quickSuggestions: true,
        suggestOnTriggerCharacters: true,
        acceptSuggestionOnEnter: 'on',
        tabCompletion: 'on'
    });

    editorInstance.onDidFocusEditorText(() => {
        triggerSuggestSoon();
    });

    editorInstance.onMouseDown(() => {
        triggerSuggestSoon();
    });

    editorInstance.onDidChangeCursorPosition((event) => {
        const model = editorInstance.getModel();
        if (!model) return;

        const position = event.position;
        if (isEmptyLine(model, position)) {
            triggerSuggestSoon();
        }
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
