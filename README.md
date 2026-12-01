# 小海龙运动控制上位机

Windows 桌面程序，使用 PySide6 和 PyVista 显示小海龙航行器的六桨运动、艇体姿态、舷侧转速和虚拟回环报文。

## 启动

```powershell
python -m pip install PySide6 pyvista pyvistaqt numpy
python '.\航行器运动控制上位机.py' --stl 'D:\模型\小海龙.stl'
```

请将命令中的路径替换为本机的小海龙 STL。也可以把 `小海龙.stl` 放在程序旁边，再省略 `--stl`。默认速度为 60%。

| 快捷键 | 动作 |
|---|---|
| W / S | 前进 / 后退 |
| A / D | 左移 / 右移 |
| Q / E | 左转 / 右转 |
| R / F | 上浮 / 下潜 |
| 空格 | 停止 |

再次触发当前运动指令会停机。左键拖动旋转视角，滚轮缩放，中键拖动平移。

艇体运动与桨速采用演示映射。指令通道默认使用虚拟回环，代码提供 `send_command` 串口替换点与 `update_attitude(pitch, yaw, roll)` 姿态入口。

## 运行截图

[待机](screenshots/01%20待机.png) · [前进](screenshots/02%20前进.png) · [右转](screenshots/03%20右转.png)

## 桨位和验证

使用提示词原始六桨坐标。实际 STL 截面显示 #2、#3、#4、#5 桨心偏向艇体中心线，部分桨叶可能与内壁相交。参见[六桨定位检查](screenshots/六桨定位检查.png)。STL 文件在本机通过 `--stl` 读取。

Windows 上使用 Python 3.14.2、PySide6 6.11.2、PyVista 0.49.3 和 pyvistaqt 0.14.1 实测，含 286,670 面的模型在待机、前进和右转时为 61.4–63.9 fps。
