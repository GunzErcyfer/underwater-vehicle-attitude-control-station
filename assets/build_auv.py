"""Rebuild the editable AUV and its display asset with Blender 5.1."""

from math import cos, pi, sin, sqrt
from pathlib import Path

import bpy
from mathutils import Matrix


OUT = Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.unit_settings.system = 'METRIC'
bpy.context.scene.unit_settings.length_unit = 'MILLIMETERS'


def material(name, color, metallic=0., roughness=.36):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1.)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = mat.diffuse_color
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = roughness
    return mat


yellow = material('可视黄 · 艇体', (.95, .52, .028))
light = material('浅灰 · 艇首', (.64, .77, .80))
dark = material('深灰 · 舵面与接缝', (.031, .068, .092))
metal = material('青铜 · 螺旋桨', (.46, .23, .092), .55, .31)


def mesh(name, points, faces, materials, smooth=False):
    data = bpy.data.meshes.new(name)
    data.from_pydata(points, [], faces)
    data.update()
    for mat in materials:
        data.materials.append(mat)
    for face in data.polygons:
        face.use_smooth = smooth
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    return obj


def lathe(name, profile, materials):
    points, faces, indices = [], [], []
    sections = 64
    prev = None
    for x, radius, mat in profile:
        this = len(points)
        if radius:
            points.extend((x, radius * cos(2 * pi * j / sections),
                           radius * sin(2 * pi * j / sections)) for j in range(sections))
        else:
            points.append((x, 0., 0.))
        if prev is not None:
            first, prev_cap = prev
            for j in range(sections):
                k = (j + 1) % sections
                if prev_cap:
                    face = (first, this + k, this + j)
                elif not radius:
                    face = (first + j, first + k, this)
                else:
                    face = (first + j, first + k, this + k, this + j)
                faces.append(face)
                indices.append(mat)
        prev = (this, not radius)
    obj = mesh(name, points, faces, materials, smooth=True)
    for face, index in zip(obj.data.polygons, indices):
        face.material_index = index
    return obj


# +X 船首，+Y 左舷，+Z 向上。艇首 180、中段 450、尾锥 220、桨组件 50 mm。
tail = [(-.400, 0., 0)]
for i in range(25):
    t = i / 24
    tail.append((-.400 + .220 * t, .014 + .066 * (.5 - .5 * cos(pi * t)), 0))
tail.append((-.180, 0., 0))
lathe('Body_Tail', tail, (dark,))
lathe('Body_Mid', [(-.180, 0., 0), (-.180, .080, 0), (-.177, .080, 1),
                   (.267, .080, 0), (.270, .080, 1), (.270, 0., 0)], (yellow, dark))
head = [(.270, 0., 0)]
for i in range(33):
    theta = (pi / 2) * i / 32
    head.append((.270 + .180 * sin(theta), .080 * cos(theta) if i < 32 else 0., 0))
lathe('Body_Nose', head, (light,))
lathe('Body_Shaft', [(-.411, 0., 0), (-.411, .008, 0), (-.399, .008, 0), (-.399, 0., 0)], (dark,))


def fin(name, angle):
    # 梯形舵，沿径向变薄。局部原点位于舵轴，供 Blender 与仿真共用。
    hinge = -.324
    section = ((-.282, .012, .0025), (-.382, .012, .0025),
               (-.376, .125, .0012), (-.329, .125, .0012))
    points = [(x - hinge, radius, sign * thickness)
              for sign in (-1, 1) for x, radius, thickness in section]
    faces = [(0, 1, 2, 3), (7, 6, 5, 4), (4, 5, 1, 0), (5, 6, 2, 1), (6, 7, 3, 2), (7, 4, 0, 3)]
    obj = mesh(name, points, faces, (dark,))
    obj.location.x = hinge
    obj.rotation_euler.x = angle


fin('Elevator_Port', 0.)
fin('Rudder_Upper', pi / 2)
fin('Elevator_Starboard', pi)
fin('Rudder_Lower', 3 * pi / 2)

prop_x = -.426
hub = lathe('Propeller_Hub', [(-.024, 0., 0), (-.021, .009, 0), (-.016, .011, 0),
                             (.016, .011, 0), (.023, .008, 0), (.023, 0., 0)], (metal,))
hub.location.x = prop_x
for blade in range(3):
    points, faces = [], [(0, 1, 2, 3)]
    for radius, chord, sweep in ((.009, .010, 0.), (.021, .016, -.002), (.036, .016, -.005),
                                (.046, .010, -.006), (.050, .001, -.003)):
        # 局部弦线随径向改变桨距，末端三叶半径 50 mm。
        for chord_side, thickness_side in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
            points.append((chord_side * chord * (.55 - 5 * radius) + thickness_side * .0008,
                           radius, sweep + chord_side * chord / 2))
    for station in range(4):
        for edge in range(4):
            a = station * 4 + edge
            b = station * 4 + (edge + 1) % 4
            faces.append((a, a + 4, b + 4, b))
    faces.append((19, 18, 17, 16))
    obj = mesh(f'Propeller_Blade_{blade + 1}', points, faces, (metal,), smooth=True)
    obj.location.x = prop_x
    obj.rotation_euler.x = blade * 2 * pi / 3

# 姿态仅作用于 Blender 初次打开的视图，不写入导出物体的坐标。
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == 'VIEW_3D':
            space = area.spaces.active
            space.shading.type = 'MATERIAL'
            space.overlay.show_floor = False
            space.overlay.show_axis_x = space.overlay.show_axis_y = False
            space.region_3d.view_distance = 1.55
            space.region_3d.view_rotation = (Matrix.Rotation(1.13, 4, 'X') @
                                             Matrix.Rotation(-.26, 4, 'Z')).to_quaternion()

bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / 'auv.blend'))
bpy.ops.export_scene.gltf(filepath=str(OUT / 'auv.glb'), export_format='GLB', export_yup=True)
