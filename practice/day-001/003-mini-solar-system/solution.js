// Reference solution; see the adjacent README for the mathematics and task.
export default function build({ THREE, scene }) {
  const sphere = (r, color, emissive = 0) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ color, emissive }));
  scene.add(sphere(.85, 0xffcb66, 0x775000));
  const data = [{r:2,w:1.3,c:0x87c7ff},{r:3.4,w:.8,c:0x80dfb7},{r:5,w:.45,c:0xe5879f}];
  const planets = data.map(({c}, i) => { const group = new THREE.Group(); group.add(sphere(.25 + i*.07,c)); scene.add(group); return group; });
  const moon = sphere(.12, 0xe0e0e0); planets[1].add(moon);
  return (t) => {
    data.forEach(({r,w}, i) => { const a = t*w+i; planets[i].position.set(r*Math.cos(a),0,r*Math.sin(a)); });
    moon.position.set(.7*Math.cos(3*t),0,.7*Math.sin(3*t));
  };
}
