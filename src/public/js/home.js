console.log("FURNOVA Three.js Showroom Initialized");

(function () {
  const container = document.getElementById("threejs-furniture-canvas");
  if (!container || typeof THREE === "undefined") return;

  // 1. Scene & Camera Setup
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );
  const defaultCameraPos = new THREE.Vector3(3.4, 2.3, 3.8);
  camera.position.copy(defaultCameraPos);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);

  // 2. Orbit Controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 2.4;
  controls.maxDistance = 7.5;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.target.set(0, 0.72, 0);
  controls.update();

  // 3. Studio Three-Point Lighting
  const ambientLight = new THREE.AmbientLight(0xfff9f2, 0.72);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.15);
  keyLight.position.set(4.5, 6.5, 4.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 2048;
  keyLight.shadow.mapSize.height = 2048;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 18;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xeef3f8, 0.45);
  fillLight.position.set(-4.5, 3.0, -3.0);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0xc86d51, 0.35, 12);
  rimLight.position.set(-2.5, 2.5, 3.5);
  scene.add(rimLight);

  // 4. Architectural Showroom Pedestal & Shadow Floor
  const pedestalGeo = new THREE.CylinderGeometry(1.65, 1.72, 0.12, 64);
  const pedestalMat = new THREE.MeshStandardMaterial({
    color: 0xf4f1ea,
    roughness: 0.85,
    metalness: 0.02,
  });
  const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
  pedestal.position.y = -0.06;
  pedestal.receiveShadow = true;
  scene.add(pedestal);

  const ringGeo = new THREE.RingGeometry(1.66, 1.685, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xc86d51,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.45,
  });
  const accentRing = new THREE.Mesh(ringGeo, ringMat);
  accentRing.rotation.x = -Math.PI / 2;
  accentRing.position.y = 0.002;
  scene.add(accentRing);

  // 5. Procedural Sculptural Walnut & Boucle Lounge Chair
  const chairGroup = new THREE.Group();

  // Materials
  const walnutMaterial = new THREE.MeshStandardMaterial({
    color: 0x5c3a24,
    roughness: 0.38,
    metalness: 0.08,
  });

  const upholsteryMaterial = new THREE.MeshStandardMaterial({
    color: 0xeae4d7,
    roughness: 0.92,
    metalness: 0.0,
  });

  const brassMaterial = new THREE.MeshStandardMaterial({
    color: 0xc5a065,
    roughness: 0.25,
    metalness: 0.85,
  });

  // Helper to create rounded box geometry via ExtrudeGeometry
  function createRoundedBox(width, height, depth, radius) {
    const shape = new THREE.Shape();
    const x = -width / 2;
    const y = -height / 2;
    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);

    const extrudeSettings = {
      steps: 1,
      depth: depth - radius * 2,
      bevelEnabled: true,
      bevelThickness: radius,
      bevelSize: radius,
      bevelSegments: 4,
    };
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }

  // Seat Cushion (plush bouclé)
  const seatGeo = createRoundedBox(1.18, 0.24, 1.12, 0.07);
  const seatMesh = new THREE.Mesh(seatGeo, upholsteryMaterial);
  seatMesh.position.set(0, 0.56, 0.04);
  seatMesh.rotation.x = -0.04;
  seatMesh.castShadow = true;
  seatMesh.receiveShadow = true;
  chairGroup.add(seatMesh);

  // Backrest Cushion (angled ergonomic curve)
  const backGeo = createRoundedBox(1.16, 0.62, 0.22, 0.07);
  const backMesh = new THREE.Mesh(backGeo, upholsteryMaterial);
  backMesh.position.set(0, 0.96, -0.42);
  backMesh.rotation.x = -0.22;
  backMesh.castShadow = true;
  backMesh.receiveShadow = true;
  chairGroup.add(backMesh);

  // Walnut Under-seat Frame Apron
  const apronGeo = createRoundedBox(1.22, 0.08, 1.14, 0.015);
  const apronMesh = new THREE.Mesh(apronGeo, walnutMaterial);
  apronMesh.position.set(0, 0.42, 0.02);
  apronMesh.rotation.x = -0.04;
  apronMesh.castShadow = true;
  chairGroup.add(apronMesh);

  // Tapered Sculptural Walnut Legs + Armrest Frames (Left & Right)
  [-0.64, 0.64].forEach((sideX) => {
    // Front Leg
    const frontLegGeo = new THREE.CylinderGeometry(0.036, 0.024, 0.78, 20);
    const frontLeg = new THREE.Mesh(frontLegGeo, walnutMaterial);
    frontLeg.position.set(sideX, 0.39, 0.46);
    frontLeg.rotation.x = 0.06;
    frontLeg.castShadow = true;
    chairGroup.add(frontLeg);

    // Brass Foot Ferrule
    const ferruleGeo = new THREE.CylinderGeometry(0.026, 0.024, 0.06, 20);
    const ferrule = new THREE.Mesh(ferruleGeo, brassMaterial);
    ferrule.position.set(sideX, 0.03, 0.48);
    ferrule.rotation.x = 0.06;
    chairGroup.add(ferrule);

    // Rear Swept Leg
    const backLegGeo = new THREE.CylinderGeometry(0.036, 0.024, 0.82, 20);
    const backLeg = new THREE.Mesh(backLegGeo, walnutMaterial);
    backLeg.position.set(sideX, 0.40, -0.46);
    backLeg.rotation.x = -0.14;
    backLeg.castShadow = true;
    chairGroup.add(backLeg);

    // Sculpted Walnut Armrest
    const armGeo = createRoundedBox(0.09, 0.055, 1.08, 0.02);
    const armMesh = new THREE.Mesh(armGeo, walnutMaterial);
    armMesh.position.set(sideX, 0.78, 0.0);
    armMesh.rotation.x = -0.03;
    armMesh.castShadow = true;
    chairGroup.add(armMesh);
  });

  // Backrest Walnut Spine Support
  const spineGeo = createRoundedBox(0.96, 0.07, 0.05, 0.015);
  const spineMesh = new THREE.Mesh(spineGeo, walnutMaterial);
  spineMesh.position.set(0, 0.94, -0.54);
  spineMesh.rotation.x = -0.22;
  spineMesh.castShadow = true;
  chairGroup.add(spineMesh);

  scene.add(chairGroup);

  // 6. Interactive UI Controls (Upholstery Swatches, Spin Toggle, Camera Reset)
  let autoSpin = true;

  $(".upholstery-btn").on("click", function () {
    $(".upholstery-btn").removeClass("active");
    $(this).addClass("active");
    const hexColor = $(this).data("color");
    upholsteryMaterial.color.set(hexColor);
  });

  $("#toggle-spin-btn").on("click", function () {
    autoSpin = !autoSpin;
    $(this).text(autoSpin ? "Pause Spin" : "Resume Spin");
  });

  $("#reset-camera-btn").on("click", function () {
    camera.position.copy(defaultCameraPos);
    controls.target.set(0, 0.72, 0);
    controls.update();
  });

  // 7. Animation Loop & Responsive Resize
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    if (autoSpin) {
      chairGroup.rotation.y += 0.0045;
    }
    // Subtle organic studio float
    chairGroup.position.y = Math.sin(elapsed * 1.4) * 0.015;

    controls.update();
    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
})();
