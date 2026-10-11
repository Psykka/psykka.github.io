---
title: Como fiz este blog com 11ty (e por que foi tão rápido)
date: 2026-10-11
alternateUrl: /blog/posts/en/how-i-built-this-blog-with-11ty/
---

Faz tempo que eu queria um lugar meu pra escrever. Não um Medium, não um LinkedIn. Um cantinho com o meu domínio, do meu jeito, que eu pudesse mexer quando desse vontade.

O problema é que toda vez que eu começava, travava na mesma coisa: escolher a ferramenta. Next.js? Astro? Hugo? Gatsby? Cada uma vem com um monte de opinião, um monte de dependência, e quando você vê já passou o fim de semana configurando coisa e não escreveu uma linha.

Dessa vez eu fui de [11ty (Eleventy)](https://www.11ty.dev/). E sinceramente, foi a melhor decisão que eu podia ter tomado.

## Por que 11ty

O Eleventy é um gerador de site estático. Você joga arquivos numa pasta, ele transforma em HTML. Só isso.

Não tem framework de frontend obrigatório, não tem JavaScript sendo enviado pro navegador sem você pedir, não tem "jeito certo" de organizar as pastas. Ele pega o que você deu e gera o site. O que me ganhou foi exatamente isso: ele sai da frente.

O build inteiro deste site, com currículo, páginas em dois idiomas e o blog, roda em menos de um segundo na minha máquina.

## Como está organizado

A estrutura ficou bem enxuta:

```
src/
├── _layouts/        # templates Nunjucks
├── _data/           # JSONs com textos, projetos, traduções
├── blog/
│   └── posts/
│       ├── pt-BR/   # posts em português
│       └── en/      # posts em inglês
└── index.njk
```

Os layouts são em [Nunjucks](https://mozilla.github.io/nunjucks/), que é basicamente HTML com `{% raw %}{{ variáveis }}{% endraw %}` e uns `for`/`if`. Se você já viu Jinja ou Liquid, já sabe usar.

## Um post é só um arquivo Markdown

Essa é a parte que eu mais gosto. Pra escrever um post, eu crio um `.md` com um cabeçalho pequeno:

```markdown
---
title: Como fiz este blog com 11ty
date: 2026-10-11
---

E aqui vai o texto.
```

E pronto. Não preciso dizer qual layout usar, nem que é um post, nem o idioma. Isso vem de um arquivo de dados que fica na pasta, tipo `pt-BR.json`:

```json
{
  "lang": "pt-BR",
  "tags": "post",
  "layout": "pages/post.njk"
}
```

O 11ty aplica esse JSON em tudo que está dentro da pasta. Então qualquer arquivo que eu soltar em `posts/pt-BR/` já vira um post em português, com o layout certo, e entra automaticamente na coleção `post`.

Pra listar os posts na página do blog, é só filtrar essa coleção pelo idioma:

```js
eleventyConfig.addFilter("postsByLang", (posts, lang) =>
  (posts ?? []).filter((p) => p.data.lang === lang)
);
```

Fiz também um scriptzinho (`pnpm new-post`) que pergunta o título em português e em inglês e já cria os dois arquivos ligados entre si. Preguiça bem aplicada.

## O resto da receita

Algumas coisas que eu pluguei por cima, cada uma com poucas linhas de configuração:

- **Tailwind CSS**: roda depois de cada build pelo evento `eleventy.after`. Sem PostCSS, sem bundler.
- **Syntax highlight**: o plugin oficial do 11ty com Prism, que é o que deixa esses blocos de código coloridos.
- **Âncoras nos títulos**: com `markdown-it-anchor`, passa o mouse num título e aparece o link pra copiar.
- **Dois idiomas**: os textos ficam em JSONs (`pt.json`, `en.json`) e um filtro `t` busca a tradução certa.

Nada disso exigiu mudar a estrutura do projeto. É tudo plugin ou filtro em cima do mesmo `eleventy.config.js`.

## Deploy

O site mora no GitHub Pages. Uma GitHub Action roda a cada push na `main`: instala as dependências, roda o build e publica a pasta `_site` na branch `gh-pages`. Dei push, alguns segundos depois tá no ar. De graça.

## Valeu a pena?

Muito. O que mais me surpreendeu foi o quanto eu passei escrevendo e o quão pouco passei brigando com ferramenta. Quando eu quis uma coisa nova, tipo esse arquivo de datas aí do lado da lista de posts, foi um filtro e um pedaço de template.

Se você também tá adiando o seu blog porque não sabe que stack escolher, minha sugestão é: pega o 11ty, cria uma pasta com um Markdown e vê o que acontece. Provavelmente vai ser mais rápido do que você imagina.
