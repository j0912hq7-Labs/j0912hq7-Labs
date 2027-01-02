<p align="center"><a href="https://j0912hq7-labs.github.io/j0912hq7-Labs/"><img width="100%" src="images/studio-profile-zh.webp" alt="j0912hq7 Labs · 我写代码，也做影像。"></a></p>

[个人官网](https://j0912hq7-labs.github.io/j0912hq7-Labs/) · **中文** · [English](README.en.md) · [한국어](README.ko.md) · [金属湖展廊](https://j0912hq7-labs.github.io/j0912hq7-Labs/#gallery)

你好，我是 **j0912hq7**，一名在韩国生活的中国开发者。我给 Agent 定规则，用 Rust 重写 Windows 桌面组件，也为剪辑和音乐制作开发工具。

<p align="center"><a href="https://j0912hq7-labs.github.io/Apex-Dispatch/"><img width="49%" src="images/studio-apex-zh.webp" alt="极限调度 Apex Dispatch"></a> <a href="https://j0912hq7-labs.github.io/RustWindows11/"><img width="49%" src="images/studio-rust-zh.webp" alt="RustWindows11"></a></p>

<a id="apex-dispatch"></a>

## 极限调度 Apex Dispatch

只要现有客户端能读取 `AGENTS.md`，把规则写进项目就能开始，无需另装 Apex。**一个模型、一个 Agent** 负责执行和验证，省下重复调用的算力。

需要多模型复核时，再接入 Magpie。每项任务的示例上限为 **GPT-6.3 最多 2 轮、Grok 最多 1 轮、Opus 5.6 最多 1 轮**。Markdown 提供工作规则。安装版默认按消息复核，不会自动按任务累计这些次数。

[AGENTS.md 配置示例](https://j0912hq7-labs.github.io/Apex-Dispatch/#markdown) · [项目官网](https://j0912hq7-labs.github.io/Apex-Dispatch/) · [GitHub 仓库](https://github.com/j0912hq7-Labs/Apex-Dispatch) · [Windows 发布页](https://github.com/j0912hq7-Labs/Apex-Dispatch/releases/latest)

## RustWindows11

RustWindows11 在 Windows Server 预览版上运行用 Rust 编写的桌面组件。Arke 提供开始菜单、任务栏和文件管理，Argus 提供任务管理器。内核、驱动和系统设置由 Windows 提供。

网页演示模拟桌面交互。可以按 <kbd>Alt</kbd> + <kbd>Q</kbd> 切换窗口，也可以把窗口拖到屏幕边缘分屏，看看金属壁纸如何随拖动速度变化。文件操作只作用于演示文件。

[打开网页演示](https://j0912hq7-labs.github.io/RustWindows11/#desktop) · [项目官网](https://j0912hq7-labs.github.io/RustWindows11/) · [GitHub 仓库](https://github.com/j0912hq7-Labs/RustWindows11)

<details>
<summary>看 SV09 桌面实录</summary>

<p align="center"><a href="https://j0912hq7-labs.github.io/RustWindows11/#desktop"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/windows-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/windows-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/windows-s-light.avif"><source media="(max-width: 600px)" srcset="images/windows-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/windows-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/windows-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/windows-light.avif"><img width="100%" src="images/windows-light.webp" alt="金属湖边的一扇窗，里面是 SV09 桌面的实拍：开始菜单打开，正在搜索画图"></picture></a></p>

</details>

<p><sub><a href="https://github.com/j0912hq7-Labs/RustWindows11/blob/main/LICENSE" title="RustWindows11 · MIT 仅适用于我的原创部分">MIT 仅适用于我的原创部分</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/RustWindows11/blob/main/NOTICE.md" title="RustWindows11 · 第三方内容沿用原许可">第三方内容沿用原许可</a></sub></p>

## Smopuim 5.0.0 · Windows x64

![Smopuim 5.0.0](assets/smopuim-5.png)

定制 Windows 离线映像，调整功能和服务，集成驱动与更新，导出前先做只读预演。

在受支持的离线映像上，命令行可以原地无损压缩 WinSxS 文件。图形界面构建导出会跳过这一步。无损仅指文件内容。

[官网](https://j0912hq7-labs.github.io/Smopuim/) · [五张实拍](https://j0912hq7-labs.github.io/Smopuim/#tour) · [源码](https://github.com/j0912hq7-Labs/Smopuim) · [版本与附件](https://github.com/j0912hq7-Labs/Smopuim/releases) · [已知问题与验证进度](https://github.com/j0912hq7-Labs/Smopuim/blob/HEAD/KNOWN_ISSUES.md) · [一起完善 Smopuim](https://github.com/j0912hq7-Labs/Smopuim/blob/HEAD/CONTRIBUTING.md)

<details>
<summary>实拍界面导览 · 展开或收起动图</summary>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/smopuim-5.png">
  <img src="assets/smopuim-tour.gif" alt="预设、功能、服务、集成和导出五张真实界面按顺序演示，窗口外是步骤指示。">
</picture>

动图由五张界面实拍组成，截图时尚未载入映像。图中没有执行或压缩结果。

</details>

[打开可暂停的交互导览](https://j0912hq7-labs.github.io/Smopuim/#tour)

## 更多作品

[Dove](#dove) · [NineGates](#ninegates) · [suno-producer](#suno-producer) · [PixelBlock MV](#pixel)

<br><a id="dove"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/Dove-After-Effects-in-Rust/"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/dove-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/dove-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/dove-s-light.avif"><source media="(max-width: 600px)" srcset="images/dove-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/dove-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/dove-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/dove-light.avif"><img width="100%" src="images/dove-light.webp" alt="金属湖边的一扇窗，香槟色丝带扫过一整板巧克力，小块上亮出插件的效果画面"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/dove-zh-dark.svg"><img width="846" src="images/dove-zh-light.svg" alt="Dove · 切点，化开了"></picture></h3>

After Effects 的转场和运镜插件，121 个效果，计算核心用 Rust 写。点一张预设，效果就落在切点上，转场时前后两个镜头都继续播放。

<p><a href="https://j0912hq7-labs.github.io/Dove-After-Effects-in-Rust/"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-dove-zh-dark.svg"><img height="40" src="images/go-dove-zh-light.svg" alt="掰一块看看"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/Dove-After-Effects-in-Rust"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-zh-dark.svg"><img height="40" src="images/go-repo-zh-light.svg" alt="GitHub 仓库"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/Dove-After-Effects-in-Rust/blob/main/LICENSE" title="Dove · MIT 仅适用于我的原创部分">MIT 仅适用于我的原创部分</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/Dove-After-Effects-in-Rust/blob/main/NOTICE.md" title="Dove · 第三方内容沿用原许可">第三方内容沿用原许可</a></sub></p>

<br><a id="ninegates"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/NineGates-MV-Workflow-on-Tela/"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/gates-lake-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/gates-lake-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/gates-lake-s-light.avif"><source media="(max-width: 600px)" srcset="images/gates-lake-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/gates-lake-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/gates-lake-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/gates-lake-light.avif"><img width="100%" src="images/gates-lake-light.webp" alt="金属湖边的一扇窗，镜头穿过一间间亮着灯的房间，从深蓝走向橙红，尽头是白光"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/gates-zh-dark.svg"><img width="846" src="images/gates-zh-light.svg" alt="NineGates · 九道门，一支真人 MV"></picture></h3>

跑在 Tela 上的真人 MV 工作流，每一步都等你点头。9.0 起，你可以照平常那样跟它说话，它每记一笔都念给你听。

实测在 RTX 5080 上，4.46 秒的镜头用 202 秒出母版（7.1 时测的，9.0 没有换引擎和模型）。

<p><a href="https://j0912hq7-labs.github.io/NineGates-MV-Workflow-on-Tela/"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-gates-zh-dark.svg"><img height="40" src="images/go-gates-zh-light.svg" alt="走进九道门"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/NineGates-MV-Workflow-on-Tela"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-zh-dark.svg"><img height="40" src="images/go-repo-zh-light.svg" alt="GitHub 仓库"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/NineGates-MV-Workflow-on-Tela/blob/main/LICENSE" title="NineGates · MIT 仅适用于我的原创部分">MIT 仅适用于我的原创部分</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/NineGates-MV-Workflow-on-Tela/blob/main/NOTICE.md" title="NineGates · 第三方内容沿用原许可">第三方内容沿用原许可</a></sub></p>

<br><a id="suno-producer"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/suno-producer/"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/suno-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/suno-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/suno-s-light.avif"><source media="(max-width: 600px)" srcset="images/suno-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/suno-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/suno-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/suno-light.avif"><img width="100%" src="images/suno-light.webp" alt="金属湖边的一扇窗，提示词排成一张唱片，散成一格格的词，再画成线稿，最后变成金属"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/suno-zh-dark.svg"><img width="846" src="images/suno-zh-light.svg" alt="suno-producer · 几秒生成发行级的音乐"></picture></h3>

Claude Code 的做歌 skill。先写方案、歌词和提示词，交给 Suno 生成，再在你自己的电脑上拆轨、修音、混音、做母带。

后期刚整套换新，拆得更干净，扒谱更准。还在打磨，希望和大家一起完善。

<p><a href="https://j0912hq7-labs.github.io/suno-producer/"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-suno-zh-dark.svg"><img height="40" src="images/go-suno-zh-light.svg" alt="看它怎么做歌"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/suno-producer"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-zh-dark.svg"><img height="40" src="images/go-repo-zh-light.svg" alt="GitHub 仓库"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/suno-producer/blob/main/LICENSE" title="suno-producer · MIT 仅适用于我的原创部分">MIT 仅适用于我的原创部分</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/suno-producer/blob/main/NOTICE.md" title="suno-producer · 第三方内容沿用原许可">第三方内容沿用原许可</a></sub></p>

<br><a id="pixel"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/PixelBlock-MV/"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/pixel-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/pixel-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/pixel-s-light.avif"><source media="(max-width: 600px)" srcset="images/pixel-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/pixel-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/pixel-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/pixel-light.avif"><img width="100%" src="images/pixel-light.webp" alt="海边的灯塔从三维方块切换成像素画，守灯人提着灯走入近景"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/pixel-zh-dark.svg"><img width="846" src="images/pixel-zh-light.svg" alt="像素风方块MV · 一首歌， 两个世界"></picture></h3>

远看，方块搭起整座灯塔。走近，守灯人举起一盏像素小灯。PixelBlock MV 让两种画风跟着同一条歌词时间轴切换，横竖屏各有自己的机位。

<p><a href="https://j0912hq7-labs.github.io/PixelBlock-MV/#film"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-pixel-zh-dark.svg"><img height="40" src="images/go-pixel-zh-light.svg" alt="看 12 秒样片"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/PixelBlock-MV"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-zh-dark.svg"><img height="40" src="images/go-repo-zh-light.svg" alt="GitHub 仓库"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/PixelBlock-MV/blob/main/LICENSE" title="PixelBlock MV · MIT 仅适用于我的原创部分">MIT 仅适用于我的原创部分</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/PixelBlock-MV/blob/main/NOTICE.md" title="PixelBlock MV · 第三方内容沿用原许可">第三方内容沿用原许可</a></sub></p>

<br><a id="contact"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/j0912hq7-Labs/#contact"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/card-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/card-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/card-s-light.avif"><source media="(max-width: 600px)" srcset="images/card-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/card-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/card-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/card-light.avif"><img width="100%" src="images/card-light.webp" alt="立在金属湖边的微信二维码"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/hello-zh-dark.svg"><img width="846" src="images/hello-zh-light.svg" alt="微信 · 来聊聊"></picture></h3>

系统、剪辑、界面、音乐，都可以聊。加微信 <b>IXX7oqIZ</b> 时说一声从 GitHub 来的。中文、英文、韩文都行。

<br><p><sub>灯塔一段由 PixelBlock MV 的示例工程在本机渲染。 页面里的金属、巧克力、九间房和唱片是为页面做的三维动画，不是插件的效果，也不是工作流拍出的画面。巧克力块上的小图是插件在 AE 2027 里渲染的。桌面窗口里是 SV09 桌面的实拍。“几秒”指 Suno 生成那一步，本地后期另外计时。</sub></p>
