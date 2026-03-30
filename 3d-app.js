// Configuration for Aurora Emerald theme
const COLORS = {
    primary: 0x00E676,   // Emerald Green
    secondary: 0x00B8D4, // Aqua
    ambient: 0x02120e    // Dark BG
};

// State Variables
let scene, camera, renderer, particlesMesh, geometriesGroup;
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;
const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

init();
animate();

function init() {
    // 1. Scene Setup
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(COLORS.ambient, 0.001);

    // 2. Camera Setup
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 2000);
    camera.position.z = 1000;

    // 3. Renderer Setup
    renderer = new THREE.WebGLRenderer({
        canvas: document.getElementById('bg-canvas'),
        alpha: true,
        antialias: true
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(COLORS.primary, 1.5, 2000);
    pointLight1.position.set(500, 500, 500);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(COLORS.secondary, 1.5, 2000);
    pointLight2.position.set(-500, -500, 500);
    scene.add(pointLight2);

    // 5. Create Objects

    geometriesGroup = new THREE.Group();
    scene.add(geometriesGroup);

    // Define material for wireframe crystals
    const crystalMaterial = new THREE.MeshPhongMaterial({
        color: COLORS.primary,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });

    // Solid Glass Material for contrast
    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: COLORS.secondary,
        metalness: 0.1,
        roughness: 0.1,
        transparent: true,
        opacity: 0.5,
        transmission: 0.9,
        ior: 1.5
    });

    // Add floating icosahedrons (crystals)
    for (let i = 0; i < 20; i++) {
        const h = Math.random() > 0.5 ? 50 : 100;
        const geometry = new THREE.IcosahedronGeometry(h, 0);
        
        // Randomly assign material
        const material = Math.random() > 0.3 ? crystalMaterial : glassMaterial;
        
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = (Math.random() - 0.5) * 2000;
        mesh.position.y = (Math.random() - 0.5) * 2000;
        mesh.position.z = (Math.random() - 0.5) * 1500;

        mesh.rotation.x = Math.random() * 2 * Math.PI;
        mesh.rotation.y = Math.random() * 2 * Math.PI;
        
        mesh.scale.x = mesh.scale.y = mesh.scale.z = Math.random() * 1.5 + 0.5;

        // Save random rotation speeds in userdata
        mesh.userData = {
            rx: (Math.random() - 0.5) * 0.01,
            ry: (Math.random() - 0.5) * 0.01,
            rz: (Math.random() - 0.5) * 0.01
        };

        geometriesGroup.add(mesh);
    }

    // Add particles for depth (stars/dust)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 3000;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 3,
        color: COLORS.primary,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // 6. Event Listeners
    document.addEventListener('mousemove', onDocumentMouseMove, false);
    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onDocumentMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) * 0.5;
    mouseY = (event.clientY - windowHalfY) * 0.5;
}

function animate() {
    requestAnimationFrame(animate);
    render();
}

function render() {
    // Parallax Target math
    targetX = mouseX * .001;
    targetY = mouseY * .001;

    // Scroll integration (rotate entire scene gently based on scroll)
    const scrollY = window.scrollY;

    // Rotate geometric shapes
    geometriesGroup.children.forEach(mesh => {
        mesh.rotation.x += mesh.userData.rx;
        mesh.rotation.y += mesh.userData.ry;
        mesh.rotation.z += mesh.userData.rz;
    });

    // Make particles slowly float upwards
    particlesMesh.rotation.y += 0.0005;
    particlesMesh.rotation.x += 0.0002;

    // Parallax Camera effect
    geometriesGroup.rotation.y += 0.05 * (targetX - geometriesGroup.rotation.y);
    geometriesGroup.rotation.x += 0.05 * (targetY - geometriesGroup.rotation.x);

    // Apply scroll offset rotation
    camera.position.y = -scrollY * 0.2; // Move camera down slightly as you scroll

    renderer.render(scene, camera);
}
