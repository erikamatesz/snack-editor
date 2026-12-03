# 🍪 Snack

Editor de **Markdown**, **JSON** e **texto** (.txt) que roda no navegador, com visualização ao vivo.

## 🔒 Seus arquivos ficam com você

O Snack funciona sem conta e sem servidor. Nada do que você escreve sai do seu computador. O Vercel (ou qualquer hospedagem) só entrega os arquivos do app.

Você pode guardar seus arquivos de dois jeitos:

| Onde | Como funciona |
| --- | --- |
| **No navegador** (é o padrão) | Fica tudo guardado dentro do navegador. Se você limpar os dados do navegador, os arquivos são apagados. |
| **Numa pasta do computador** (Chrome e Edge) | Clique em **⋯ → Usar uma pasta do computador**. Você pode criar a pasta **snack-editor-offline** (escolhendo onde ela fica, por exemplo em Documentos) ou abrir uma pasta que já tem. O Snack mostra os arquivos `.md`, `.json` e `.txt` dela e salva tudo lá. |

Sobre a pasta do computador:

- **Sincroniza sozinho.** Se você criar, mudar ou apagar arquivos na pasta por fora do Snack, ele atualiza em poucos segundos.
- **Pode levar seus arquivos junto.** Ao escolher a pasta, dá para copiar para ela os arquivos que estavam no navegador. Nada que já existe na pasta é substituído.
- **Lembra da pasta.** Na próxima visita, o Snack reabre a mesma pasta. O navegador pode pedir permissão de novo.
- **Só funciona no Chrome e no Edge**, no computador. Nos outros navegadores, os arquivos ficam no navegador.

O `vercel.json` traz uma regra de segurança (`connect-src 'none'`) que **proíbe o app de enviar dados pela internet**. Mesmo que alguém mude o código, o navegador bloqueia o envio.

De vez em quando, use **⋯ → Baixar tudo (.zip)** para guardar uma cópia.

## Recursos

- Interface em **português (Brasil)** e **inglês**. Na primeira visita, segue o idioma do navegador. Para trocar, use o botão de idioma no topo.
- Três modos de visualização: só código, dividido e só visualização (`Alt+1/2/3`).
- **21 temas**, claros e escuros, ou "Automático", que segue o sistema. O ícone da aba muda junto com o tema.
  - Claros: Biscoito, Papel, Menta, Lavanda, Areia, Solarized Claro, Gruvbox Claro e Catppuccin Latte.
  - Escuros: Chocolate, Grafite, Meia-noite, Floresta, Ameixa, Solarized Escuro, Dracula, Nord, Gruvbox Escuro, Monokai, One Dark, Catppuccin Mocha e Tokyo Night.
- Salva sozinho enquanto você digita. `Ctrl+S` salva na hora.
- Pastas: criar, renomear, mover (arrastando ou por "Mover para…"), duplicar e excluir.
- Baixar o arquivo atual, uma pasta ou tudo em `.zip`. Importar arquivos arrastando para a janela.
- **Salvar em PDF** arquivos Markdown e de texto, pelo botão PDF (`Ctrl+P`, depois "Salvar como PDF").
- Markdown com tabelas, listas de tarefas clicáveis e realce de código.
- JSON com árvore que abre e fecha, aviso de erro na hora e botões Formatar e Minificar.
- Texto simples (.txt) com visualização limpa.

## Estrutura

```
index.html            página do app
assets/app.js         lógica do editor
assets/i18n.js        textos da interface em pt-BR e en, e os arquivos de exemplo
assets/styles.css     estilos, temas e impressão em PDF
assets/vendor/        marked, DOMPurify, highlight.js e JSZip (versões fixas, servidas localmente)
vercel.json           cabeçalhos de segurança e cache
```

Não há dependências para instalar nem etapa de build.

## Traduções

Todos os textos ficam em `assets/i18n.js`. Para incluir outro idioma, copie o bloco `en` de `I18N` e de `SEED`, traduza e adicione o idioma à lista `LANGS`.

## Rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta com:

```bash
python3 -m http.server 8000
```

Depois acesse http://localhost:8000.

## Publicar no Vercel

1. Suba esta pasta para um repositório no GitHub.
2. No Vercel, clique em **Add New → Project** e importe o repositório.
3. Em **Framework Preset**, escolha **Other**. Deixe *Build Command* e *Output Directory* vazios.
4. Clique em **Deploy**.

A cada `git push` no branch principal, o Vercel publica a nova versão automaticamente.
