# 小海龙界面

[桌面实录](https://raw.githubusercontent.com/GunzErcyfer/underwater-vehicle-attitude-control-station/v0.8/docs/clear-water-preview.mp4) · [六桨艇](../docs/clear-water-station.png) · [回转体 AUV](../docs/clear-water-auv.png) · [曲线回放](../docs/clear-water-scrub.png)

## 组件与效果

桌面窗口内嵌 Qt WebEngine，通过进程内 QWebChannel 连接 React 与原有 Python 仿真。界面从本地加载。三维画面由 PyVista 和 VTK 实时绘制，弹层覆盖时仍继续渲染。

下列三项由现有 UI Lab 站点的独立复现改写，源文件为 `submissions.js`、`review-items.js` 和 `extras.js`。项目中的实现位于 [pro.tsx](pro.tsx) 和 [pro.css](pro.css)。保留对应视觉反馈，使用艇型、状态和航迹数据替换演示内容。

| 参考 | 上位机用途 | 动效参数与调整 |
|---|---|---|
| [Model Picker](https://www.affectui.com/components/model-picker) | 选择航行器 | 面板展开 320 ms、收起 220 ms。刻度每隔 45 ms 启动一次 360 ms 的回弹。跟随视角设置展开 420 ms，水下环境开关与侧栏同步。 |
| [Agent Island](https://www.affectui.com/components/agent-island) | 当前动作、航速、水流、停止和日志 | 按标签和计时器量取宽度，560 ms 弹性缩放，内容延迟 60 ms 后用 420 ms 显现。环形读数跟随指令速度或回放进度。 |
| [KPI Chart](https://www.affectui.com/components/kpi-chart) | 实时航速、水流和航迹定位 | 曲线绘制 1.1 秒，浮层横移 90 ms、淡入 140 ms、缩放 180 ms。横轴为时间，拖动或按方向键定位。长航迹最多绘制 320 个采样点，回放使用全部样本。 |

Pro 部分根据公开演示独立实现。菜单保留两种真实艇型，状态岛显示中文动作，曲线保留航速、水流两个数据系列。菜单高度、收起时的文字宽度、浮层行数和图标内容与官网示例有差异。

### 官方 Clean 组件

[官方仓库固定版本](https://github.com/flohoeller/affectui/tree/7d3bca64e246ab1127ce4df414dcc8b0d1b179cd/components) 的 13 个原始 TSX 文件位于 [affectui](affectui)，组件内 CSS 和动效保留原样。布局和数据绑定见 [station.tsx](station.tsx)。

| 区域 | 组件 |
|---|---|
| 手动控制、快捷键、提示 | Button、Kbd、Tooltip |
| 悬停、巡航、水下环境、数值输入 | Switch、NumberInput |
| 视角与航迹事件 | SegmentedControl、Select |
| 控制区、状态区与航迹区 | Card、Separator、Badge、ScrollArea |
| 指令日志、保存提示、错误消息 | CodeBlock、Dialog |

应用专有内容包括航行数据表、俯视小地图与渲染视口。小地图按仿真边界绘制 SVG，放在 CardFooter 内。窗口边框及 CSV 文件选择器沿用操作系统界面。速度和水流原来的滑条改为 NumberInput。数值可键入、长按加减，或用方向键和 Page Up / Page Down 调整。

## 固定侧栏与三维视口

[islands.tsx](islands.tsx) 把航行控制、航行参数、航迹和状态四个面板放在视口边缘。外壳沿用 Agent Island 的变宽、弹性高度、圆角和内容显隐参数。内层按操作使用 [Card](https://www.affectui.com/components/card)、[Number Input](https://www.affectui.com/components/number-input)、[Segmented Control](https://www.affectui.com/components/segmented-control) 和 KPI Chart。紧凑窗口的横向回放区为本应用的布局组合。

左栏独立占用 236 px，窗口宽度不超过 1180 px 时缩至 222 px。Qt 按页面上三维视口的实际起点和宽高定位渲染窗口，视口空白处的鼠标事件直接交给三维场景。页面随面板尺寸变化同步命中区域，弹窗和菜单打开时临时接管窗口。窗口最小尺寸为 920 × 690。

## v0.7 逐帧对照

[原始对照表](../docs/affectui-frames.csv) 记录官网公开预览与本地独立组件的浏览器计算值。测试在相同的 Chromium 环境中触发交互，将动画时间设为每帧序号乘以 1000/60 毫秒。对于静态控件仅记录一帧。下表的序号对应 CSV 的 target 列，从 0 开始。

| 交互 | 按顺序检查的元素 | 采样时刻数 |
|---|---|---:|
| menu、hover | 菜单及箭头，前两行选项及前两格刻度 | 22 + 34 |
| model-picker-settings、model-picker-close | 折叠行及开关，面板、勾选及原标签 | 28 + 22 |
| expand、collapse | 外壳、展开内容和状态行，外壳和收起内容 | 37 + 37 |
| agent-island-working | 点阵首格和文字扫光 | 133 |
| kpi-chart-draw | 曲线裁切和网格线 | 67 |
| tip、move、exit | 浮层、指示线、首个数据点及标记层 | 14 + 12 + 15 |
| 13 个 Clean 组件 | 背景、圆角、阴影、滚动条、滑块、弹层等，详见各列 | 155 |

2026 年 12 月 25 日在 Windows Chromium 154 中对照官网 Clean 浅色预览，窗口 1360 × 900，缩放 100%，设备像素比 1。共 576 个采样时刻，2,865 组记录的属性值一致。几何浮点值记录到小数点后六位，dx 和 deltaRight 相对首帧计算。样本只涵盖表列的元素和状态。

### 上一版的 65 组差异

[状态岛宽度复测](../docs/island-width.csv) 保留了上一版的进度和本次实测值。原对照用英文示例和不同长度的中文标签计算进度。两者起止宽度不同，浏览器布局舍入后进度出现微差。新版测量标签、时钟与间距后取整，按相同文案复测 291 → 340 和 340 → 301 CSS 像素两次变形。74 帧的实际宽度均相同，包含原有 65 个差异点。中文版依然按文字宽度自适应。

桌面回归另对四个面板的展开和收起各检查 37 帧。把参考高度进度映射到每个面板的实际行程后，允许 0.05 CSS 像素的布局舍入误差。

### 像素检查范围

[逐帧像素差分](../docs/affectui-pixels.csv) 对 576 对截图逐像素比较 RGB，任一通道不同即计入差异，不设容差、不遮罩。49,328,595 个像素位置中有 2,439,648 个不同，27 对截图完全一致。差异包含字体抗锯齿、焦点、示例内容、图标、滚动列表、弹窗背景，以及官网计时器和图形更新。该统计只针对取样区域，不能证明完整界面或其余交互逐像素一致。

对照使用独立夹具提供与官网相同或接近的示例数据。菜单和曲线使用完整预览裁切，状态岛检查外壳和工作状态，按钮、开关等按目标元素裁切。Clean 组件采用原始文件，外层布局、示例内容及渲染环境会影响其截图。实机运行使用航行数据和三维模型，截图、实录与计算值分开验收。

## 构建与复测

运行上位机无需 Node.js。修改前端源码后在项目根目录执行以下命令，提交更新的 `station.js` 和许可文件。

```powershell
npm --prefix ui ci
npm --prefix ui run check
npm --prefix ui run build
python tests/verify_auv.py
python tests/verify_station.py
python tests/verify_ui.py
```

桌面测试需要 Windows 图形会话。verify_ui.py 读取对照表，在 Qt WebEngine 中复核菜单变换、曲线裁切和状态岛展开与收起高度。CSV 测试使用临时目录，运行时不发送真机指令。

## 制作 Windows x64 便携包

在项目根目录使用 Python 3.14，先完成上面的前端构建。打包会收集三维模型、Qt WebEngine、VTK、前端资源与许可文件。运行时需要完整的 Xiaohailong 文件夹。

~~~powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt pyinstaller==6.22.3
.\.venv\Scripts\python.exe -m PyInstaller --workpath .runtime/build Xiaohailong.spec
Start-Process .\dist\Xiaohailong\Xiaohailong.exe -ArgumentList '--self-test','.runtime/portable-qa' -Wait
Get-Content .runtime/portable-qa/self-test.json
~~~

[affectUI MIT](affectui/LICENSE) · [React MIT](React-LICENSE.txt) · [Inter OFL](OFL.txt)
