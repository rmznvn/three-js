export function createStudio(
  THREE,
  renderer,
  warm = false
) {
  const room = new THREE.Scene();

  room.background = new THREE.Color(
    warm ? '#604638' : '#303b50'
  );

  function panel(color, strength, position, size) {
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color)
        .multiplyScalar(strength),
      side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      material
    );

    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);

    room.add(mesh);
  }

  // Large primary softbox.
  panel(
    warm ? '#ffd2a0' : '#ffffff',
    5, [-4, 3, 2], [4, 5]
  );

  // Secondary fill.
  panel(
    warm ? '#ffffff' : '#b9d8ff',
    3, [4, 1, -2], [2, 4]
  );

  // Overhead reflection.
  panel('#ffffff', 4, [0, 5, 0], [3, 3]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.04);

  // The generated render target remains alive.
  pmrem.dispose();

  room.traverse(object => {
    object.geometry?.dispose();
    object.material?.dispose();
  });

  return target;
}

// Each exercise uses the scene-wide environment, not explicit material maps.
export function setupStudio(THREE,scene,renderer,warm=false){
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
  const target=createStudio(THREE,renderer,warm);scene.environment=target.texture;
  return target;
}
