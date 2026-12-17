# Botao Peng's homepage

The site is served directly from the repository root by GitHub Pages. It uses
HTML, CSS, and browser JavaScript.

## 修改主页

只需编辑 [`_pages/about.md`](_pages/about.md)。在 GitHub 打开该文件，点击铅笔图标，修改后提交到发布分支。等 GitHub Pages 发布完成后刷新主页即可。

- 两行 `---` 之间是个人资料。保留英文键名和冒号，每项占一行。修改 `updated` 可更新页脚日期。当前 `email` 指向研究所主页，也可以直接填邮箱地址。
- 第二行分隔线之后、`# News` 之前是个人简介。空一行可以另起一段。
- 添加新闻或论文时，在相应的 `##` 小标题下加一行，以 `- ` 开头。页面按文件顺序展示。用 `**Botao Peng**` 加粗姓名，用 `[PDF](/files/paper.pdf)` 添加链接。
- 一级标题会自动加入导航。修改标题文字时保留末尾的 `{#news}` 等标记，已有链接就能继续使用。新增栏目时使用唯一标记，例如 `# Teaching {#teaching}`。

## Technical notes

The browser renders the Markdown with a local copy of markdown-it. Keep
`.nojekyll` so Pages serves the `_pages` directory. Without JavaScript,
the homepage links to the Markdown source. Use HTTP for local previews.

- Edit the homepage styles in `assets/css/home.css`.
- The responsive navigation and Follow menu are in `assets/js/home.js`.

To preview the site locally, run the following command from the repository
root and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000
```

Existing secondary pages are preserved as static snapshots at their previous
URLs. They use the archived `assets/css/main.css` and `assets/js/main.min.js`
assets alongside their original images, fonts, and files. See `LICENSE` for
the original theme attribution.
