// Reference solution; see the adjacent README for the mathematics and task.
export default function build({ THREE, scene }) {
  const radius = .5;
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), new THREE.MeshStandardMaterial({ color: 0xf6ac58 }));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ color: 0x414b5a, side: THREE.DoubleSide }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor, sphere);
  return (t) => { sphere.position.y = radius + 2.5 * Math.abs(Math.sin(2 * t)); };
}
