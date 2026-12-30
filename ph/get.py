# get.py : objets de Poly Haven (CC0) nécessaires à l'appartement
import json,os,sys,urllib.request,concurrent.futures as cf
D='/root/ph/hav/';UA={'User-Agent':'vita-penthouse/1.0'}
L2='concrete_cat_statue gaming_console gamepad chess_set wine_bottles_01 vintage_video_camera digital_wrist_watch marble_bust_01 antique_katana_01 katana_stand_01 mantel_clock_01 Camera_01 pachira_aquatica_01 anthurium_botany_01 calathea_orbifolia_01 dutch_ship_large_01 horse_statue_01 bar_chair_round_01 modern_arm_chair_01 sofa_03 classic_laptop'.split()
L1='brass_goblets tea_set_01 food_apple_01 food_lime_01 lemon food_pomegranate_01 croissant wooden_cutting_board brass_pan_01 brass_pot_01 brass_pot_02 vintage_electric_kettle ceramic_vase_01 ceramic_vase_02 ceramic_vase_03 brass_vase_01 brass_vase_03 potted_plant_01 potted_plant_02 potted_plant_04 ornate_mirror_01 metal_tool_chest old_tyre desk_lamp_arm_01 office_notepads stationery_supplies brass_candleholders wooden_bowl_01 bananas binoculars vintage_suitcase bronze_whale_statue seadogs_compass standing_picture_frame_01 standing_picture_frame_02 rubber_duck_toy football throw_pillows_01 wooden_spoon wine_barrel_01 vintage_lighter pocket_watch round_spectacles decorative_book_set_01 modern_ceiling_lamp_01 modern_coffee_table_01 baseball_01'.split()
def go(n,r):
    d=D+n
    if os.path.exists(d+'/ok'):return n
    for t in range(4):
        try:
            q=json.load(urllib.request.urlopen(urllib.request.Request('https://api.polyhaven.com/files/'+n,headers=UA),timeout=60));g=q['gltf'].get(r) or q['gltf']['1k'];g=g['gltf'];os.makedirs(d,exist_ok=True);F={n+'.gltf':g['url'],**{k:v['url'] for k,v in g['include'].items()}}
            for k,u in F.items():
                p=d+'/'+k;os.makedirs(os.path.dirname(p),exist_ok=True)
                with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=120) as f:open(p,'wb').write(f.read())
            open(d+'/ok','w').write('1');return n
        except Exception as e:er=e
    print('RATÉ',n,er,flush=True)
with cf.ThreadPoolExecutor(8) as X:print(len([1 for r in X.map(lambda a:go(*a),[(n,'2k') for n in L2]+[(n,'1k') for n in L1]) if r]),'objets')
