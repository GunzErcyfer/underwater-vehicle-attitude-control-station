# 小海龙界面

[桌面实录](../docs/affectui-preview.mp4) · [六桨艇](../docs/affectui-station.png) · [回转体 AUV](../docs/affectui-auv.png) · [曲线回放](../docs/affectui-scrub.png)

## 组件与效果

桌面窗口内嵌 Qt WebEngine，通过进程内 QWebChannel 连接 React 与原有 Python 仿真。界面从本地加载。三维画面由 PyVista 和 VTK 实时绘制，弹层覆盖时仍继续渲染。

下列三项由现有 UI Lab 站点的独立复现改写，源文件为 `submissions.js`、`review-items.js` 和 `extras.js`。项目中的实现位于 [pro.tsx](pro.tsx) 和 [pro.css](pro.css)。保留对应视觉反馈，使用艇型、状态和航迹数据替换演示内容。

| 参考 | 上位机用途 | 动效参数与调整 |
|---|---|---|
| [Model Picker](https://www.affectui.com/components/model-picker) | 选择航行器 | 面板展开 320 ms、收起 220 ms。刻度每隔 45 ms 启动一次 360 ms 的回弹。跟随视角设置展开 420 ms，海底开关与顶栏同步。 |
| [Agent Island](https://www.affectui.com/components/agent-island) | 当前动作、航速、水流、停止和日志 | 按标签和计时器量取宽度，560 ms 弹性缩放，内容延迟 60 ms 后用 420 ms 显现。环形读数跟随指令速度或回放进度。 |
| [KPI Chart](https://www.affectui.com/components/kpi-chart) | 实时航速、水流和航迹定位 | 曲线绘制 1.1 秒，浮层横移 90 ms、淡入 140 ms、缩放 180 ms。横轴为时间，拖动或按方向键定位。长航迹最多绘制 320 个采样点，回放使用全部样本。 |

Pro 部分根据公开演示独立实现。菜单保留两种真实艇型，状态岛显示中文动作，曲线保留航速、水流两个数据系列。菜单高度、收起时的文字宽度、浮层行数和图标内容与官网示例有差异。

### 官方 Clean 组件

[官方仓库固定版本](https://github.com/flohoeller/affectui/tree/7d3bca64e246ab1127ce4df414dcc8b0d1b179cd/components) 的 13 个原始 TSX 文件位于 [affectui](affectui)，组件内 CSS 和动效保留原样。布局和数据绑定见 [station.tsx](station.tsx)。

| 区域 | 组件 |
|---|---|
| 手动控制、快捷键、提示 | Button、Kbd、Tooltip |
| 悬停、巡航、海底、数值输入 | Switch、NumberInput |
| 视角与航迹事件 | SegmentedControl、Select |
| 控制区、状态区与航迹区 | Card、Separator、Badge、ScrollArea |
| 指令日志、保存提示、错误消息 | CodeBlock、Dialog |

应用专有内容包括航行数据表、俯视小地图与渲染视口。小地图按仿真边界绘制 SVG，放在 CardFooter 内。窗口边框及 CSV 文件选择器沿用操作系统界面。速度和水流原来的滑条改为 NumberInput。数值可键入、长按加减，或用方向键和 Page Up / Page Down 调整。

## v0.6 逐帧对照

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

共 576 个采样时刻、2,865 组属性值。2,800 组相同。65 组差异均在状态岛的宽度变化进度，最大差值为 0.000377。该进度按起止宽度归一化，保留回弹超过终点的部分。dx 和 deltaRight 均相对首帧计算。测试使用固定尺寸和示例数据，不覆盖所有内容、系统缩放、输入状态或实际显示器丢帧。数字相同不能证明整幅画面像素一致。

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
