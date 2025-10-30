const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const solGeometry = new THREE.SphereGeometry(5, 32, 16);
const solMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const sol = new THREE.Mesh(solGeometry, solMaterial);
scene.add(sol);

function crearPlaneta(tam, color) {
  const geometry = new THREE.SphereGeometry(tam, 32, 16);
  const material = new THREE.MeshBasicMaterial({ color });
  return new THREE.Mesh(geometry, material);
}

const planetas = [
  crearPlaneta(0.4, 0xb2b2b2), // Mercurio
  crearPlaneta(0.7, 0xe6b800), // Venus
  crearPlaneta(0.8, 0x0000ff), // Tierra
  crearPlaneta(0.6, 0xff3300), // Marte
  crearPlaneta(2, 0xffcc00),   // Júpiter
  crearPlaneta(1.7, 0xffee88), // Saturno
  crearPlaneta(1, 0x00ffff),   // Urano
  crearPlaneta(1, 0x0000cc)    // Neptuno
];
planetas.forEach(p => scene.add(p));

function crearLunas(num, tam, color) {
  const grupoLunas = new THREE.Group();
  for (let i = 0; i < num; i++) {
    const geo = new THREE.SphereGeometry(tam, 16, 8);
    const mat = new THREE.MeshBasicMaterial({ color });
    const luna = new THREE.Mesh(geo, mat);
    const ang = (i * Math.PI * 2) / num;
    const dist = 1.2 + i * 0.25;
    luna.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
    grupoLunas.add(luna);
  }
  return grupoLunas;
}

const lunas = [
  crearLunas(2, 0.12, 0xffffff),
  crearLunas(3, 0.12, 0xffffff),
  crearLunas(1, 0.15, 0xffffff),
  crearLunas(4, 0.12, 0xffffff),
  crearLunas(5, 0.15, 0xffffff),
  crearLunas(6, 0.15, 0xffffff),
  crearLunas(7, 0.12, 0xffffff),
  crearLunas(8, 0.12, 0xffffff)
];
lunas.forEach(grupo => scene.add(grupo));

camera.position.set(0, 90, 0);
camera.lookAt(0, 0, 0);

const datos = [
  { distancia: 8, velocidad: 0.02, angulo: Math.random() * Math.PI * 2 },
  { distancia: 11, velocidad: 0.018, angulo: Math.random() * Math.PI * 2 },
  { distancia: 14, velocidad: 0.016, angulo: Math.random() * Math.PI * 2 },
  { distancia: 17, velocidad: 0.014, angulo: Math.random() * Math.PI * 2 },
  { distancia: 22, velocidad: 0.012, angulo: Math.random() * Math.PI * 2 },
  { distancia: 27, velocidad: 0.010, angulo: Math.random() * Math.PI * 2 },
  { distancia: 32, velocidad: 0.009, angulo: Math.random() * Math.PI * 2 },
  { distancia: 37, velocidad: 0.008, angulo: Math.random() * Math.PI * 2 }
];

function animate() {
  requestAnimationFrame(animate);

  planetas.forEach((planeta, i) => {
    const d = datos[i];
    d.angulo += d.velocidad;
    const x = Math.cos(d.angulo) * (d.distancia + Math.sin(Date.now() * 0.0003 + i) * 0.5);
    const z = Math.sin(d.angulo) * (d.distancia + Math.cos(Date.now() * 0.0003 + i) * 0.5);

    planeta.position.set(x, 0, z);
    lunas[i].position.copy(planeta.position);

    lunas[i].rotation.y += 0.02 + i * 0.002;
  });

  sol.rotation.y += 0.002;
  renderer.render(scene, camera);
}

animate();
