'use strict';
/* Textos da interface em português (pt) e inglês (en).
   Para adicionar um idioma, copie o bloco "en", traduza e inclua-o em LANGS. */
const LANGS = [
  { id: 'pt', name: 'Português (Brasil)', short: 'PT', html: 'pt-BR' },
  { id: 'en', name: 'English', short: 'EN', html: 'en' },
];

const I18N = {
  pt: {
    'meta.description': 'Editor de Markdown, JSON e texto que salva tudo no seu computador. Sem servidor, sem conta, sem banco de dados.',
    'sidebar.toggle': 'Mostrar/ocultar arquivos',
    'sidebar.label': 'Arquivos',
    'view.group': 'Modo de visualização',
    'view.code': 'Código', 'view.code.title': 'Somente código (Alt+1)',
    'view.split': 'Dividido', 'view.split.title': 'Código + visualização (Alt+2)',
    'view.preview': 'Visualizar', 'view.preview.title': 'Somente visualização (Alt+3)',
    'json.format': 'Formatar', 'json.format.title': 'Formatar JSON (Shift+Alt+F)',
    'json.minify': 'Minificar', 'json.minify.title': 'Minificar JSON',
    'pdf.title': 'Salvar como PDF (Ctrl+P)',
    'download': 'Baixar', 'download.title': 'Baixar arquivo (Ctrl+Shift+S)',
    'wrap': 'Quebra de linha (Alt+Z)',
    'lang.title': 'Idioma',
    'newFile': 'Novo arquivo', 'newFolder': 'Nova pasta', 'more': 'Mais opções',
    'where': 'Onde meus arquivos ficam?',
    'savedLocally': 'Salvo localmente',
    'empty.none': 'Nenhum arquivo aberto.',
    'empty.local': 'Tudo é salvo localmente no seu dispositivo.',
    'empty.md': 'Novo Markdown', 'empty.json': 'Novo JSON', 'import': 'Importar…',
    'status.local': '100% local: nada é enviado para a internet',
    'cancel': 'Cancelar',
    'info.title': 'Seus arquivos ficam com você',
    'info.p1': 'O Snack funciona sem conta e sem servidor. <b>Nada do que você escreve sai do seu computador.</b> Você pode guardar seus arquivos de dois jeitos:',
    'info.browser': '<b>No navegador</b> (é o padrão)<br><span class="muted">Fica tudo guardado dentro deste navegador. Atenção: se você limpar os dados do navegador, os arquivos são apagados.</span>',
    'info.disk': '<b>Numa pasta do computador</b> (Chrome e Edge)<br><span class="muted">Você escolhe uma pasta, como a snack-editor-offline. O Snack mostra os arquivos dela e salva tudo lá.</span>',
    'info.tip': 'Dica: de vez em quando, use <b>⋯ → Baixar tudo (.zip)</b> para guardar uma cópia.',
    'info.ok': 'Entendi',

    'err.emptyName': 'Digite um nome.',
    'err.badChars': 'O nome não pode conter / \\ : * ? " < > |',
    'err.exists': 'Já existe “{name}” nesta pasta.',
    'err.existsDest': 'Já existe “{name}” no destino.',
    'err.caseRename': 'Este navegador não permite renomear trocando apenas maiúsculas/minúsculas.',
    'err.noStorage': 'Armazenamento do navegador indisponível: as alterações não serão mantidas.',
    'err.save': 'Falha ao salvar: {msg}',
    'err.open': 'Não foi possível abrir: {msg}',
    'err.libs': 'As bibliotecas de visualização não carregaram.',
    'err.ext': 'Use a extensão .md, .json ou .txt.',
    'err.moveInto': 'Não dá para mover uma pasta para dentro dela mesma.',
    'err.zipLib': 'A biblioteca de ZIP não carregou.',
    'err.jsonInvalid': 'JSON inválido: {msg}',
    'err.openFolder': 'Não foi possível abrir a pasta: {msg}',
    'ws.browser': 'Navegador',
    'save.saved': 'Salvo', 'save.savedDisk': 'Salvo no disco', 'save.saving': 'Salvando…', 'save.dirty': 'Editando…', 'save.error': 'Erro ao salvar',
    'toast.saved': 'Salvo.', 'toast.savedDisk': 'Salvo no disco.',
    'tree.empty': 'Nenhum arquivo ainda.<br>Use os botões acima para criar.',
    'actions': 'Ações',
    'store.fs': 'Pasta do computador: {name}', 'store.mem': 'Sem armazenamento (temporário)', 'store.browser': 'Armazenado neste navegador',
    'where.fs': 'na pasta “{name}” do computador', 'where.mem': 'temporário: o navegador bloqueou o armazenamento', 'where.browser': 'neste navegador',
    'json.lineCol': 'linha {l}, coluna {c}',
    'json.emptyFile': 'Arquivo vazio.',
    'json.invalid': 'JSON inválido', 'json.valid': 'JSON válido',
    'json.items': ['{n} item', '{n} itens'], 'json.keys': ['{n} chave', '{n} chaves'],
    'pos': 'Ln {l}, Col {c}', 'pos.selected': ' ({n} selecionados)',
    'count.md': ['{n} palavra · {c} caracteres', '{n} palavras · {c} caracteres'],
    'dlg.create': 'Criar', 'dlg.untitled': 'sem-titulo',
    'dlg.renameFolder': 'Renomear pasta', 'dlg.renameFile': 'Renomear arquivo', 'rename': 'Renomear',
    'move.root': '/ (raiz)', 'move.title': 'Mover “{name}”', 'move.msg': 'Escolha a pasta de destino:', 'move': 'Mover',
    'delete': 'Excluir',
    'del.folder': 'Excluir a pasta “{name}” e todo o conteúdo dela? Isso não pode ser desfeito.',
    'del.file': 'Excluir o arquivo “{name}”? Isso não pode ser desfeito.',
    'copySuffix': ' (cópia)',
    'zip.none': 'Não há arquivos para baixar.',
    'import.skipped': '{n} arquivo(s) ignorado(s). O Snack abre só .md, .json e .txt.',
    'fs.editing': 'Editando a pasta “{name}” do computador.',
    'banner.folder': 'Você usava a pasta', 'banner.reopen': 'Reabrir', 'banner.forget': 'Esquecer',
    'menu.newFileHere': 'Novo arquivo aqui', 'menu.newFolderHere': 'Nova pasta aqui', 'menu.moveTo': 'Mover para…',
    'menu.downloadFolder': 'Baixar pasta (.zip)', 'menu.open': 'Abrir', 'menu.duplicate': 'Duplicar',
    'menu.importFiles': 'Importar arquivos…', 'menu.downloadAll': 'Baixar tudo (.zip)',
    'menu.reloadFolder': 'Recarregar pasta', 'menu.openOther': 'Abrir outra pasta…',
    'menu.backBrowser': 'Voltar a salvar no navegador', 'menu.openDisk': 'Abrir pasta do computador…',
    'menu.diskUnsupported': 'Pasta do computador (só Chrome/Edge)',
    'theme.auto': 'Automático', 'theme.autoLong': 'Automático (segue o sistema)',
    'theme.light': 'Claros', 'theme.dark': 'Escuros',
    'theme.label': 'Tema: {name}', 'theme.choose': 'Escolher tema (atual: {name})',
    'theme.biscoito': 'Biscoito', 'theme.papel': 'Papel', 'theme.menta': 'Menta', 'theme.lavanda': 'Lavanda', 'theme.areia': 'Areia',
    'theme.chocolate': 'Chocolate', 'theme.grafite': 'Grafite', 'theme.meia-noite': 'Meia-noite', 'theme.floresta': 'Floresta', 'theme.ameixa': 'Ameixa',
    'info.useFolder': 'Usar uma pasta',
    'kind.md': 'Markdown', 'kind.json': 'JSON', 'kind.txt': 'Texto',
    'folder.title': 'Usar uma pasta do computador',
    'folder.intro': 'O Snack pode trabalhar direto numa pasta do seu computador. Os arquivos .md, .json e .txt dessa pasta aparecem aqui, e tudo o que você escrever aqui é salvo lá. Se você mudar algo na pasta, o Snack atualiza sozinho.',
    'folder.create': 'Criar a pasta snack-editor-offline',
    'folder.createHint': 'Escolha onde ela vai ficar, por exemplo em Documentos. O Snack cria a pasta lá.',
    'folder.open': 'Abrir uma pasta que já existe',
    'folder.openHint': 'Escolha qualquer pasta com arquivos .md, .json ou .txt.',
    'folder.copy': ['Levar junto o arquivo que está no navegador ({n})', 'Levar junto os arquivos que estão no navegador ({n})'],
    'folder.note': 'Da próxima vez, o Snack lembra da pasta. O navegador pode pedir permissão de novo.',
    'folder.unsupported': 'Este navegador não deixa abrir pastas do computador. Para usar essa opção, abra o Snack no Chrome ou no Edge, num computador.',
    'folder.copied': ['{n} arquivo foi copiado para a pasta.', '{n} arquivos foram copiados para a pasta.'],
    'folder.permission': 'O navegador não deu permissão para usar a pasta.',
    'folder.lost': 'Não foi possível acessar a pasta. Escolha a pasta de novo para continuar.',
    'sync.removed': 'Este arquivo foi apagado ou mudou de lugar na pasta.',
    'sync.done': 'Pasta sincronizada.',
    'menu.useFolder': 'Usar uma pasta do computador…', 'menu.changeFolder': 'Trocar de pasta…', 'menu.syncNow': 'Sincronizar agora',
    'theme.solarized-light': 'Solarized Claro', 'theme.gruvbox-light': 'Gruvbox Claro', 'theme.catppuccin-latte': 'Catppuccin Latte',
    'theme.solarized-dark': 'Solarized Escuro', 'theme.dracula': 'Dracula', 'theme.nord': 'Nord', 'theme.gruvbox-dark': 'Gruvbox Escuro',
    'theme.monokai': 'Monokai', 'theme.one-dark': 'One Dark', 'theme.catppuccin-mocha': 'Catppuccin Mocha', 'theme.tokyo-night': 'Tokyo Night',
  },

  en: {
    'meta.description': 'A Markdown, JSON and text editor that saves everything on your computer. No server, no account, no database.',
    'sidebar.toggle': 'Show/hide files',
    'sidebar.label': 'Files',
    'view.group': 'View mode',
    'view.code': 'Code', 'view.code.title': 'Code only (Alt+1)',
    'view.split': 'Split', 'view.split.title': 'Code + preview (Alt+2)',
    'view.preview': 'Preview', 'view.preview.title': 'Preview only (Alt+3)',
    'json.format': 'Format', 'json.format.title': 'Format JSON (Shift+Alt+F)',
    'json.minify': 'Minify', 'json.minify.title': 'Minify JSON',
    'pdf.title': 'Save as PDF (Ctrl+P)',
    'download': 'Download', 'download.title': 'Download file (Ctrl+Shift+S)',
    'wrap': 'Word wrap (Alt+Z)',
    'lang.title': 'Language',
    'newFile': 'New file', 'newFolder': 'New folder', 'more': 'More options',
    'where': 'Where are my files stored?',
    'savedLocally': 'Saved locally',
    'empty.none': 'No file open.',
    'empty.local': 'Everything is saved locally on your device.',
    'empty.md': 'New Markdown', 'empty.json': 'New JSON', 'import': 'Import…',
    'status.local': '100% local: nothing is sent to the internet',
    'cancel': 'Cancel',
    'info.title': 'Your files stay with you',
    'info.p1': 'Snack works without an account or a server. <b>Nothing you write ever leaves your computer.</b> You can keep your files in two ways:',
    'info.browser': '<b>In the browser</b> (the default)<br><span class="muted">Everything is kept inside this browser. Careful: if you clear your browser data, the files are deleted.</span>',
    'info.disk': '<b>In a folder on your computer</b> (Chrome and Edge)<br><span class="muted">You pick a folder, like snack-editor-offline. Snack shows the files in it and saves everything there.</span>',
    'info.tip': 'Tip: now and then, use <b>⋯ → Download all (.zip)</b> to keep a copy.',
    'info.ok': 'Got it',

    'err.emptyName': 'Enter a name.',
    'err.badChars': 'Names can’t contain / \\ : * ? " < > |',
    'err.exists': '“{name}” already exists in this folder.',
    'err.existsDest': '“{name}” already exists in the destination.',
    'err.caseRename': 'This browser can’t rename a file by changing only upper/lower case.',
    'err.noStorage': 'Browser storage is unavailable: changes won’t be kept.',
    'err.save': 'Couldn’t save: {msg}',
    'err.open': 'Couldn’t open: {msg}',
    'err.libs': 'The preview libraries failed to load.',
    'err.ext': 'Use the .md, .json or .txt extension.',
    'err.moveInto': 'A folder can’t be moved into itself.',
    'err.zipLib': 'The ZIP library failed to load.',
    'err.jsonInvalid': 'Invalid JSON: {msg}',
    'err.openFolder': 'Couldn’t open the folder: {msg}',
    'ws.browser': 'Browser',
    'save.saved': 'Saved', 'save.savedDisk': 'Saved to disk', 'save.saving': 'Saving…', 'save.dirty': 'Editing…', 'save.error': 'Save failed',
    'toast.saved': 'Saved.', 'toast.savedDisk': 'Saved to disk.',
    'tree.empty': 'No files yet.<br>Use the buttons above to create one.',
    'actions': 'Actions',
    'store.fs': 'Computer folder: {name}', 'store.mem': 'No storage (temporary)', 'store.browser': 'Stored in this browser',
    'where.fs': 'in the “{name}” folder on your computer', 'where.mem': 'temporary: the browser blocked storage', 'where.browser': 'in this browser',
    'json.lineCol': 'line {l}, column {c}',
    'json.emptyFile': 'Empty file.',
    'json.invalid': 'Invalid JSON', 'json.valid': 'Valid JSON',
    'json.items': ['{n} item', '{n} items'], 'json.keys': ['{n} key', '{n} keys'],
    'pos': 'Ln {l}, Col {c}', 'pos.selected': ' ({n} selected)',
    'count.md': ['{n} word · {c} characters', '{n} words · {c} characters'],
    'dlg.create': 'Create', 'dlg.untitled': 'untitled',
    'dlg.renameFolder': 'Rename folder', 'dlg.renameFile': 'Rename file', 'rename': 'Rename',
    'move.root': '/ (root)', 'move.title': 'Move “{name}”', 'move.msg': 'Choose the destination folder:', 'move': 'Move',
    'delete': 'Delete',
    'del.folder': 'Delete the folder “{name}” and everything in it? This can’t be undone.',
    'del.file': 'Delete the file “{name}”? This can’t be undone.',
    'copySuffix': ' (copy)',
    'zip.none': 'There are no files to download.',
    'import.skipped': '{n} file(s) skipped. Snack only opens .md, .json and .txt.',
    'fs.editing': 'Editing the “{name}” folder on your computer.',
    'banner.folder': 'You were using the folder', 'banner.reopen': 'Reopen', 'banner.forget': 'Forget',
    'menu.newFileHere': 'New file here', 'menu.newFolderHere': 'New folder here', 'menu.moveTo': 'Move to…',
    'menu.downloadFolder': 'Download folder (.zip)', 'menu.open': 'Open', 'menu.duplicate': 'Duplicate',
    'menu.importFiles': 'Import files…', 'menu.downloadAll': 'Download all (.zip)',
    'menu.reloadFolder': 'Reload folder', 'menu.openOther': 'Open another folder…',
    'menu.backBrowser': 'Go back to saving in the browser', 'menu.openDisk': 'Open a folder on your computer…',
    'menu.diskUnsupported': 'Computer folder (Chrome/Edge only)',
    'theme.auto': 'Automatic', 'theme.autoLong': 'Automatic (follows system)',
    'theme.light': 'Light', 'theme.dark': 'Dark',
    'theme.label': 'Theme: {name}', 'theme.choose': 'Choose theme (current: {name})',
    'theme.biscoito': 'Biscuit', 'theme.papel': 'Paper', 'theme.menta': 'Mint', 'theme.lavanda': 'Lavender', 'theme.areia': 'Sand',
    'theme.chocolate': 'Chocolate', 'theme.grafite': 'Graphite', 'theme.meia-noite': 'Midnight', 'theme.floresta': 'Forest', 'theme.ameixa': 'Plum',
    'info.useFolder': 'Use a folder',
    'kind.md': 'Markdown', 'kind.json': 'JSON', 'kind.txt': 'Text',
    'folder.title': 'Use a folder on your computer',
    'folder.intro': 'Snack can work right inside a folder on your computer. The .md, .json and .txt files in that folder show up here, and everything you write here is saved there. If you change something in the folder, Snack updates on its own.',
    'folder.create': 'Create the snack-editor-offline folder',
    'folder.createHint': 'Choose where it should go, for example Documents. Snack creates the folder there.',
    'folder.open': 'Open a folder you already have',
    'folder.openHint': 'Choose any folder with .md, .json or .txt files.',
    'folder.copy': ['Bring along the file that is in the browser ({n})', 'Bring along the files that are in the browser ({n})'],
    'folder.note': 'Next time, Snack remembers the folder. The browser may ask for permission again.',
    'folder.unsupported': 'This browser can’t open folders on your computer. To use this option, open Snack in Chrome or Edge on a computer.',
    'folder.copied': ['{n} file was copied to the folder.', '{n} files were copied to the folder.'],
    'folder.permission': 'The browser didn’t give permission to use the folder.',
    'folder.lost': 'Couldn’t reach the folder. Choose the folder again to continue.',
    'sync.removed': 'This file was deleted or moved in the folder.',
    'sync.done': 'Folder synced.',
    'menu.useFolder': 'Use a folder on your computer…', 'menu.changeFolder': 'Change folder…', 'menu.syncNow': 'Sync now',
    'theme.solarized-light': 'Solarized Light', 'theme.gruvbox-light': 'Gruvbox Light', 'theme.catppuccin-latte': 'Catppuccin Latte',
    'theme.solarized-dark': 'Solarized Dark', 'theme.dracula': 'Dracula', 'theme.nord': 'Nord', 'theme.gruvbox-dark': 'Gruvbox Dark',
    'theme.monokai': 'Monokai', 'theme.one-dark': 'One Dark', 'theme.catppuccin-mocha': 'Catppuccin Mocha', 'theme.tokyo-night': 'Tokyo Night',
  },
};

