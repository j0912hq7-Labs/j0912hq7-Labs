<p align="center"><a href="https://j0912hq7-labs.github.io/j0912hq7-Labs/ko.html"><img width="100%" src="images/studio-profile-ko.webp" alt="j0912hq7 Labs · 코드를 쓰고 영상을 만듭니다."></a></p>

[개인 사이트](https://j0912hq7-labs.github.io/j0912hq7-Labs/ko.html) · [中文](README.md) · [English](README.en.md) · **한국어** · [호수 갤러리](https://j0912hq7-labs.github.io/j0912hq7-Labs/ko.html#gallery)

안녕하세요. 한국에 사는 중국인 개발자 **j0912hq7**입니다. AI 에이전트의 작업 규칙을 설계하고 Rust로 Windows 데스크톱 구성 요소를 다시 만듭니다. 영상 편집과 음악 제작을 위한 도구도 개발합니다.

<p align="center"><a href="https://j0912hq7-labs.github.io/Apex-Dispatch/ko.html"><img width="49%" src="images/studio-apex-ko.webp" alt="Apex Dispatch"></a> <a href="https://j0912hq7-labs.github.io/RustWindows11/ko.html"><img width="49%" src="images/studio-rust-ko.webp" alt="RustWindows11"></a></p>

## Apex Dispatch

사용 중인 클라이언트가 `AGENTS.md`를 읽는다면 Apex 앱을 따로 설치할 필요가 없습니다. 프로젝트에 규칙을 추가하면 **모델 하나와 에이전트 하나**가 실행과 검증을 맡아 중복 호출을 줄입니다.

다른 모델의 검토가 필요할 때 Magpie를 연결하세요. 작업당 상한 예시는 **GPT-6.3 최대 2회, Grok 최대 1회, Opus 5.6 최대 1회**입니다. Markdown은 지침을 제공합니다. 설치형 도구는 기본적으로 메시지마다 검토를 요청하며 작업별 누적 횟수를 자동으로 제한하지 않습니다.

[AGENTS.md 설정 예시](https://j0912hq7-labs.github.io/Apex-Dispatch/ko.html#markdown) · [프로젝트 소개](https://j0912hq7-labs.github.io/Apex-Dispatch/ko.html) · [GitHub 저장소](https://github.com/j0912hq7-Labs/Apex-Dispatch) · [Windows 릴리스](https://github.com/j0912hq7-Labs/Apex-Dispatch/releases/latest)

## RustWindows11

RustWindows11은 Rust로 작성한 데스크톱 구성 요소를 Windows Server 프리뷰에서 실행합니다. Arke는 시작 메뉴, 작업 표시줄, 파일 관리를 담당하고 Argus는 작업 관리자 역할을 합니다. 커널, 드라이버, 시스템 설정은 Windows에서 제공합니다.

웹 데모는 데스크톱 동작을 시뮬레이션합니다. <kbd>Alt</kbd> + <kbd>Q</kbd>로 창을 전환하거나 창을 화면 가장자리로 끌어 분할해 보세요. 창을 끄는 속도에 따라 금속 배경의 움직임이 달라집니다. 파일 작업은 데모용 파일에만 적용됩니다.

[웹 데모 열기](https://j0912hq7-labs.github.io/RustWindows11/ko.html#desktop) · [프로젝트 사이트](https://j0912hq7-labs.github.io/RustWindows11/ko.html) · [GitHub 저장소](https://github.com/j0912hq7-Labs/RustWindows11)

<details>
<summary>SV09 데스크톱 녹화 영상 보기</summary>

<p align="center"><a href="https://j0912hq7-labs.github.io/RustWindows11/ko.html#desktop"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/windows-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/windows-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/windows-s-light.avif"><source media="(max-width: 600px)" srcset="images/windows-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/windows-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/windows-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/windows-light.avif"><img width="100%" src="images/windows-light.webp" alt="금속 호숫가에 선 창. 안에는 시작 메뉴를 열고 그림판을 검색하는 SV09 데스크톱 실제 화면이 나옵니다"></picture></a></p>

</details>

<p><sub><a href="https://github.com/j0912hq7-Labs/RustWindows11/blob/main/LICENSE" title="RustWindows11 · 제가 직접 만든 부분에만 MIT가 적용됩니다">제가 직접 만든 부분에만 MIT가 적용됩니다</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/RustWindows11/blob/main/NOTICE.md" title="RustWindows11 · 제3자 자료는 기존 라이선스를 따릅니다">제3자 자료는 기존 라이선스를 따릅니다</a></sub></p>

## Smopuim 5.0.0 · Windows x64

![Smopuim 5.0.0](assets/smopuim-5.png)

오프라인 Windows 이미지의 기능과 서비스를 조정하고 드라이버와 업데이트를 추가하세요. 내보내기 전 읽기 전용 미리 보기로 검토할 수 있습니다.

지원되는 오프라인 이미지에서 명령줄로 WinSxS 파일을 원래 위치에서 무손실 압축합니다. GUI 빌드와 내보내기는 이 단계를 건너뜁니다. 무손실은 파일 내용에만 해당합니다.

[공식 사이트](https://j0912hq7-labs.github.io/Smopuim/ko.html) · [화면 다섯 장](https://j0912hq7-labs.github.io/Smopuim/ko.html#tour) · [소스 코드](https://github.com/j0912hq7-Labs/Smopuim) · [릴리스](https://github.com/j0912hq7-Labs/Smopuim/releases) · [알려진 문제와 검증 현황](https://github.com/j0912hq7-Labs/Smopuim/blob/HEAD/KNOWN_ISSUES.md) · [Smopuim을 함께 개선해요](https://github.com/j0912hq7-Labs/Smopuim/blob/HEAD/CONTRIBUTING.md)

<details>
<summary>실제 화면 5단계 둘러보기</summary>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/smopuim-5.png">
  <img src="assets/smopuim-tour.gif" alt="프리셋, 기능, 서비스, 통합, 내보내기 순서로 실제 화면 다섯 장이 표시됩니다.">
</picture>

이미지를 불러오기 전에 촬영한 실제 화면 다섯 장입니다. 실행 또는 압축 결과는 표시되지 않습니다.

</details>

[재생과 일시 정지가 가능한 가이드 열기](https://j0912hq7-labs.github.io/Smopuim/ko.html#tour)

## 다른 프로젝트

[Dove](#dove) · [NineGates](#ninegates) · [suno-producer](#suno-producer) · [PixelBlock MV](#pixel)

<br><a id="dove"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/Dove-After-Effects-in-Rust/ko.html"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/dove-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/dove-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/dove-s-light.avif"><source media="(max-width: 600px)" srcset="images/dove-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/dove-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/dove-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/dove-light.avif"><img width="100%" src="images/dove-light.webp" alt="금속 호숫가에 선 창. 샴페인색 실크가 초콜릿 판을 쓸고 지나가면 조각마다 플러그인 효과 화면이 나타납니다"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/dove-ko-dark.svg"><img width="846" src="images/dove-ko-light.svg" alt="Dove · 컷이 녹는다"></picture></h3>

After Effects용 전환·카메라 무브 플러그인입니다. 효과는 121개, 계산 코어는 Rust로 만들었습니다. 프리셋을 누르면 컷 지점에 효과가 들어가고, 전환 중에도 앞뒤 장면이 계속 재생됩니다.

<p><a href="https://j0912hq7-labs.github.io/Dove-After-Effects-in-Rust/ko.html"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-dove-ko-dark.svg"><img height="40" src="images/go-dove-ko-light.svg" alt="한 조각 떼어 보기"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/Dove-After-Effects-in-Rust"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-ko-dark.svg"><img height="40" src="images/go-repo-ko-light.svg" alt="GitHub 저장소"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/Dove-After-Effects-in-Rust/blob/main/LICENSE" title="Dove · 제가 직접 만든 부분에만 MIT가 적용됩니다">제가 직접 만든 부분에만 MIT가 적용됩니다</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/Dove-After-Effects-in-Rust/blob/main/NOTICE.md" title="Dove · 제3자 자료는 기존 라이선스를 따릅니다">제3자 자료는 기존 라이선스를 따릅니다</a></sub></p>

<br><a id="ninegates"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/NineGates-MV-Workflow-on-Tela/ko.html"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/gates-lake-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/gates-lake-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/gates-lake-s-light.avif"><source media="(max-width: 600px)" srcset="images/gates-lake-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/gates-lake-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/gates-lake-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/gates-lake-light.avif"><img width="100%" src="images/gates-lake-light.webp" alt="금속 호숫가에 선 창. 카메라가 불 켜진 방을 하나씩 지나며 짙은 파랑에서 주황으로, 끝의 흰빛으로 나아갑니다"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/gates-ko-dark.svg"><img width="846" src="images/gates-ko-light.svg" alt="NineGates · 아홉 개의 문, 실사 MV 한 편"></picture></h3>

Tela에서 돌아가는 실사 MV 워크플로이고, 단계마다 당신의 승인을 기다립니다. 9.0부터는 평소처럼 말하면 되고, 기록할 때마다 다시 읽어 줍니다.

RTX 5080에서 4.46초 컷을 202초 만에 마스터로 뽑았습니다(7.1에서 측정, 9.0은 엔진과 모델이 같습니다).

<p><a href="https://j0912hq7-labs.github.io/NineGates-MV-Workflow-on-Tela/ko.html"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-gates-ko-dark.svg"><img height="40" src="images/go-gates-ko-light.svg" alt="아홉 개의 문 지나가기"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/NineGates-MV-Workflow-on-Tela"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-ko-dark.svg"><img height="40" src="images/go-repo-ko-light.svg" alt="GitHub 저장소"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/NineGates-MV-Workflow-on-Tela/blob/main/LICENSE" title="NineGates · 제가 직접 만든 부분에만 MIT가 적용됩니다">제가 직접 만든 부분에만 MIT가 적용됩니다</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/NineGates-MV-Workflow-on-Tela/blob/main/NOTICE.md" title="NineGates · 제3자 자료는 기존 라이선스를 따릅니다">제3자 자료는 기존 라이선스를 따릅니다</a></sub></p>

<br><a id="suno-producer"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/suno-producer/ko.html"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/suno-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/suno-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/suno-s-light.avif"><source media="(max-width: 600px)" srcset="images/suno-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/suno-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/suno-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/suno-light.avif"><img width="100%" src="images/suno-light.webp" alt="금속 호숫가에 선 창. 프롬프트로 짠 음반이 낱말로 흩어지고, 선화가 되었다가 금속으로 바뀝니다"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/suno-ko-dark.svg"><img width="846" src="images/suno-ko-light.svg" alt="suno-producer · 몇 초면 나오는 발매급 음악"></picture></h3>

노래를 만드는 Claude Code 스킬입니다. 기획, 가사, 프롬프트를 쓰고 Suno에 맡긴 뒤, 내 컴퓨터에서 스템 분리, 음정 보정, 믹싱, 마스터링까지 합니다.

후반 작업을 통째로 바꿔 스템은 더 깨끗하고 채보는 더 정확해졌습니다. 아직 다듬는 중이니 함께 만들어 가면 좋겠습니다.

<p><a href="https://j0912hq7-labs.github.io/suno-producer/ko.html"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-suno-ko-dark.svg"><img height="40" src="images/go-suno-ko-light.svg" alt="노래 만드는 과정 보기"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/suno-producer"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-ko-dark.svg"><img height="40" src="images/go-repo-ko-light.svg" alt="GitHub 저장소"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/suno-producer/blob/main/LICENSE" title="suno-producer · 제가 직접 만든 부분에만 MIT가 적용됩니다">제가 직접 만든 부분에만 MIT가 적용됩니다</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/suno-producer/blob/main/NOTICE.md" title="suno-producer · 제3자 자료는 기존 라이선스를 따릅니다">제3자 자료는 기존 라이선스를 따릅니다</a></sub></p>

<br><a id="pixel"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/PixelBlock-MV/ko.html"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/pixel-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/pixel-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/pixel-s-light.avif"><source media="(max-width: 600px)" srcset="images/pixel-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/pixel-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/pixel-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/pixel-light.avif"><img width="100%" src="images/pixel-light.webp" alt="블록으로 쌓은 등대가 픽셀 아트로 바뀌고 등대지기가 등불을 듭니다."></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/pixel-ko-dark.svg"><img width="846" src="images/pixel-ko-light.svg" alt="PixelBlock MV · 노래 한 곡, 두 개의 세계"></picture></h3>

멀리서는 블록으로 쌓은 등대가 보이고, 가까이 다가가면 픽셀로 그린 등대지기가 등불을 듭니다. 하나의 가사 타임라인에 맞춰 두 세계를 오가며 가로와 세로 화면의 구도를 따로 잡습니다.

<p><a href="https://j0912hq7-labs.github.io/PixelBlock-MV/ko.html#film"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-pixel-ko-dark.svg"><img height="40" src="images/go-pixel-ko-light.svg" alt="12초 영상 보기"></picture></a>&nbsp;&nbsp;<a href="https://github.com/j0912hq7-Labs/PixelBlock-MV"><picture><source media="(prefers-color-scheme: dark)" srcset="images/go-repo-ko-dark.svg"><img height="40" src="images/go-repo-ko-light.svg" alt="GitHub 저장소"></picture></a><br><sub><a href="https://github.com/j0912hq7-Labs/PixelBlock-MV/blob/main/LICENSE" title="PixelBlock MV · 제가 직접 만든 부분에만 MIT가 적용됩니다">제가 직접 만든 부분에만 MIT가 적용됩니다</a> &nbsp;·&nbsp; <a href="https://github.com/j0912hq7-Labs/PixelBlock-MV/blob/main/NOTICE.md" title="PixelBlock MV · 제3자 자료는 기존 라이선스를 따릅니다">제3자 자료는 기존 라이선스를 따릅니다</a></sub></p>

<br><a id="contact"></a>

<p align="center"><a href="https://j0912hq7-labs.github.io/j0912hq7-Labs/ko.html#contact"><picture><source type="image/avif" media="(max-width: 600px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/card-s-dark.avif"><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="images/card-s-dark.webp"><source type="image/avif" media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="images/card-s-light.avif"><source media="(max-width: 600px)" srcset="images/card-s-light.webp"><source type="image/avif" media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="images/card-dark.avif"><source media="(prefers-color-scheme: dark)" srcset="images/card-dark.webp"><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="images/card-light.avif"><img width="100%" src="images/card-light.webp" alt="금속 호숫가에 선 WeChat QR 코드"></picture></a></p>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="images/hello-ko-dark.svg"><img width="846" src="images/hello-ko-light.svg" alt="WeChat · 편하게 말 걸어 주세요"></picture></h3>

시스템, 편집, 인터페이스, 음악 모두 좋습니다. WeChat <b>IXX7oqIZ</b>를 추가할 때 GitHub에서 왔다고 적어 주세요. 한국어, 중국어, 영어 다 됩니다.

<br><p><sub>등대 장면은 PixelBlock MV 예제 프로젝트를 로컬에서 렌더링한 영상입니다. 페이지의 금속, 초콜릿, 아홉 개의 방, 음반은 페이지를 위해 만든 3D 애니메이션이며, 플러그인의 효과도 워크플로로 찍은 화면도 아닙니다. 초콜릿 조각 위의 작은 그림은 AE 2027에서 플러그인으로 렌더링했습니다. 데스크톱 창 안은 SV09 데스크톱을 실제로 녹화한 화면입니다. ‘몇 초’는 Suno가 생성하는 단계를 말하며 로컬 후반 작업은 따로 걸립니다.</sub></p>
