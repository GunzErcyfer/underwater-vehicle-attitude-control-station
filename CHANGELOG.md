# 版本记录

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