function detectLang() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('snack.lang')); } catch {}
  if (LANGS.some(l => l.id === saved)) return saved;
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  return nav.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}
let LANG = detectLang();

/* t('chave', {var: valor}); arrays são [singular, plural] escolhidos por vars.n */
function t(key, vars = {}) {
  let s = I18N[LANG][key] ?? I18N.pt[key] ?? key;
  if (Array.isArray(s)) s = s[vars.n === 1 ? 0 : 1];
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

/* Aplica os textos fixos do HTML: data-i18n (texto), data-i18n-html, data-i18n-title, data-i18n-aria */
function applyStaticI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  root.querySelectorAll('[data-i18n-title]').forEach(e => { e.title = t(e.dataset.i18nTitle); });
  root.querySelectorAll('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  document.documentElement.lang = LANGS.find(l => l.id === LANG).html;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
}

/* Conteúdo de exemplo criado na primeira visita, no idioma detectado */
const SEED = {
  pt: {
    welcomeName: 'Bem-vindo.md', examples: 'Exemplos', notesName: 'notas.md', configName: 'config.json',
    welcome: `# Bem-vindo ao Snack 🍪

Um editor leve para **Markdown**, **JSON** e **texto** (.txt), com visualização ao vivo.

## O básico

- Crie arquivos e pastas pela barra lateral (botões no topo dela ou clique com o botão direito).
- **Arraste** arquivos e pastas para reorganizar. Também dá para arrastar arquivos \`.md\`, \`.json\` e \`.txt\` do seu computador para cá.
- Tudo é salvo **automaticamente** enquanto você digita.
- Alterne entre **Código**, **Dividido** e **Visualizar** no topo.
- Escolha o **tema** e o **idioma** nos botões do canto superior direito.
- Para salvar em PDF, use o botão **PDF** e escolha *Salvar como PDF*.

## Atalhos

| Ação | Atalho |
| --- | --- |
| Salvar agora | <kbd>Ctrl</kbd> + <kbd>S</kbd> |
| Baixar arquivo | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> |
| Salvar em PDF | <kbd>Ctrl</kbd> + <kbd>P</kbd> |
| Código / Dividido / Visualizar | <kbd>Alt</kbd> + <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> |
| Negrito / Itálico | <kbd>Ctrl</kbd> + <kbd>B</kbd> / <kbd>I</kbd> |
| Formatar JSON | <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> |
| Quebra de linha | <kbd>Alt</kbd> + <kbd>Z</kbd> |

## Seus arquivos ficam com você 🔒

O Snack funciona sem conta e sem servidor. Nada do que você escreve sai do seu computador.

- **No navegador** (é o padrão): fica tudo guardado dentro deste navegador.
  Se você limpar os dados do navegador, os arquivos são apagados.
- **Numa pasta do computador** (Chrome e Edge): clique em **⋯ → Usar uma pasta do computador**.
  Você pode criar a pasta **snack-editor-offline** ou escolher uma que já tem.
  O Snack mostra os arquivos dela e salva tudo lá. Se algo mudar na pasta, ele atualiza sozinho.

> Dica: de vez em quando, use **⋯ → Baixar tudo (.zip)** para guardar uma cópia.

## Lista de tarefas

- [x] Abrir o Snack
- [ ] Criar a primeira nota
- [ ] Clicar numa caixinha da visualização. Ela marca no texto também!

\`\`\`js
const snack = { tipo: "cookie", crocante: true };
console.log(\`Hora do \${snack.tipo}!\`);
\`\`\`
`,
    notes: `# Notas da reunião

**Data:** 01/12/2026

1. Revisar o roadmap
2. Definir prioridades do trimestre
3. Próximos passos

---

*Texto em itálico*, **negrito**, ~~riscado~~ e \`código\`.
`,
    config: `{
  "nome": "snack",
  "versao": "1.0.0",
  "idiomas": ["pt-BR", "en"],
  "autoSave": true,
  "atrasoMs": 800,
  "formatos": {
    "markdown": { "extensoes": [".md", ".markdown"], "pdf": true },
    "json": { "extensoes": [".json"], "pdf": false }
  },
  "autor": null
}
`,
  },
  en: {
    welcomeName: 'Welcome.md', examples: 'Examples', notesName: 'notes.md', configName: 'config.json',
    welcome: `# Welcome to Snack 🍪

A lightweight editor for **Markdown**, **JSON** and plain **text** (.txt), with a live preview.

## The basics

- Create files and folders from the sidebar (the buttons at its top, or right-click).
- **Drag** files and folders to reorganize them. You can also drag \`.md\`, \`.json\` and \`.txt\` files in from your computer.
- Everything is saved **automatically** as you type.
- Switch between **Code**, **Split** and **Preview** at the top.
- Pick a **theme** and a **language** with the buttons in the top-right corner.
- To save as PDF, use the **PDF** button and choose *Save as PDF*.

## Shortcuts

| Action | Shortcut |
| --- | --- |
| Save now | <kbd>Ctrl</kbd> + <kbd>S</kbd> |
| Download file | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> |
| Save as PDF | <kbd>Ctrl</kbd> + <kbd>P</kbd> |
| Code / Split / Preview | <kbd>Alt</kbd> + <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> |
| Bold / Italic | <kbd>Ctrl</kbd> + <kbd>B</kbd> / <kbd>I</kbd> |
| Format JSON | <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> |
| Word wrap | <kbd>Alt</kbd> + <kbd>Z</kbd> |

## Your files stay with you 🔒

Snack works without an account or a server. Nothing you write ever leaves your computer.

- **In the browser** (the default): everything is kept inside this browser.
  If you clear your browser data, the files are deleted.
- **In a folder on your computer** (Chrome and Edge): click **⋯ → Use a folder on your computer**.
  You can create the **snack-editor-offline** folder or pick one you already have.
  Snack shows the files in it and saves everything there. If something changes in the folder, it updates on its own.

> Tip: now and then, use **⋯ → Download all (.zip)** to keep a copy.

## To-do list

- [x] Open Snack
- [ ] Write the first note
- [ ] Click a checkbox in the preview. It updates the text too!

\`\`\`js
const snack = { kind: "cookie", crunchy: true };
console.log(\`Time for a \${snack.kind}!\`);
\`\`\`
`,
    notes: `# Meeting notes

**Date:** 2026-12-01

1. Review the roadmap
2. Set the quarter's priorities
3. Next steps

---

*Italic text*, **bold**, ~~strikethrough~~ and \`code\`.
`,
    config: `{
  "name": "snack",
  "version": "1.0.0",
  "languages": ["pt-BR", "en"],
  "autoSave": true,
  "delayMs": 800,
  "formats": {
    "markdown": { "extensions": [".md", ".markdown"], "pdf": true },
    "json": { "extensions": [".json"], "pdf": false }
  },
  "author": null
}
`,
  },
};
