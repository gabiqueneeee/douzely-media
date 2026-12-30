NN={};exec(open('/root/ph/a2/noeuds.py').read());import sys
print(';'.join(f'{n}:{NN[n][0]},{NN[n][1]},{NN[n][2]}:88,.64,{NN[n][3]},{NN[n][4]}' for n in sys.argv[1:]))
