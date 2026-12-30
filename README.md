<h3 align="center"><a href="https://j0912hq7-labs.github.io/j0912hq7-Labs/"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/lake-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/lake-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/lake-s-light.avif"><source media="(max-width: 600px)" srcset="images/lake-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/lake-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/lake-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/lake-light.avif"><img width="100%" src="images/lake-light.webp" alt="湖面上有五扇窗，分别通往 RustWindows11、Dove、NineGates、suno-producer 和 PixelBlock MV。"></picture></a></h3>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/hi-zh-dark.svg"><img width="846" src="images/hi-zh-light.svg" alt="你好 · 写桌面工具，也做影像"></picture></h3>

我是在韩国生活的中国开发者。用 Rust 写 Windows 桌面和剪辑插件，也做音乐工具，拍真人和像素 MV。

<p><a href="https://j0912hq7-labs.github.io/RustWindows11/#desktop"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-launch-zh-dark.svg"><img height="40" src="images/go-launch-zh-light.svg" alt="打开网页桌面"></picture></a>&nbsp;&nbsp;<a href="https://j0912hq7-labs.github.io/j0912hq7-Labs/"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-site-zh-dark.svg"><img height="40" src="images/go-site-zh-light.svg" alt="个人官网"></picture></a></p>

<p><picture><source media="(prefers-color-scheme: dark)" srcset="images/lang-zh-on-dark.svg"><img height="30" src="images/lang-zh-on-light.svg" alt="中文"></picture>&nbsp;<a href="README.en.md"><picture><source media="(prefers-color-scheme: dark)" srcset="images/lang-en-off-dark.svg"><img height="30" src="images/lang-en-off-light.svg" alt="English"></picture></a>&nbsp;<a href="README.ko.md"><picture><source media="(prefers-color-scheme: dark)" srcset="images/lang-ko-off-dark.svg"><img height="30" src="images/lang-ko-off-light.svg" alt="한국어"></picture></a></p>

<p><b>作品导航</b> &nbsp; <a href="#apex-dispatch">Apex Dispatch</a>&nbsp; · &nbsp;<a href="#rustwindows11">RustWindows11</a>&nbsp; · &nbsp;<a href="#dove">Dove</a>&nbsp; · &nbsp;<a href="#ninegates">NineGates</a>&nbsp; · &nbsp;<a href="#suno-producer">suno-producer</a>&nbsp; · &nbsp;<a href="#pixel">PixelBlock MV</a></p>

<br><a id="apex-dispatch"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/Apex-Dispatch/"><img width="100%" src="https://j0912hq7-labs.github.io/Apex-Dispatch/cover.png" alt="极限调度 · Apex Dispatch · 黑色底上，铬银色的字母 A 掠过一道薄荷绿光。"></a></p>

<h3>极限调度 · Apex Dispatch &nbsp;·&nbsp; Windows x64</h3>

**管住 Agent，省下算力。** 在原客户端里先定目标和验收标准，再决定要不要调用模型。比如 42 行重复日志加 1 条报错，极限调度在本机就能精简成 3 行，报错原样保留。

**配上 Magpie，才是满血版。** 六类任务，每轮先选一个合适的模型。翻译用轻量模型，追查跨模块故障时再提高推理强度。分类本身不额外调用模型。在线模型可能接收完整上下文并计费。

<p><a href="https://j0912hq7-labs.github.io/Apex-Dispatch/"><b>项目官网</b></a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/Apex-Dispatch/releases/latest">下载 Windows x64 版</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/Apex-Dispatch">GitHub 仓库</a></p>

<br><a id="rustwindows11"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/RustWindows11/#desktop"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/windows-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/windows-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/windows-s-light.avif"><source media="(max-width: 600px)" srcset="images/windows-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/windows-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/windows-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/windows-light.avif"><img width="100%" src="images/windows-light.webp" alt="金属湖边的一扇窗，里面是 SV09 桌面的实拍：开始菜单打开，正在搜索画图"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/windows-zh-dark.svg"><img width="846" src="images/windows-zh-light.svg" alt="RustWindows11 · 用 Rust 重写 Windows 桌面"></picture></h3>

把 Windows Server 预览版转成桌面系统。用 Rust 写的 Arke 接管开始菜单、任务栏和文件管理，Argus 接管任务管理器；内核、驱动和系统设置仍沿用 Windows。

在浏览器里就能试。打开两个窗口，按住 <kbd>Alt</kbd> 按 <kbd>Q</kbd> 切换，或者把窗口拖到屏幕边缘分屏；拖得快慢不同，金属壁纸流回来的样子也不同。文件操作只影响网页里的演示文件。

<p><a href="https://j0912hq7-labs.github.io/RustWindows11/#desktop"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-windows-zh-dark.svg"><img height="40" src="images/go-windows-zh-light.svg" alt="打开网页桌面"></picture></a>&nbsp;&nbsp;<a href="https://j0912hq7-labs.github.io/RustWindows11/"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-home-zh-dark.svg"><img height="40" src="images/go-home-zh-light.svg" alt="项目官网"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/RustWindows11"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-zh-dark.svg"><img height="40" src="images/go-repo-zh-light.svg" alt="GitHub 仓库"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/RustWindows11/blob/main/LICENSE" title="RustWindows11 · MIT 仅适用于我的原创部分">MIT 仅适用于我的原创部分</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/RustWindows11/blob/main/NOTICE.md" title="RustWindows11 · 第三方内容沿用原许可">第三方内容沿用原许可</a></sub></p>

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
