import { loadAsset,bounds,fitCamera,floor,panel,slider } from '../asset-tools.js';

export default async function build({THREE,scene,camera,renderer,controls}){
  const source=await loadAsset('panel');
  const size=bounds(source).getSize(new THREE.Vector3());
  const pavilion=new THREE.Group();scene.add(pavilion);floor(scene,24);
  let radius=3,count=12,offset=0;
  const ui=panel(renderer),info=ui.label('');
  function redraw(){
    pavilion.clear();
    for(let i=0;i<count;i++){
      const theta=offset+2*Math.PI*i/count;
      const x=radius*Math.cos(theta),z=radius*Math.sin(theta);
      const module=source.clone(true);
      module.position.set(x,0,z);
      // Local +Z faces the point farther away from the circular center.
      module.rotation.y=Math.atan2(x,z);
      pavilion.add(module);
    }
    const chord=2*radius*Math.sin(Math.PI/count);
    info.textContent='Chord: '+chord.toFixed(2)+(chord<size.x?' · Potential overlap':' · Width clearance estimate OK');
  }
  slider(ui,'Radius',2,5,.25,radius,v=>{radius=v;redraw();});
  slider(ui,'Panels',3,24,1,count,v=>{count=v;redraw();});
  slider(ui,'Offset °',0,360,5,0,v=>{offset=THREE.MathUtils.degToRad(v);redraw();});
  redraw();fitCamera(pavilion,camera,controls,1.45);
  ui.button('Fit current layout',()=>fitCamera(pavilion,camera,controls,1.3));
}
