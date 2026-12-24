"""Name: fresh mist, a finger writes Pardon ?; the two cups now stand side by side"""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#5f7f8a', strength=.25, exposure=0); exec(open('/home/claude/biz/films/pardon/common.py').read())
window(False); lamps(); mug(7.4, -3.6).rotation_euler.z = 2.9; mug(10.5, -3.3, s=.94); writing('Pardon\u00a0?', 7.2, 0, 7.6)
def pose(f):
    put('word', -.02 + 1.06 * smooth((f - 8) / 56) if f < 64 else 2.); k = smooth(f / 150); view(-94 + 6 * k, 3, 45 - 4 * k, (0, 0, 7.2), lens=50); put('slide', .012 - .022 * k)
if __name__ == '__main__': run('name', 150, pose)
