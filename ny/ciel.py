# ciel.py : vrai ciel (Poly Haven, CC0) : nuages de nuit teintés par la ville, ou aube dorée
SKY=dict(nuit=('kloppenheim_07_puresky',107.),aube=('kloppenheim_06_puresky',-6.))['aube' if AUBE else 'nuit']
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];N_=w.node_tree.nodes;L_=w.node_tree.links
tc_=N_.new('ShaderNodeTexCoord');mp_=N_.new('ShaderNodeMapping');mp_.inputs['Rotation'].default_value=(0,0,math.radians(SKY[1]));L_.new(tc_.outputs['Generated'],mp_.inputs[0]);en=N_.new('ShaderNodeTexEnvironment');en.image=bpy.data.images.load(D+'sky/%s-1k.hdr'%SKY[0]);L_.new(mp_.outputs[0],en.inputs[0])
if AUBE:
    b.inputs[1].default_value=.62;L_.new(en.outputs[0],b.inputs[0])
    sl=bpy.data.lights.new('soleil','SUN');sl.energy=7.;sl.angle=.012;sl.color=(1.,.50,.20);so=bpy.data.objects.new('soleil',sl);COL.objects.link(so);el,az=math.radians(6.),math.radians(120);so.rotation_euler=Vector((math.sin(az)*math.cos(el),math.cos(az)*math.cos(el),math.sin(el))).to_track_quat('Z','Y').to_euler()
else:
    # nuages : luminance du vrai ciel, teinte bleu nuit en haut, orangée près de l’horizon
    sx_=N_.new('ShaderNodeSeparateXYZ');L_.new(tc_.outputs['Generated'],sx_.inputs[0]);rw=N_.new('ShaderNodeValToRGB');L_.new(sx_.outputs[2],rw.inputs[0]);e_=rw.color_ramp.elements;e_[0].position=0.;e_[0].color=(.150,.088,.072,1);e_[1].position=.62;e_[1].color=(.030,.046,.092,1);q_=e_.new(.13);q_.color=(.075,.062,.084,1);bw=N_.new('ShaderNodeRGBToBW');L_.new(en.outputs[0],bw.inputs[0]);mm=N_.new('ShaderNodeMath');mm.operation='MULTIPLY_ADD';L_.new(bw.outputs[0],mm.inputs[0]);mm.inputs[1].default_value=2.2;mm.inputs[2].default_value=.18;mx=N_.new('ShaderNodeVectorMath');mx.operation='SCALE';L_.new(rw.outputs[0],mx.inputs[0]);L_.new(mm.outputs[0],mx.inputs['Scale']);L_.new(mx.outputs[0],b.inputs[0]);b.inputs[1].default_value=.55
