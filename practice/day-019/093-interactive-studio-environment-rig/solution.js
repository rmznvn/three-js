import {setupStudio} from '../studio.js';
import {rotatedPanel} from '../reflection-tools.js';
import {panel,slider} from '../../day-018/asset-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  setupStudio(THREE,scene,renderer);
  const sculpture=new THREE.Mesh(new THREE.TorusKnotGeometry(1.05,.34,160,20,2,3),new THREE.MeshStandardMaterial({color:0xc2c8d1,metalness:1,roughness:.16}));
  scene.add(sculpture);
  camera.position.set(7,4,9);controls.update();
  // This marker represents the primary environment panel (-4,3,2).
  const primary=new THREE.Vector3(-4,3,2);
  const marker=new THREE.Mesh(new THREE.SphereGeometry(.15,20,12),new THREE.MeshBasicMaterial({color:0xffe6be}));
  scene.add(marker);
  const guide=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),primary]),new THREE.LineBasicMaterial({color:0xffc18a,transparent:true,opacity:.5}));
  scene.add(guide);
  let angle=0,automatic=false;
  const ui=panel(renderer);
  const input=slider(ui,'Environment angle °',0,360,1,0,v=>{automatic=false;angle=THREE.MathUtils.degToRad(v);});
  const info=ui.label('');
  ui.button('Auto / manual',()=>{automatic=!automatic;});
  function renderOrientation(){
    scene.environmentRotation.y=angle;
    marker.position.copy(rotatedPanel(THREE,primary,angle));
    const a=guide.geometry.attributes.position;
    a.setXYZ(1,marker.position.x,marker.position.y,marker.position.z);a.needsUpdate=true;
    guide.geometry.computeBoundingSphere();
    const degrees=((THREE.MathUtils.radToDeg(angle)%360)+360)%360;
    if(automatic){input.value=String(Math.round(degrees));input.parentElement?.querySelector('output')?.replaceChildren(String(Math.round(degrees)));}
    info.textContent=(automatic?'Auto':'Manual')+' · '+degrees.toFixed(1)+'°';
  }
  renderOrientation();
  return (_,dt)=>{if(automatic)angle=(angle+.8*dt)%(2*Math.PI);renderOrientation();};
}
