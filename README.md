# 🍪 Snack

Editor de **Markdown** e **JSON** que roda no navegador, com visualização ao vivo.

## 🔒 100% local

O Snack **não tem servidor, conta nem banco de dados online**. É um site estático: o Vercel (ou qualquer hospedagem) só entrega os arquivos do app. Tudo o que você escreve é salvo **localmente, no seu dispositivo**:

| Onde | Como funciona |
| --- | --- |
| **Neste navegador** (padrão) | Os arquivos ficam no armazenamento do próprio navegador, só naquele computador. Somem se você limpar os dados de navegação do site. |
| **Numa pasta do computador** (Chrome/Edge) | Em **⋯ → Abrir pasta do computador**, o Snack lê e grava `.md` e `.json` direto no disco. |

O `vercel.json` define a política de segurança `connect-src 'none'`. Com ela, o navegador **bloqueia qualquer requisição de rede** feita pelo app, então nenhum conteúdo pode ser enviado para fora.

Use **⋯ → Baixar tudo (.zip)** de vez em quando como cópia de segurança.

## Recursos

- Interface em **português (Brasil)** e **inglês**. Na primeira visita, segue o idioma do navegador; troque pelo botão de idioma (🌐) no topo.
- Três modos de visualização: só código, dividido e só visualização (`Alt+1/2/3`).
- 10 temas (5 claros e 5 escuros: Biscoito, Papel, Menta, Lavanda, Areia, Chocolate, Grafite, Meia-noite, Floresta e Ameixa) ou "Automático", que segue o sistema.
- Auto-save enquanto você digita, e `Ctrl+S` para salvar na hora.
- Pastas: criar, renomear, mover (arrastando ou por "Mover para…"), duplicar e excluir.
- Baixar o arquivo atual, uma pasta ou tudo em `.zip`. Importar arquivos arrastando para a janela.
- **Markdown → PDF** pelo botão PDF (`Ctrl+P`, depois "Salvar como PDF").
- Markdown com tabelas, listas de tarefas clicáveis e realce de código.
- JSON com árvore recolhível, validação ao vivo e botões Formatar/Minificar.

## Estrutura

```
index.html            página do app
assets/app.js         lógica do editor
assets/i18n.js        textos da interface em pt-BR e en (e o conteúdo de exemplo)
assets/styles.css     estilos (inclui os de impressão/PDF)
assets/vendor/        marked, DOMPurify, highlight.js e JSZip (versões fixas, servidas localmente)
vercel.json           cabeçalhos de segurança e cache
```

Não há dependências para instalar nem etapa de build.

## Traduções

Todos os textos ficam em `assets/i18n.js`. Para incluir outro idioma, copie o bloco `en` de `I18N` e de `SEED`, traduza, e adicione o idioma à lista `LANGS`.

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
