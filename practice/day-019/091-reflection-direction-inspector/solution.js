import {setupStudio} from '../studio.js';
import {reflectionVectors} from '../reflection-tools.js';
import {panel,slider} from '../../day-018/asset-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  setupStudio(THREE,scene,renderer);
  const r=1.6,sphere=new THREE.Mesh(new THREE.SphereGeometry(r,64,32),new THREE.MeshStandardMaterial({color:0xb8c3d2,metalness:1,roughness:.18}));
  scene.add(sphere);
  camera.position.set(6,3,7);controls.update();
  let angle=.2;
  const ui=panel(renderer),info=ui.label('');
  slider(ui,'Surface angle °',0,360,1,11.46,v=>{angle=THREE.MathUtils.degToRad(v);});
  const marker=new THREE.Mesh(new THREE.SphereGeometry(.065,16,12),new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false}));
  scene.add(marker);
  function arrow(color){const a=new THREE.ArrowHelper(new THREE.Vector3(1,0,0),new THREE.Vector3(),1.7,color,.25,.13);scene.add(a);return a;}
  const incoming=arrow(0xffaf61),normal=arrow(0x75edaf),reflected=arrow(0x70b0ff);
  return ()=>{
    const v=reflectionVectors(THREE,angle,r,camera.position);
    marker.position.copy(v.point);
    normal.position.copy(v.point);normal.setDirection(v.normal);
    incoming.position.copy(v.point).addScaledVector(v.incident,-1.7);incoming.setDirection(v.incident);
    reflected.position.copy(v.point);reflected.setDirection(v.reflected);
    incoming.visible=reflected.visible=v.visible;
    info.textContent=v.visible?'I · N = '+v.dot.toFixed(3)+' · orange: incidence · green: normal · blue: reflection':'Selected point grazing/back-facing; orbit to its visible side.';
  };
}
