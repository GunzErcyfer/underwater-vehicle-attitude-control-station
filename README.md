# 小海龙运动控制上位机

Windows 桌面程序，使用 PySide6 和 PyVista 显示小海龙航行器的六桨运动、艇体姿态、舷侧转速和虚拟回环报文。

## 版本

| 版本 | 内容 |
|---|---|
| [v0.5](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.5) | 三维航迹记录、时间轴回放、触限跳转与 CSV 导入导出 |
| [v0.4](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.4) | 连续海床、分层礁石和海草、实时水雾与光束 |
| [v0.3](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.3) | 场景相对航行、组合操控、扩大的空气墙范围 |
| [v0.2](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.2) | 实时 3D 海底、一键启动、海底与网格切换 |
| [v0.1](https://github.com/GunzErcyfer/underwater-vehicle-attitude-control-station/releases/tag/v0.1) | 网格版、左右移动、升降推力与六桨受力箭头 |

在发布页选择对应版本下载 Source code (zip)。版本差异和早期开发提交见 [CHANGELOG.md](CHANGELOG.md)。

## 启动

在 Windows 上安装 Python 3.10 或更高版本，把 `小海龙.stl` 放在程序旁边，再双击 `一键启动上位机.cmd`。本机缺少依赖时，启动器会先下载到项目的 `.runtime` 目录。完成首次启动后，也可从 VS Code 直接运行 Python 文件。

模型在其他目录时，从 PowerShell 指定本机路径。

```powershell
& '.\一键启动上位机.cmd' --stl 'D:\模型\小海龙.stl'
```

默认速度为 60%。

启动后默认显示海底，点击右下角「海底」在海底与网格之间切换。请把 `assets/seabed.glb` 和程序保持在同一套目录结构中。小海龙艇体 STL 由本机提供。

| 快捷键 | 动作 |
|---|---|
| W / S | 前进 / 后退 |
| A / D | 左转 / 右转 |
| R 或空格 | 上浮 |
| F 或 Shift | 下潜 |
| Esc | 全部停机 |
| Home | 回到起点 |

鼠标按钮与键盘均采用按住运动。前后、转向和升降可以组合，松开某一键后停止对应动作。同一轴的相反键同时按下时，以最近按下的键为准。停止后艇体留在当前位置与朝向。

艇体中心的水平活动范围为 X ±1.45、Y ±0.90 个艇长。上浮上限为起点上方 0.425 个艇长，下潜深度按海底净空计算。触及空气墙时对应方向的航速归零。点击「跟随」切换跟随和固定视角，左键拖动旋转视角，滚轮缩放，中键拖动平移。

琥珀色箭头沿各导管的轴线指向艇体受力方向，长度随仿真转速变化。指令通道默认使用虚拟回环，组合指令以 `+` 连接各单轴代码，例如 `FWD+TURN_L`。代码提供 `send_command` 串口替换点和 `update_attitude(pitch, yaw, roll)` 姿态入口。

## 航迹记录与回放

1. 点击 3D 视窗下方的「开始记录」，正常操控航行器。青色线显示走过的路线，橙色点标记触限位置。关闭「跟随」可观察全局航迹。
2. 点击「结束记录」，再点「回放」，也可以拖动时间轴或从「航迹事件」跳到触限或回起点的时刻。回放期间暂停实时操控，点「返回实时」恢复进入回放前的航行状态。
3. 点击「导出 CSV」保存记录，之后可用「打开 CSV」载入并再次回放。CSV 包含时间、指令、速度设定、相对位置、姿态、航速分量、六桨转速与事件。位置以艇长计，角度以度计。

## 运行截图

[航迹记录与回放](screenshots/16%20航迹记录与回放.png) · [水下近景](screenshots/13%20完整水下场景.png) · [航行与受力箭头](screenshots/14%20完整海底航行.png) · [固定全景](screenshots/15%20完整海底全景.png)

![航迹记录与回放](screenshots/16%20航迹记录与回放.png)

## 桨位和验证

使用提示词原始六桨坐标。实际 STL 截面显示 #2、#3、#4、#5 桨心偏向艇体中心线，部分桨叶可能与内壁相交。参见[六桨定位检查](screenshots/六桨定位检查.png)。STL 文件在本机通过 `--stl` 读取。

Windows 本机已验证一键启动、组合操控、逐轴停止和四个水平边界。上浮限位和下潜净空也已通过验证。v0.4 的海底模式在画面稳定后实测 61.2–64.5 fps。
