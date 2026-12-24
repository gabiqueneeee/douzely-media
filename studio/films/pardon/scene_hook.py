"""Hook: somebody talks, their voice writes on the misted window; in the middle, the mist comes back, and nobody says so"""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#5f7f8a', strength=.25, exposure=0); exec(open('/home/claude/biz/films/pardon/common.py').read())
window(); lamps(); mug(-10.4, -3.4); mug(10.9, -4.0, s=.94).rotation_euler.z = 2.5
def pose(f):
    put('pen', .0 + 1.12 * smooth(f / 118) if f < 118 else 2.); put('fog', smooth((f - 104) / 62))
    k = f / 190; view(-90 - 4 + 8 * smooth(k), 3.5, 47 - 4 * smooth(k), (0, 0, 7.0), lens=50); put('slide', .012 * (1 - 2 * smooth(k)))
if __name__ == '__main__': run('hook', 190, pose)
