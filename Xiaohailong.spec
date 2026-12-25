# -*- mode: python ; coding: utf-8 -*-
from pathlib import Path
from PyInstaller.utils.hooks import collect_data_files, copy_metadata

root = Path(SPECPATH)
resources = [
    (str(root / 'ui' / name), 'ui')
    for name in ('index.html', 'inter.woff2', 'OFL.txt', 'React-LICENSE.txt', 'pro.css',
                 'station.css', 'station.js', 'station.js.LEGAL.txt')
]
resources.append((str(root / 'ui/affectui/LICENSE'), 'ui/affectui'))
resources += [(str(root / 'assets' / name), 'assets') for name in ('vehicle.stl', 'auv.glb', 'seabed.glb')]
for package in ('pyvista', 'pyvistaqt', 'vtk', 'PySide6', 'numpy', 'matplotlib', 'QtPy'):
    resources += copy_metadata(package)
resources += collect_data_files('pyvista')

a = Analysis(
    ['control_station.py'],
    pathex=[str(root / 'tests')],
    datas=resources,
    hiddenimports=['vtkmodules.vtkRenderingOpenGL2', 'vtkmodules.vtkRenderingFreeType',
                   'vtkmodules.vtkInteractionStyle', 'vtkmodules.vtkRenderingContextOpenGL2',
                   'vtkmodules.vtkRenderingVolumeOpenGL2', 'vtkmodules.vtkFiltersParallel',
                   'vtkmodules.vtkIOExportGL2PS'],
    excludes=['IPython', 'tkinter', 'PyQt5', 'PyQt6', 'PySide2', 'pytest', 'jupyter', 'notebook'],
    hooksconfig={'matplotlib': {'backends': ['Agg']}},
)
pyz = PYZ(a.pure)
exe = EXE(pyz, a.scripts, [], exclude_binaries=True, name='Xiaohailong', console=False, upx=False)
coll = COLLECT(exe, a.binaries, a.datas, name='Xiaohailong', upx=False)
