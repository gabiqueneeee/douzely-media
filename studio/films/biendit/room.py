"""the classroom: wall, wainscot, blackboard, desk top. Shared by hook, tool and name"""
WY = 15.0; mat('wallc', '#d6cdf2', .92); mat('wains', '#b9aae6', .5, coat=.1); mat('trim', '#fbfaff', .5, coat=.1)
def wall(x0=-46, x1=46, z1=34):
    box(x1 - x0, .5, z1 + 14, (x0 + x1) / 2, WY + .25, -14, 'wallc', 0); panels(x0, x1, WY - .22, -14, 2.6, 'oakv', 1.7); box(x1 - x0, .55, .45, (x0 + x1) / 2, WY - .25, 2.6, 'oak', .08); box(x1 - x0, .4, .16, (x0 + x1) / 2, WY - .2, 3.05, 'oak', .05)
def blackboard(cx, w, z0, h, img, parts=True):
    g = grp(cx, WY - .28, z0); pic(w, h, tex(img, rough=.9), 0, -.02, h / 2, g, UP); [box(.55, .4, h + 1.1, s * (w / 2 + .27), 0, -.55, 'oakv', .08, g) for s in (-1, 1)]; [box(w + .2, .4, .55, 0, 0, z, 'oak', .08, g) for z in (-.55, h)]; box(w + 1.1, 1.25, .2, 0, -.75, -.72, 'oak', .06, g); box(w + 1.1, .16, .3, 0, -1.32, -.72, 'oak', .05, g); return g
def desktop(x0=-32, x1=32, y0=-9, y1=10.5, front=True):
    boards(x0, x1, y0, y1, 0, 'desk', 9, .55)
    if front: box(x1 - x0, .5, 14, 0, y0 + .5, -14.5, 'nut', .05)

def gobo(P, D=(-13, -13, 11), dist=26, w=26, h=22, nx=3, nz=3, t=1.0, side=60):
    """window frame outside the picture: the sun throws its shadow over the set. P = where the middle of the light falls, D = direction to the sun"""
    d = Vector(D).normalized(); o = grp(); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); o.location = Vector(P) + d * dist; mat('gob', '#8a7fb8', .9)
    [box(t, h, .2, -w / 2 + w * i / nx, 0, 0, 'gob', 0, o) for i in range(1, nx)]; [box(w, t, .2, 0, -h / 2 + h * i / nz, 0, 'gob', 0, o) for i in range(1, nz)]
    for s in (-1, 1): box(side, 3 * h, .2, s * (w / 2 + side / 2), 0, 0, 'gob', 0, o); box(w, h, .2, 0, s * h, 0, 'gob', 0, o)
    for q in o.children: q.visible_camera = False; q.visible_diffuse = False; q.visible_glossy = False
