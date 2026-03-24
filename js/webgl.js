/* ════════════════════════════════════════════════════
   WEBGL — Three.js wireframe suit jacket
   ════════════════════════════════════════════════════ */

function initWebGL() {
  var canvas = document.getElementById('suitCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  var viewport = document.getElementById('webglViewport');
  var w = viewport.clientWidth;
  var h = viewport.clientHeight;

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
  camera.position.set(0, 0, 5);

  // Gold wireframe material
  var wireMat = new THREE.MeshBasicMaterial({
    color: 0xD4AF37,
    wireframe: true,
    transparent: true,
    opacity: 0.55
  });

  // Build simplified jacket shape from primitives
  var group = new THREE.Group();

  // Torso
  var torso = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 0.7, 4, 6, 2), wireMat);
  group.add(torso);

  // Shoulders
  var shoulderGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.7, 8);
  var shoulderL = new THREE.Mesh(shoulderGeo, wireMat);
  shoulderL.position.set(-1.15, 0.85, 0);
  shoulderL.rotation.z = Math.PI / 2;
  group.add(shoulderL);
  var shoulderR = shoulderL.clone();
  shoulderR.position.set(1.15, 0.85, 0);
  group.add(shoulderR);

  // Sleeves
  var sleeveGeo = new THREE.CylinderGeometry(0.2, 0.18, 1.8, 8);
  var sleeveL = new THREE.Mesh(sleeveGeo, wireMat);
  sleeveL.position.set(-1.15, -0.2, 0);
  group.add(sleeveL);
  var sleeveR = sleeveL.clone();
  sleeveR.position.set(1.15, -0.2, 0);
  group.add(sleeveR);

  // Collar / lapels
  var lapelGeo = new THREE.PlaneGeometry(0.35, 0.6, 2, 2);
  var lapelL = new THREE.Mesh(lapelGeo, wireMat);
  lapelL.position.set(-0.35, 1.0, 0.36);
  lapelL.rotation.y = 0.3;
  group.add(lapelL);
  var lapelR = new THREE.Mesh(lapelGeo, wireMat);
  lapelR.position.set(0.35, 1.0, 0.36);
  lapelR.rotation.y = -0.3;
  group.add(lapelR);

  group.position.y = -0.3;
  scene.add(group);

  // Lighting — warm gold ambience
  var pointLight = new THREE.PointLight(0xD4AF37, 0.8, 10);
  pointLight.position.set(2, 3, 4);
  scene.add(pointLight);

  var pointLight2 = new THREE.PointLight(0xD4AF37, 0.3, 10);
  pointLight2.position.set(-3, -1, 3);
  scene.add(pointLight2);

  scene.add(new THREE.AmbientLight(0xffffff, 0.12));

  // Mouse drag rotation
  var isDragging = false;
  var prevX = 0;
  var autoRotate = true;

  canvas.addEventListener('pointerdown', function (e) { isDragging = true; prevX = e.clientX; autoRotate = false; });
  window.addEventListener('pointerup', function () { isDragging = false; });
  canvas.addEventListener('pointermove', function (e) {
    if (!isDragging) return;
    var dx = e.clientX - prevX;
    group.rotation.y += dx * 0.008;
    prevX = e.clientX;
  });

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);
    if (autoRotate) group.rotation.y += 0.003;
    var time = Date.now() * 0.001;
    group.position.y = -0.3 + Math.sin(time) * 0.08;
    // Gentle breathing scale
    var breathe = 1 + Math.sin(time * 0.5) * 0.015;
    group.scale.set(breathe, breathe, breathe);
    // Slight light orbit
    pointLight.position.x = 2 + Math.sin(time * 0.7) * 1.5;
    pointLight.position.z = 4 + Math.cos(time * 0.7) * 1.5;
    renderer.render(scene, camera);
  }
  animate();

  // Resize handler
  window.addEventListener('resize', function () {
    var nw = viewport.clientWidth;
    var nh = viewport.clientHeight;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh);
  });
}
