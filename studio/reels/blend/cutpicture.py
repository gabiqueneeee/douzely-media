# python3 blend/cutpicture.py : draws the last picture under the blanket (goose-meaning) as img/goose-cut.exr, which the scissors then cut. Run it again when that shot changes.
import sys, os; here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here); import bpy, meaning; from film import Film
F = Film('goose-meaning'); s, pose = meaning.build(int(F.end * 30), {'film': F}); pose((round(F.a('cut') * 30) - 1) / 30); bpy.context.view_layer.update()
s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = 720, 1280, 100; s.cycles.samples = 40; i = s.render.image_settings; i.file_format = 'OPEN_EXR'; i.color_depth = '16'; i.exr_codec = 'DWAA'; s.render.filepath = here + '/../img/goose-cut.exr'; bpy.ops.render.render(write_still=True)
