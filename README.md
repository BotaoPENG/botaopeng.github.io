# 修改个人主页

只需编辑 [`_pages/about.md`](_pages/about.md)。在 GitHub 点击铅笔，编辑后提交到 `master`。GitHub Pages 会自动把它生成为网站首页。访客打开根网址就能看到完整内容。

- 保留开头的 `layout: home` 和 `permalink: /`。两行 `---` 之间可修改姓名、照片、职称、机构、联系方式、按钮文字和页脚。请保留缩进，含英文冒号加空格的值用双引号括起来。
- `email` 可填网址或邮箱地址。修改 `updated` 可更新页脚日期。
- 第二条分隔线到第一个一级标题之间是个人简介，空一行可另起一段。
- 在对应年份或分类下加一行 `- One paper accepted by ...`。论文中用 `**Botao Peng**` 加粗姓名，用 `[PDF](/files/paper.pdf)` 添加链接。
- 一级标题会按顺序生成导航。改标题时保留 `{#news}` 等标记，已有链接就能继续用。要加栏目，可另起一段写 `# Teaching {#teaching}`。要缩短导航文字，可在 `nav_labels` 下仿照 `projects: Projects` 添加一行。

## 本地预览

安装 Jekyll 3.10 和 kramdown-parser-gfm 后，在仓库根目录运行 `jekyll serve`，打开 http://localhost:4000/ 。首页布局在 `_layouts/home.html`，样式在 `assets/css/home.css`，菜单交互在 `assets/js/home.js`。请保留 Jekyll 构建，不要添加 `.nojekyll`。

Existing secondary pages are preserved as static snapshots at their previous
URLs. They use the archived `assets/css/main.css` and `assets/js/main.min.js`
assets alongside their original images, fonts, and files. See `LICENSE` for
the original theme attribution.
