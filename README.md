# 《城市，是一个个摊位》—— 一封写给思琦的回信

一个森系、可滚动的图文网页书信。从巴黎的「城市性」，到成都的「过森日」。
口吻：游鸿哥写给思琦。基调：温暖明亮、感谢与惊喜。

## 文件结构

```
letter-to-siqi/
├── index.html   # 全部正文与结构（中文书信）
├── styles.css   # 森系视觉系统 / 排版 / 响应式 / 动效
├── script.js    # 3D 拆信开场、滚动揭示、封面视差、音乐控件、画廊灯箱
├── images/      # 思琦在过森日现场拍的照片（img-<编号>.jpg）
└── audio/       # 背景音乐 nutswave-forest.mp3（果壳风铃 · SUNO 森林音乐）
```

背景音乐会在「拆信」那一下开始播放（借用点击手势绕过浏览器自动播放限制）；右下角有个小圆钮可随时播放/暂停。

## 本地预览

直接双击 `index.html` 即可在浏览器打开。
若个别浏览器对本地字体/图片有限制，用一个最简单的本地服务器更稳：

```bash
cd letter-to-siqi
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 部署到 GitHub Pages（拿到一个可发给思琦的链接）

1. 新建一个仓库，例如 `letter-to-siqi`，把本文件夹内所有文件（含 `images/`）推上去。
2. 仓库 Settings → Pages → Source 选 `main` 分支、根目录 `/`，保存。
3. 稍等片刻，访问 `https://<你的用户名>.github.io/letter-to-siqi/`。

所有资源都用相对路径，放在仓库根目录或子路径都能正常打开。

## 想改文字

所有文案都在 `index.html` 里，按章节排列，直接改中文即可。
- 引文（聊天原话）在 `<blockquote class="quote">` 里。
- 落款在 `.signature`。
- 后记便签在 `.notes` 列表里。

字体沿用了你那份法国报告的搭配：正文「霞鹜文楷 LXGW WenKai」、标题/引文「思源宋体 Noto Serif SC」、西文点睛「Playfair Display」。
