"""
Kịch bản Blender 5.3 (chạy nền không giao diện) tạo bộ tài nguyên PBR chân thực cho Bản đồ 3D Vũng Tàu:
1. Mô hình cụm buồng lái xe máy cao cấp (kính chắn gió khói, gọng nhôm phay CNC, ốp đồng hồ sợi carbon,
   bình dầu phanh nhôm phay, ốc inox lục giác, gù tay lái hợp kim) xuất định dạng GLB.
2. Bản đồ môi trường bầu trời ven biển (Nishita Sky) dùng cho phản chiếu IBL kim loại/kính trong Three.js.
"""
import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Matrix

OUT_DIR = "/Users/vinh_academy/Documents/Antigravity/KM Fine/Ban-Do-3D-Vung-Tau/public"
MODELS_DIR = os.path.join(OUT_DIR, "models")
PBR_DIR = os.path.join(OUT_DIR, "tex", "pbr")
os.makedirs(MODELS_DIR, exist_ok=True)
os.makedirs(PBR_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pbr_mat(name, base_color, roughness=0.3, metallic=0.0, coat=0.0, coat_rough=0.1, alpha=1.0, ior=1.45):
    mat = bpy.data.materials.new(name=name)
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if "Coat Roughness" in bsdf.inputs:
        bsdf.inputs["Coat Roughness"].default_value = coat_rough
    if "Alpha" in bsdf.inputs:
        bsdf.inputs["Alpha"].default_value = alpha
    if "IOR" in bsdf.inputs:
        bsdf.inputs["IOR"].default_value = ior
    return mat


def add_mesh_obj(name, bm, mat, smooth=True):
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def add_bevel_modifier(obj, width=0.002, segments=3):
    mod = obj.modifiers.new(name="Bevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = math.radians(32)


def build_windscreen(mat_visor, mat_steel):
    """Kính chắn gió khí động học màu khói gắn phía trước mặt đồng hồ."""
    # Hệ trục khớp trực tiếp với src/bike.js (Y lên trên, -Z hướng tới trước)
    # Lưu ý glTF xuất từ Blender sẽ đổi (X, Y_bl, Z_bl) -> (X, Z_bl, -Y_bl) khi +Y Up bật.
    # Vì vậy ta dựng trong hệ trục chuẩn Blender: X phải, Y hướng tới trước, Z hướng lên!
    # Khi xuất glTF (+Y Up), tọa độ Three.js sẽ là: X = X_bl, Y = Z_bl, Z = -Y_bl.
    bm = bmesh.new()
    cols, rows = 18, 12
    w_bot, w_top = 0.135, 0.095
    z_bot, z_top = 1.055, 1.245
    y_bot, y_top = 0.775, 0.710  # Three.js Z = -0.775 đến -0.710 (nghiêng về phía người lái)

    verts = []
    for r in range(rows + 1):
        v = r / rows
        w = w_bot + (w_top - w_bot) * (v ** 1.15)
        z = z_bot + (z_top - z_bot) * v
        y_base = y_bot + (y_top - y_bot) * v + 0.018 * math.sin(v * math.pi)
        row_v = []
        for c in range(cols + 1):
            u = (c / cols) * 2.0 - 1.0  # -1..1
            x = u * w
            # Độ cong khí động học ôm mặt nạ
            curve = (1.0 - u * u) * (0.042 * (1.0 - 0.35 * v))
            # Bo tròn mép trên kính chắn gió
            z_arch = z + (1.0 - u * u) * 0.022 * v
            row_v.append(bm.verts.new((x, y_base + curve, z_arch)))
        verts.append(row_v)

    for r in range(rows):
        for c in range(cols):
            bm.faces.new((verts[r][c], verts[r][c + 1], verts[r + 1][c + 1], verts[r + 1][c]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = add_mesh_obj("WindscreenVisor", bm, mat_visor, smooth=True)
    solid = obj.modifiers.new(name="Solidify", type="SOLIDIFY")
    solid.thickness = 0.0045
    solid.offset = 0.0

    # 4 ốc inox lục giác giữ kính chắn gió
    bolts_bm = bmesh.new()
    for sx in (-1, 1):
        for z_pos, y_pos, x_pos in ((1.085, 0.798, sx * 0.088), (1.145, 0.772, sx * 0.076)):
            m = Matrix.Translation((x_pos, y_pos, z_pos)) @ Matrix.Rotation(math.radians(65), 4, "X")
            bmesh.ops.create_cone(
                bolts_bm, cap_ends=True, cap_tris=False, segments=6,
                radius1=0.0055, radius2=0.005, depth=0.006, matrix=m
            )
    bmesh.ops.recalc_face_normals(bolts_bm, faces=bolts_bm.faces)
    add_mesh_obj("WindscreenBolts", bolts_bm, mat_steel, smooth=False)
    return obj


def build_dash_shroud(mat_carbon, mat_alu):
    """Vành che nắng đồng hồ bằng sợi carbon mờ và viền nhôm phay CNC."""
    # Vị trí đồng hồ trong bike.js: DASH = [0, 1.034, -0.70], TILT = 0.52 rad
    # Trong Blender: X=0, Y=0.70, Z=1.034
    bm = bmesh.new()
    # Vành chữ U che nắng phía trên và hai bên mặt đồng hồ LCD
    # Kích thước hộp đồng hồ gốc: rộng 0.136, cao 0.022, sâu 0.088
    pts = [
        (-0.072, -0.044), (-0.072, 0.044),
        (0.072, 0.044), (0.072, -0.044),
    ]
    # Tạo vành bảo vệ dạng khung ôm viền
    outer_w, outer_d = 0.073, 0.048
    inner_w, inner_d = 0.064, 0.040
    h_back, h_front = 0.012, 0.032

    # Vẽ viền carbon hình chữ U bao quanh 3 cạnh (trái, trước, phải)
    seg_x = 12
    ring_out = []
    ring_in = []
    for i in range(seg_x + 1):
        t = i / seg_x
        ang = math.pi * (1.0 - t)  # pi..0
        # Đường cong mặt trên
        x = -outer_w + 2 * outer_w * t
        y = outer_d
        z = h_front * (0.75 + 0.25 * math.sin(ang))
        ring_out.append((x, y, z))
        ring_in.append((x * (inner_w / outer_w), inner_d, z - 0.003))

    # Dựng thanh che nắng chính phía trước đồng hồ
    bmesh.ops.create_cube(
        bm, size=1.0,
        matrix=Matrix.Translation((0.0, 0.046, 0.020)) @ Matrix.Diagonal((0.144, 0.010, 0.030, 1.0))
    )
    # Hai cánh che nắng trái/phải
    for sx in (-1, 1):
        bmesh.ops.create_cube(
            bm, size=1.0,
            matrix=Matrix.Translation((sx * 0.071, 0.010, 0.016)) @ Matrix.Diagonal((0.008, 0.078, 0.022, 1.0))
        )
    # Xoay và đặt đúng vị trí mặt đồng hồ
    tilt_mat = Matrix.Translation((0.0, 0.700, 1.036)) @ Matrix.Rotation(-0.52, 4, "X")
    bmesh.ops.transform(bm, matrix=tilt_mat, verts=bm.verts)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    shroud = add_mesh_obj("DashCarbonShroud", bm, mat_carbon, smooth=True)
    add_bevel_modifier(shroud, width=0.0022, segments=3)

    # Cùm kẹp ghi-đông nhôm phay CNC ở trục cổ lái
    clamp_bm = bmesh.new()
    for sx in (-1, 1):
        bmesh.ops.create_cube(
            clamp_bm, size=1.0,
            matrix=Matrix.Translation((sx * 0.066, 0.660, 1.004)) @ Matrix.Diagonal((0.024, 0.032, 0.018, 1.0))
        )
    bmesh.ops.recalc_face_normals(clamp_bm, faces=clamp_bm.faces)
    clamp = add_mesh_obj("HandlebarCNCClamps", clamp_bm, mat_alu, smooth=True)
    add_bevel_modifier(clamp, width=0.0025, segments=3)
    return shroud


def build_cnc_hardware(mat_alu, mat_steel, mat_red_anodized):
    """Bình dầu phanh nhôm phay, gù tay lái hợp kim anodized và vòng bảo vệ gương."""
    # 1. Bình dầu phanh CNC hai bên tay lái (vị trí cụm công tắc: gx=0.335, gy=1.0, gz=-0.63 -> Y_bl=0.63)
    res_bm = bmesh.new()
    for sx in (-1, 1):
        m = Matrix.Translation((sx * 0.235, 0.665, 1.022)) @ Matrix.Diagonal((0.038, 0.030, 0.024, 1.0))
        bmesh.ops.create_cube(res_bm, size=1.0, matrix=m)
    bmesh.ops.recalc_face_normals(res_bm, faces=res_bm.faces)
    res_obj = add_mesh_obj("BrakeReservoirsCNC", res_bm, mat_alu, smooth=True)
    add_bevel_modifier(res_obj, width=0.003, segments=3)

    # 2. Vòng gù tay lái anodized đỏ sẫm kim loại ở hai đầu tay nắm (X = ±0.405, Y_bl = 0.63, Z_bl = 1.0)
    ring_bm = bmesh.new()
    for sx in (-1, 1):
        m = Matrix.Translation((sx * 0.405, 0.630, 1.000)) @ Matrix.Rotation(math.radians(90), 4, "Y")
        bmesh.ops.create_cone(
            ring_bm, cap_ends=True, cap_tris=False, segments=28,
            radius1=0.0205, radius2=0.0205, depth=0.010, matrix=m
        )
    bmesh.ops.recalc_face_normals(ring_bm, faces=ring_bm.faces)
    ring_obj = add_mesh_obj("BarEndAnodizedRings", ring_bm, mat_red_anodized, smooth=True)
    add_bevel_modifier(ring_obj, width=0.0012, segments=2)

    # 3. Ốc nắp bình dầu inox
    bolt_bm = bmesh.new()
    for sx in (-1, 1):
        for bx in (-0.012, 0.012):
            m = Matrix.Translation((sx * 0.235 + bx, 0.665, 1.035))
            bmesh.ops.create_cone(
                bolt_bm, cap_ends=True, cap_tris=False, segments=12,
                radius1=0.003, radius2=0.003, depth=0.003, matrix=m
            )
    bmesh.ops.recalc_face_normals(bolt_bm, faces=bolt_bm.faces)
    add_mesh_obj("ReservoirBolts", bolt_bm, mat_steel, smooth=False)
    return res_obj


def export_cockpit_glb():
    clear_scene()
    mat_visor = make_pbr_mat("SmokedPolycarbonate", (0.04, 0.06, 0.08), roughness=0.06, metallic=0.05, coat=1.0, coat_rough=0.04, alpha=0.58, ior=1.58)
    mat_visor.blend_method = "BLEND" if hasattr(mat_visor, "blend_method") else mat_visor.surface_render_method
    mat_carbon = make_pbr_mat("MatteCarbon", (0.045, 0.048, 0.052), roughness=0.36, metallic=0.15, coat=0.35, coat_rough=0.25)
    mat_alu = make_pbr_mat("BrushedAluminum", (0.72, 0.74, 0.77), roughness=0.24, metallic=0.92, coat=0.1)
    mat_steel = make_pbr_mat("StainlessSteel", (0.85, 0.86, 0.88), roughness=0.16, metallic=0.98)
    mat_red = make_pbr_mat("AnodizedCrimson", (0.48, 0.06, 0.05), roughness=0.22, metallic=0.88, coat=0.6, coat_rough=0.08)

    build_windscreen(mat_visor, mat_steel)
    build_dash_shroud(mat_carbon, mat_alu)
    build_cnc_hardware(mat_alu, mat_steel, mat_red)

    # Kiểm tra chất lượng hình học trước khi xuất (tri count, non-zero dimensions)
    depsgraph = bpy.context.evaluated_depsgraph_get()
    total_tris = 0
    for obj in bpy.data.objects:
        if obj.type == "MESH":
            ev = obj.evaluated_get(depsgraph)
            me = ev.to_mesh()
            me.calc_loop_triangles()
            total_tris += len(me.loop_triangles)
            ev.to_mesh_clear()

    glb_path = os.path.join(MODELS_DIR, "cockpit-pro.glb")
    bpy.ops.export_scene.gltf(
        filepath=glb_path,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_materials="EXPORT",
        export_texcoords=True,
        export_normals=True,
    )
    print(f"@@BLENDER_GLB@@ path={glb_path} objects={len(bpy.data.objects)} tris={total_tris} bytes={os.path.getsize(glb_path)}")


def render_coastal_ibl():
    """Render bản đồ bầu trời phản chiếu ven biển bằng Blender 5.3 Cycles + Nishita Sky."""
    clear_scene()
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 1024
    scene.render.resolution_y = 512
    scene.render.resolution_percentage = 100

    # Thiết lập quản lý màu AgX chân thực
    try:
        scene.view_settings.view_transform = "AgX"
    except TypeError:
        scene.view_settings.view_transform = "Standard"
    scene.view_settings.exposure = -0.35

    # Camera toàn cảnh Equirectangular 360 độ
    cam_data = bpy.data.cameras.new("IBLCam")
    cam_data.type = "PANO"
    cam_data.panorama_type = "EQUIRECTANGULAR"
    cam_obj = bpy.data.objects.new("IBLCam", cam_data)
    scene.collection.objects.link(cam_obj)
    cam_obj.location = (0.0, 0.0, 10.0)
    cam_obj.rotation_euler = (math.radians(90), 0.0, 0.0)
    scene.camera = cam_obj

    # Bầu trời vật lý Nishita cho vùng biển nhiệt đới Vũng Tàu (độ ẩm vừa, nắng sáng dịu)
    world = bpy.data.worlds.new("VungTauCoastalSky")
    scene.world = world
    nt = world.node_tree
    nt.nodes.clear()
    out_node = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    sky = nt.nodes.new("ShaderNodeTexSky")
    sky.sky_type = "MULTIPLE_SCATTERING"
    sky.sun_disc = True
    sky.sun_elevation = math.radians(38.0)
    sky.sun_rotation = math.radians(125.0)
    sky.altitude = 15.0
    sky.air_density = 1.15
    if hasattr(sky, "aerosol_density"):
        sky.aerosol_density = 1.35
    elif hasattr(sky, "dust_density"):
        sky.dust_density = 1.35
    sky.ozone_density = 1.1
    bg.inputs["Strength"].default_value = 0.55
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    nt.links.new(bg.outputs["Background"], out_node.inputs["Surface"])

    # Mặt biển phản chiếu phía dưới đường chân trời để phản chiếu IBL phía dưới xe có sắc xanh biển thật
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=5000.0)
    sea_mat = make_pbr_mat("CoastalHorizonSea", (0.04, 0.14, 0.18), roughness=0.22, metallic=0.05)
    add_mesh_obj("HorizonSea", bm, sea_mat, smooth=True)

    ibl_path = os.path.join(PBR_DIR, "coastal_sky_ibl.jpg")
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 90
    scene.render.filepath = ibl_path
    bpy.ops.render.render(write_still=True)
    print(f"@@BLENDER_IBL@@ path={ibl_path} bytes={os.path.getsize(ibl_path)}")


if __name__ == "__main__":
    export_cockpit_glb()
    render_coastal_ibl()
