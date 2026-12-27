// Reference solution; see the adjacent README for the mathematics and task.
export default function build({ THREE, scene }) {
  const count=6000, arms=3, radius=6;
  const positions=new Float32Array(count*3), colors=new Float32Array(count*3);
  const core=new THREE.Color(0xffd69b), edge=new THREE.Color(0x527eff), color=new THREE.Color();
  for(let i=0;i<count;i++){
    const u=Math.random()**2, r=radius*u;
    const a=(i%arms)*2*Math.PI/arms+u*2*Math.PI*1.15;
    const spread=.12+.3*u;
    positions.set([r*Math.cos(a)+(Math.random()-.5)*spread, (Math.random()-.5)*spread, r*Math.sin(a)+(Math.random()-.5)*spread],i*3);
    color.copy(core).lerp(edge,u); colors.set([color.r,color.g,color.b],i*3);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions,3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors,3));
  const galaxy=new THREE.Points(geometry,new THREE.PointsMaterial({size:.045,vertexColors:true,sizeAttenuation:true}));
  scene.add(galaxy);
  return (t)=>{ galaxy.rotation.y=.09*t; };
}
