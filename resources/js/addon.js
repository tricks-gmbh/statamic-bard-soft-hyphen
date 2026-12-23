import '../css/addon.css';

const SOFT_HYPHEN = '\u00AD';
const BUTTON_NAME = 'softhyphen';

// Statamic's button configurator only highlights active buttons through an <svg>,
// so the button content has to be an SVG (plain text would not change on toggle).
const BUTTON_ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 12" width="27" height="16" style="width: auto; height: 1rem" aria-hidden="true">
    <text x="10" y="9" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" letter-spacing="0.3" fill="currentColor">SHY</text>
</svg>`;

function translate(key, fallback) {
    const translated = __(key);
    return translated && translated !== key ? translated : fallback;
}

function createSoftHyphenExtension(tiptap) {
    const { Extension } = tiptap.core;
    const { Plugin, PluginKey } = tiptap.pm.state;
    const { Decoration, DecorationSet } = tiptap.pm.view;

    const pluginKey = new PluginKey('softHyphenMarkers');

    // The label is attached to an empty element placed right before the soft hyphen instead of
    // to the soft hyphen itself. When the browser breaks the word there, the soft hyphen's own
    // box no longer sits where its hyphen is drawn, but this element stays at the end of the line.
    function createMarker() {
        const marker = document.createElement('span');
        marker.className = 'bard-shy';
        marker.setAttribute('aria-hidden', 'true');
        return marker;
    }

    function buildDecorations(doc) {
        const decorations = [];

        doc.descendants((node, pos) => {
            if (!node.isText) return;

            const text = node.text;
            let index = text.indexOf(SOFT_HYPHEN);

            while (index !== -1) {
                decorations.push(
                    Decoration.widget(pos + index, createMarker, {
                        side: 1,
                        ignoreSelection: true,
                        key: 'bard-shy',
                    }),
                );
                index = text.indexOf(SOFT_HYPHEN, index + 1);
            }
        });

        return DecorationSet.create(doc, decorations);
    }

    return Extension.create({
        name: 'softHyphen',

        addCommands() {
            return {
                insertSoftHyphen:
                    () =>
                    ({ commands }) =>
                        commands.insertContent(SOFT_HYPHEN),
            };
        },

        // Browsers treat the soft hyphen as invisible and would delete the marker element next
        // to it instead, which the editor immediately restores. Delete the soft hyphen ourselves.
        addKeyboardShortcuts() {
            const deleteSoftHyphen =
                (direction) =>
                ({ editor }) => {
                    const { doc, selection } = editor.state;
                    if (!selection.empty) return false;

                    const from = direction < 0 ? selection.from - 1 : selection.from;
                    const to = from + 1;
                    if (from < 0 || to > doc.content.size) return false;
                    if (doc.textBetween(from, to) !== SOFT_HYPHEN) return false;

                    return editor.commands.deleteRange({ from, to });
                };

            return {
                Backspace: deleteSoftHyphen(-1),
                Delete: deleteSoftHyphen(1),
            };
        },

        addProseMirrorPlugins() {
            return [
                new Plugin({
                    key: pluginKey,
                    state: {
                        init: (_, { doc }) => buildDecorations(doc),
                        apply: (tr, decorations) =>
                            tr.docChanged ? buildDecorations(tr.doc) : decorations,
                    },
                    props: {
                        decorations: (state) => pluginKey.getState(state),
                    },
                }),
            ];
        },
    });
}

Statamic.booting(() => {
    Statamic.$bard.addExtension(({ tiptap }) => createSoftHyphenExtension(tiptap));

    Statamic.$bard.buttons((buttons, button) => {
        return button({
            name: BUTTON_NAME,
            text: translate('bard-soft-hyphen::messages.insert_soft_hyphen', 'Insert soft hyphen'),
            command: (editor) => editor.chain().focus().insertSoftHyphen().run(),
            html: BUTTON_ICON,
        });
    });
});
