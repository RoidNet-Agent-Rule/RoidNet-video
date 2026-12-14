"""RoidNet 3D test scene, built in code so no .blend binary is needed in the repo.

Navy ground, a paper panel standing on it, a cyan ring inside the panel: the same three
values as the video doctrine, so the render proves the tool and shows our language at once.

Run headless:
  blender -b --factory-startup --python blender/scene.py -- --out /tmp/frames --samples 24 --frames 48
"""
import argparse, math, os, sys
import bpy

NAVY = (0.043, 0.063, 0.125)
PAPER = (0.937, 0.925, 0.902)
CYAN = (0.098, 0.827, 1.0)

def lin(c):
    out = []
    for v in c:
        out.append(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4)
    return (out[0], out[1], out[2], 1.0)

def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="/tmp/frames")
    ap.add_argument("--samples", type=int, default=24)
    ap.add_argument("--frames", type=int, default=48)
    ap.add_argument("--engine", default="CYCLES")
    a = ap.parse_args(argv)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene

    world = bpy.data.worlds.new("navy-world")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = lin(NAVY)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.55
    sc.world = world

    bpy.ops.mesh.primitive_plane_add(size=400, location=(0, 0, 0))
    ground = bpy.context.object
    m = bpy.data.materials.new("navy"); m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = lin(NAVY)
    bsdf.inputs["Roughness"].default_value = 0.6
    ground.data.materials.append(m)

    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 1.4))
    panel = bpy.context.object
    panel.scale = (1.5, 0.06, 1.4)
    mp = bpy.data.materials.new("paper"); mp.use_nodes = True
    b = mp.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(PAPER)
    b.inputs["Roughness"].default_value = 0.8
    panel.data.materials.append(mp)

    bpy.ops.mesh.primitive_torus_add(location=(0, -0.50, 1.45), major_radius=0.42, minor_radius=0.055)
    ring = bpy.context.object
    mc = bpy.data.materials.new("cyan"); mc.use_nodes = True
    bc = mc.node_tree.nodes["Principled BSDF"]
    bc.inputs["Base Color"].default_value = lin(CYAN)
    bc.inputs["Emission Color"].default_value = lin(CYAN)
    bc.inputs["Emission Strength"].default_value = 1.2
    ring.data.materials.append(mc)

    bpy.ops.object.light_add(type="AREA", location=(3.2, -3.4, 5.0))
    key = bpy.context.object; key.data.energy = 900; key.data.size = 5
    bpy.ops.object.light_add(type="AREA", location=(-3.6, -2.2, 2.4))
    fill = bpy.context.object; fill.data.energy = 220; fill.data.size = 6

    bpy.ops.object.camera_add(location=(0, -7.2, 1.9))
    cam = bpy.context.object
    cam.data.lens = 55
    sc.camera = cam
    # A camera_add camera points straight down (-Z), which framed nothing but ground.
    # Aim it at the panel with a track-to empty so the keyframed dolly keeps its subject.
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 1.45))
    target = bpy.context.object
    target.name = "aim"
    tr = cam.constraints.new(type="TRACK_TO")
    tr.target = target
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"

    sc.render.engine = a.engine
    if a.engine == "CYCLES":
        sc.cycles.device = "CPU"
        sc.cycles.samples = a.samples
        sc.cycles.use_denoising = True
    sc.render.resolution_x = 720
    sc.render.resolution_y = 1280
    sc.render.fps = 30
    sc.render.image_settings.file_format = "PNG"
    sc.render.filepath = os.path.join(a.out, "")
    sc.frame_start = 1
    sc.frame_end = a.frames

    for f in range(1, a.frames + 1):
        p = (f - 1) / max(1, a.frames - 1)
        ring.rotation_euler = (math.radians(62), 0, p * math.radians(200))
        cam.location.y = -7.2 + 0.7 * p
        ring.keyframe_insert("rotation_euler", frame=f)
        cam.keyframe_insert("location", frame=f)

    os.makedirs(a.out, exist_ok=True)
    bpy.ops.render.render(animation=True)
    print("RENDER_DONE", a.engine, a.frames, "frames")

main()
