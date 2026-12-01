# 小海龙运动控制上位机

Windows 桌面程序，使用 PySide6 和 PyVista 显示小海龙航行器的六桨运动、艇体姿态、舷侧转速和虚拟回环报文。

## 版本

| 版本 | 内容 |
|---|---|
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

v0.2 默认显示海底，点击右下角「海底」在海底与网格之间切换。请把 `assets/seabed.glb` 和程序保持在同一套目录结构中。小海龙艇体 STL 由本机提供。

| 快捷键 | 动作 |
|---|---|
| W / S | 前进 / 后退 |
| A / D | 左移 / 右移 |
| Q / E | 左转 / 右转 |
| R / F | 上浮 / 下潜 |
| 空格 | 停止 |

再次触发当前运动指令会停机。左键拖动旋转视角，滚轮缩放，中键拖动平移。

六个导管均无艇体横向分力。A/D 通过差速转向、沿桨轴推进和恢复原航向完成左右移。R/F 由首尾斜桨反向配合，中段停桨。琥珀色箭头沿各导管的轴线指向艇体受力方向，长度随仿真转速变化。

艇体运动与桨速采用演示映射。指令通道默认使用虚拟回环，代码提供 `send_command` 串口替换点与 `update_attitude(pitch, yaw, roll)` 姿态入口。

## 运行截图

[海底待机](screenshots/06%20海底场景.png) · [海底推进](screenshots/07%20海底推进.png) · [海底上浮](screenshots/08%20海底上浮.png)

## 桨位和验证

使用提示词原始六桨坐标。实际 STL 截面显示 #2、#3、#4、#5 桨心偏向艇体中心线，部分桨叶可能与内壁相交。参见[六桨定位检查](screenshots/六桨定位检查.png)。STL 文件在本机通过 `--stl` 读取。

Windows 上使用 Python 3.14.2、PySide6 6.11.2、PyVista 0.49.3 和 pyvistaqt 0.14.1 实测，海底模式帧率为 53.6–63.5 fps，一键启动约 5.4 秒。
