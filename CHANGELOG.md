# 版本记录

## [v0.8](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.8)

- 左栏固定显示艇型、视角、水下环境、快捷键、箭头说明和日志入口。航行参数、控制、航迹和实时状态继续使用悬浮岛。
- 水下视口使用实时沙纹、光束和艇底阴影。全景显示航区轮廓，关闭水下环境仍可查看网格。
- 三维视口根据侧栏位置重新居中，紧凑窗口的航迹入口靠右上排列。
- 合并重复的窗口尺寸监听、面板开合和录制逻辑，移除旧场景模型及过期预览。[观看新版桌面实录](https://raw.githubusercontent.com/GunzErcyfer/underwater-vehicle-attitude-control-station/v0.8/docs/clear-water-preview.mp4)。

## [v0.7](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.7)

- 三维视口铺满窗口，控制、参数、航迹和状态可各自收起。鼠标在悬浮控件之间可直接拖动场景。
- 航迹展开为横向曲线与回放区。窄窗口调节深度和航向时保留完整数值。
- 修正状态岛的宽度测量、菜单设置间距和焦点反馈。提供[逐帧复测与像素差分](ui/README.md)。
- 更新 Windows x64 便携包，保留双艇型、独立航迹及新旧 CSV 兼容性。

## [v0.6](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.6)

- 发布 Windows x64 便携版，解压整个文件夹后可离线启动。
- 用本地 React 界面接入原有的仿真和三维视口，更新艇型选择、状态岛、控制面板、实时曲线、航迹回放、指令日志和确认弹窗。
- 增加[组件对照数据与复测说明](ui/README.md)，覆盖 3 个 Pro 交互复现与 13 个官方 Clean 组件。

- 在同一窗口加入艇型切换，小海龙六桨艇和回转体 AUV 分别保留艇位、水流和航迹。
- 加入 900 mm 回转体 AUV 的 Blender 源模型、GLB 和三视图，支持单桨十字尾舵操控、巡航定航向定深及航迹回放。
- 新增第三人称视角，可用鼠标环绕艇体，并在实时航行和回放中保留选定的相对观察角度。
- 统一启动入口和文件命名，将艇体 STL、海底 GLB 和参考图收纳到项目内。
- 支持调节水流速度和方向，白色箭头显示流向，小地图同步显示艇位和触限边缘。
- 悬停从当前速度、姿态和桨速平滑接管，逐步制动并迎流，保持停稳时的位置。航迹可记录和回放悬停过渡。
- 悬停首次停稳后锁定三轴位置。遇到水流变化时，艇体自动回到锁定点附近，并修正深度偏差。
- 航行范围的长、宽、高均扩大至三倍，现为 17.40 × 10.80 × 2.64 艇长，下限保持在海床附近。

## [v0.5](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.5)

- 在 3D 视窗绘制航迹和触限点，记录位置、姿态、指令、转速及回起点事件。
- 增加时间轴、暂停和事件跳转。退出回放后恢复进入回放前的实时航行状态。
- 支持导出 CSV 和重新打开录制文件。包含 Windows 上的录制、回放和 CSV 往返测试。

## [v0.4](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.4)

- 将原 Blender 沙地和远处地形接成一块 16 × 17 艇长的连续海床，补充礁石、海草、宝箱碎片、旧木椅和纸片。
- 加入随视角变化的水雾、柔和光束、上升气泡和悬浮颗粒，沙地贴图保留焦散与景物接触阴影。
- 降低直航路线旁突出景物的高度，保留四个方向的活动边界，以及根据网格计算的下潜净空。
- Windows 本机画面稳定后采样 61.2–64.5 fps。新增水下近景、航行和固定全景截图。

## [v0.3](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.3)

- 航行器在静止的海底场景中持续航行，停机后停留在当前位置，支持跟随和固定视角。
- 前后、转向、升降可同时操控，松开只停止对应轴。A/D 改为左右转向。
- 空格或 R 上浮，Shift 或 F 下潜，Esc 停机。控制面板单独设有升降区域。
- 水平活动范围扩大至 X ±1.45、Y ±0.90 个艇长。海底净空用于限制低空通行和下潜。
- 保留一键启动，新增组合输入与扩大边界的运行截图。

## [v0.2](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.2)

- 将沙地、岩石、海草和道具接入实时 3D 视窗，`assets/seabed.glb` 随源码发布。
- 增加海底与网格切换。海底模式使用静态光纹贴图和轻量气泡动画。
- 复测相机旋转与缩放、左右移、升降、受力箭头和一键启动。
- 海底模式实测 53.6–63.5 fps。海底资产有 85,592 个三角面。

## [v0.1](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.1)

- 将海底集成前的可运行版本标为 v0.1。
- A/D 通过转向、推进和回正完成左右移。首尾推进器反向配合升降，中段停桨。
- 加入六桨受力箭头、项目依赖加载和 Windows 一键启动器。

## 早期开发记录

- [初版上位机 `b3ee83c`](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/commit/b3ee83c2be59eee6fb7af0639349f3705fefccfd)
- [依赖修复和一键启动 `bb78dc2`](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/commit/bb78dc2b70a0208c628a51cbea98df5c173c5ab9)
- [横移与受力箭头 `94faddd`](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/commit/94faddd9d23df94fce801d62b38e676fe7ffdd11)
