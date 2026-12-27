// Reference solution; see the adjacent README for the mathematics and task.
export default function build({ THREE, scene }) {
  const side=15, spacing=.55;
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(.16, 12, 8), new THREE.MeshStandardMaterial({color:0x5cc9cc}), side*side);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const dummy=new THREE.Object3D();
  return (t)=>{
    let i=0;
    for(let row=0;row<side;row++) for(let col=0;col<side;col++){
      const x=(col-(side-1)/2)*spacing, z=(row-(side-1)/2)*spacing;
      dummy.position.set(x,.65*Math.sin(1.2*x+.7*z-2*t),z);
      dummy.updateMatrix(); mesh.setMatrixAt(i++,dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  };
}
