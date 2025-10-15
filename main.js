import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Geometría base
const geometry = new THREE.BoxGeometry(1, 1, 1);

// Materiales con nuevos colores
const material1 = new THREE.MeshStandardMaterial({ color: 0xffa500 }); // naranja
const material2 = new THREE.MeshStandardMaterial({ color: 0x8a2be2 }); // púrpura
const material3 = new THREE.MeshStandardMaterial({ color: 0x00ced1 }); // turquesa

// Crear 3 cubos
const cube1 = new THREE.Mesh(geometry, material1);
const cube2 = new THREE.Mesh(geometry, material2);
const cube3 = new THREE.Mesh(geometry, material3);

// Posiciones
cube1.position.x = -2;
cube2.position.x = 0;
cube3.position.x = 2;

// Añadir a la escena
scene.add(cube1);
scene.add(cube2);
scene.add(cube3);

// Luz
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
scene.add(directionalLight);

// Cámara
camera.position.z = 5;

// Velocidades de rotación diferentes
const speed1 = 0.01;
const speed2 = 0.03; // más rápido
const speed3 = 0.06; // aún más rápido

// Animación
function animate() {
    cube1.rotation.x += speed1;
    cube1.rotation.y += speed1;

    cube2.rotation.x += speed2;
    cube2.rotation.y += speed2;

    cube3.rotation.x += speed3;
    cube3.rotation.y += speed3;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
