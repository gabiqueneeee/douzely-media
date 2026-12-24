"""Win: the phone stands on the sill and shows where; then a hand wipes the mist away, from left to right"""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#5f7f8a', strength=.25, exposure=0); exec(open('/home/claude/biz/films/pardon/common.py').read())
LG = 'en' if 'pardon_en' in sys.argv[0] else 'fr'; window(); lamps(); mug(-10.4, -3.4); mug(10.9, -4.0, s=.94).rotation_euler.z = 2.5
G, Q = photo(7.3, -3.6, [f'ph_where_{LG}.jpg', f'ph_two_{LG}.jpg'], -.16, 7.4)
def pose(f):
    put('pen', 2.); u = back((f - 4) / 20, 1.2) if f > 4 else 0; G.location.z = -.25 - 12 * (1 - u); G.rotation_euler.x = -.13 + .5 * (1 - min(1, u)); hide(G, f <= 4)
    w = (f - 104) / 58; put('fog', 1.); put('fog_x', -13 + 25 * smooth(w) if w > 0 else -40.); Q[0].hide_render = f >= 112; Q[1].hide_render = f < 112
    k = smooth(f / 200); view(-90 + 5 - 9 * k, 4, 44 - 3 * k, (0, 0, 6.6), lens=50); put('slide', -.012 + .026 * k)
if __name__ == '__main__': run('win', 200, pose)
