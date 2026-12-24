"""clean 3D letters: outline of each glyph drawn once as rings, then thickness and a round edge (method from the OpenDayKit film)"""
def glyph(ch, path, k=3, soft=8):
    from fontTools.ttLib import TTFont; from fontTools.pens.recordingPen import DecomposingRecordingPen; import cv2
    from skimage.measure import find_contours, approximate_polygon
    f = TTFont(path); gs = f.getGlyphSet(); em = 1000 / f['head'].unitsPerEm; pen = DecomposingRecordingPen(gs); gs[f.getBestCmap()[ord(ch)]].draw(pen); im = np.zeros((1300 * k, 1100 * k), np.uint8); C_ = []; T = lambda q: np.array([(q[0] * em + 100) * k, (900 - q[1] * em) * k], float)
    for op, a in pen.value:
        if op == 'moveTo': C_.append([T(a[0])])
        elif op == 'lineTo': C_[-1].append(T(a[0]))
        elif op == 'qCurveTo':
            q = [T(x) for x in a]; on = C_[-1][-1]
            for i in range(len(q) - 1): e = q[i + 1] if i == len(q) - 2 else (q[i] + q[i + 1]) / 2; C_[-1] += [(1 - t) ** 2 * on + 2 * t * (1 - t) * q[i] + t * t * e for t in np.linspace(0, 1, 13)[1:]]; on = e
        elif op == 'curveTo': p0 = C_[-1][-1]; p1, p2, p3 = (T(x) for x in a); C_[-1] += [(1 - t) ** 3 * p0 + 3 * t * (1 - t) ** 2 * p1 + 3 * t * t * (1 - t) * p2 + t ** 3 * p3 for t in np.linspace(0, 1, 13)[1:]]
    W_ = np.zeros((im.shape[0], im.shape[1] + 1), np.int16)
    for c in C_:
        for p, q in zip(c, c[1:] + c[:1]):
            lo, hi = sorted((p[1], q[1])); y = np.arange(math.ceil(lo - .5), math.ceil(hi - .5))
            if len(y): x = p[0] + (q[0] - p[0]) * (y + .5 - p[1]) / (q[1] - p[1]); np.add.at(W_, (y, np.clip(np.round(x).astype(int), 0, im.shape[1])), 1 if q[1] > p[1] else -1)
    im = (np.cumsum(W_, 1)[:, :-1] != 0).astype(np.uint8) * 255
    return [np.stack([r[:-1, 1] / k - 100, 900 - r[:-1, 0] / k], 1) / 1000 for r in (approximate_polygon(q, .35) for q in find_contours(cv2.GaussianBlur(im, (0, 0), soft).astype(np.float32), 127))]
def letter(ch, m, size, path, B=.07, ext=.5):
    """returns mesh (standing, facing -Y, centred on x, baseline at 0), width"""
    d = bpy.data.curves.new('l', 'CURVE'); d.dimensions = '2D'; d.fill_mode = 'BOTH'; d.extrude = ext; d.bevel_depth = B; d.bevel_resolution = 3; d.offset = -B * .3; R = [r * size for r in glyph(ch, path)]; x0, x1 = min(r[:, 0].min() for r in R), max(r[:, 0].max() for r in R); lo = min(r[:, 1].min() for r in R)
    for r in R:
        s = d.splines.new('POLY'); s.points.add(len(r) - 1); s.use_cyclic_u = True
        for q, (x, y) in zip(s.points, r): q.co = (x - (x0 + x1) / 2, y, 0, 1)
    d.materials.append(_m(m)); o = link(bpy.data.objects.new('l', d)); o.rotation_euler = UP; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); me.transform(o.matrix_world); [setattr(p, 'use_smooth', True) for p in me.polygons]; me.set_sharp_from_angle(angle=.6); bpy.data.objects.remove(o); return me, x1 - x0, lo
