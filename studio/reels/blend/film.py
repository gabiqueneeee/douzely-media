# What a scene knows about its reel: when each beat starts and stops, and how loud the voice is. No Blender in here.
import json, os
class Film:
    def __init__(s, name):
        d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'scripts', name); s.script = json.load(open(d + '.json')); T = json.load(open(d + '.time.json')); s.end = T['end']; s.volume = T.get('loud', []); s.beats = {}
        for q, b in zip(s.script['beats'], T['beats']): s.beats[q.get('id', str(len(s.beats)))] = b
    def __getitem__(s, k): b = s.beats[k]; return b['a'], b['b']           # film['autumn'] -> (starts, stops)
    def a(s, k, d=0): return s.beats[k]['a'] + d                             # a moment counted from the start of a beat
    def b(s, k, d=0): return s.beats[k]['b'] + d                             # a moment counted from its end
    def loud(s, t): i = t * 30; k = int(i); v = s.volume; return 0. if k < 0 or k + 1 >= len(v) else v[k] + (v[k + 1] - v[k]) * (i - k)
