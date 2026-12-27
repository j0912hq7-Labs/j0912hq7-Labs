# j0912hq7

[![j0912hq7 的银色金属签名](docs/media/name.webp)](https://j0912hq7-labs.github.io/j0912hq7-Labs/)

我是在韩国生活的中国开发者。我用 Rust 做桌面和系统工具，也做 After Effects 插件、真人 MV 工作流和写歌工具。

[个人网站](https://j0912hq7-labs.github.io/j0912hq7-Labs/) · **[体验网页桌面](https://j0912hq7-labs.github.io/RustWindows11/#desktop)** · [联系](#contact)　|　**中文** · [English](README.en.md) · [한국어](README.ko.md)

[RustWindows11](#rustwindows11) · [Dove](#dove) · [NineGates](#ninegates) · [suno-producer](#suno-producer)

<a id="rustwindows11"></a>

<h2><a href="https://j0912hq7-labs.github.io/RustWindows11/">RustWindows11</a></h2>

RustWindows11 将 Windows Server 预览版转为桌面系统，使用 Rust 实现的 Arke 和 Argus 接管开始菜单、任务栏、文件管理器和任务管理器。内核、驱动和系统设置仍沿用 Windows。

在浏览器里打开开始菜单和任务栏。先在宽屏上打开两个窗口，再按住 <kbd>Alt</kbd> 按 <kbd>Q</kbd>，松开 <kbd>Alt</kbd> 切过去，或把窗口拖到屏幕边缘分屏。快拉、慢拉和转向会改变金属回流的样子。文件操作只影响网页里的演示文件。

我把八个常用程序放进了开始菜单。可以先打开 Arke 和 Argus，再试记事本、Windows PowerShell、命令提示符、事件查看器、画图和截图工具。右键点击开始菜单里的应用可以固定到任务栏，右键点击桌面空白处可以新建文件夹。

<p align="center"><a href="https://j0912hq7-labs.github.io/RustWindows11/">项目官网</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/RustWindows11">源码</a></p>

<p align="center"><a href="https://j0912hq7-labs.github.io/RustWindows11/#desktop"><img src="https://raw.githubusercontent.com/j0912hq7-Labs/RustWindows11/main/docs/readme/sv09-motion.webp" width="846" alt="SV09 网页桌面中打开了任务切换界面，叠在窗口和液态金属壁纸上"></a><br><sub><a href="https://j0912hq7-labs.github.io/RustWindows11/#desktop">SV09 网页桌面实录 · 点击进入体验</a></sub></p>

<details>
<summary>展开查看 SV09 虚拟机实录</summary>
<br>
<p align="center"><a href="https://j0912hq7-labs.github.io/RustWindows11/"><picture><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="readme/window-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="readme/window-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="readme/window-light.avif"><img src="readme/window-light.webp" width="90%" alt="金属窗框内播放原版 SV09 桌面实录，开始菜单在屏幕左下方展开"></picture></a></p>
</details>

<a id="dove"></a>

<h2><a href="https://j0912hq7-labs.github.io/Dove-After-Effects-in-Rust/">Dove</a></h2>

After Effects 的转场与运镜插件，内含 121 个效果，计算核心用 Rust 实现。点选预设即可将效果放在切点上，转场期间前后两个镜头继续播放。

<p align="center"><a href="https://j0912hq7-labs.github.io/Dove-After-Effects-in-Rust/">查看效果</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/Dove-After-Effects-in-Rust">源码</a></p>

<p align="center"><a href="https://j0912hq7-labs.github.io/Dove-After-Effects-in-Rust/"><picture><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="readme/pan-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="readme/pan-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="readme/pan-light.avif"><img src="readme/pan-light.webp" width="90%" alt="香槟色丝带扫过巧克力板，小块上亮起在 After Effects 中渲染的效果画面"></picture></a></p>

<a id="ninegates"></a>

<h2><a href="https://j0912hq7-labs.github.io/NineGates-MV-Workflow-on-Tela/">NineGates</a></h2>

基于 Tela 的真人 MV 工作流。九个阶段逐步审批，包含拍摄、剪辑与制作交接。实测在 RTX 5080 上，4.46 秒镜头用 202 秒生成母版。

<p align="center"><a href="https://j0912hq7-labs.github.io/NineGates-MV-Workflow-on-Tela/">查看工作流</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/NineGates-MV-Workflow-on-Tela">源码</a></p>

<p align="center"><a href="https://j0912hq7-labs.github.io/NineGates-MV-Workflow-on-Tela/"><picture><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="readme/gates-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="readme/gates-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="readme/gates-light.avif"><img src="readme/gates-light.webp" width="90%" alt="九道镜面金属门相套，最深处亮着一块竖屏"></picture></a></p>

<a id="suno-producer"></a>

<h2><a href="https://j0912hq7-labs.github.io/suno-producer/">suno-producer</a></h2>

为 Claude Code 制作的歌曲创作技能。写制作方案、歌词和提示词，交给 Suno 生成，再在本机混音和做母带。本地后期刚加入，欢迎一起打磨。

<p align="center"><a href="https://j0912hq7-labs.github.io/suno-producer/">查看制作流程</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/suno-producer">源码</a></p>

<p align="center"><a href="https://j0912hq7-labs.github.io/suno-producer/"><picture><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="readme/record-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="readme/record-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="readme/record-light.avif"><img src="readme/record-light.webp" width="90%" alt="金属唱片转动，化开后又凝回唱片"></picture></a></p>

<a id="contact"></a>

## 联系

欢迎聊系统、剪辑、界面和音乐。微信 <b>IXX7oqIZ</b>，添加时请注明来自 GitHub。中文、英文、韩文都可以。

<p align="center"><img src="readme/qr.png" width="150" alt="微信二维码"></p>

<details>
<summary>动画与实录说明</summary>
<br>
<p>金属字标、巧克力、门和唱片是为页面制作的三维动画。巧克力块上的效果小图在 AE 2027 中用插件渲染。折叠区域中的金属窗框内是 SV09 虚拟机实录。Suno 生成和本地后期分别计时。</p>
<p align="center"><a href="https://j0912hq7-labs.github.io/j0912hq7-Labs/"><picture><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="readme/name-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="readme/name-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="readme/name-light.avif"><img src="readme/name-light.webp" width="90%" alt="液态金属形成 j0912hq7 字标的原始动画"></picture></a></p>
</details>
