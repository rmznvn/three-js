// Reference solution; see the adjacent README for the mathematics and task.
export default function build({ THREE, scene }) {
  const count = 12, radius = 4;
  const geometry = new THREE.SphereGeometry(.25, 24, 16);
  const material = new THREE.MeshStandardMaterial({ color: 0x5b9cff });
  for (let i = 0; i < count; i++) {
    const theta = (2 * Math.PI * i) / count;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(radius * Math.cos(theta), 0, radius * Math.sin(theta));
    scene.add(mesh);
  }
}
