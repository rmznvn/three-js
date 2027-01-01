import {panel,onPageExit,disposeOwned} from '../core.js';
class OrbitSystem {
  constructor(THREE,scene) {
    this.root = new THREE.Group(); scene.add(this.root);
    const geo = new THREE.SphereGeometry(.3,24,16);
    const mat = new THREE.MeshStandardMaterial({color:0x69c9ff});
    this.meshes = Array.from({length:8},()=>{
      const m = new THREE.Mesh(geo,mat); this.root.add(m); return m;
    });
    this.phase = 0; this.radius = 2; this.speed = .8;
  }
  update(dt) {
    this.phase += this.speed*dt;
    this.meshes.forEach((m,i)=>{
      const a = this.phase+i*2*Math.PI/this.meshes.length;
      m.position.set(this.radius*Math.cos(a), .8+.3*Math.sin(2*a), this.radius*Math.sin(a));
    });
  }
  dispose() {disposeOwned(this.root);}
}
export default function build({THREE,scene,renderer}) {
  const system = new OrbitSystem(THREE,scene);
  const ui = panel(renderer,'101 · Orbit system');
  const sync=()=>ui.status('Radius '+system.radius+' · Speed '+system.speed.toFixed(1));
  ui.button('Toggle radius',()=>{system.radius=system.radius===2?3:2;sync();});
  ui.button('Pause / resume',()=>{system.speed=system.speed===0?.8:0;sync();});
  sync();system.update(0);
  onPageExit(()=>{system.dispose();ui.dispose();});
  return (_elapsed,dt)=>system.update(Math.min(dt,.1));
}
