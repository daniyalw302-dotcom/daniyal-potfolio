document.addEventListener("DOMContentLoaded", () => {

    // --- Interactive Preloader System ---
    const loader = document.getElementById("loader");
    const progressBar = document.querySelector(".loader-progress");
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = "0";
                setTimeout(() => loader.style.display = "none", 800);
            }, 200);
        }
        progressBar.style.width = `${progress}%`;
    }, 80);

    // --- Advanced Three.js 3D WebGL Background Pipeline ---
    const webglCanvas = document.getElementById("webgl-canvas");
    let scene, camera, renderer, starGeometry, starField, wireMesh;
    
    function initThreeEngine() {
        scene = new THREE.Scene();
        
        camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 40;

        renderer = new THREE.WebGLRenderer({ canvas: webglCanvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create Interactive Floating Particles (Stars)
        const particleCount = 250;
        starGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        
        for(let i = 0; i < particleCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 100;
        }
        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const starMaterial = new THREE.PointsMaterial({
            color: 0x00E5FF,
            size: 0.35,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        starField = new THREE.Points(starGeometry, starMaterial);
        scene.add(starField);

        // Add Premium Rotating Abstract Wireframe Geometry Cube
        const geometry = new THREE.IcosahedronGeometry(10, 1);
        const material = new THREE.MeshBasicMaterial({
            color: 0x7B2EFF,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        wireMesh = new THREE.Mesh(geometry, material);
        scene.add(wireMesh);

        // Ambient System Lighting setup
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);
    }
    
    initThreeEngine();

    // Mouse Vector Interactivity Parameters
    let targetX = 0, targetY = 0;
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - window.innerWidth / 2) * 0.05;
        mouseY = (event.clientY - window.innerHeight / 2) * 0.05;
    });

    // 60FPS WebGL Real-time Rendering Loop
    function renderLoop() {
        requestAnimationFrame(renderLoop);
        
        // Parallax easing mathematics
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        starField.rotation.y = targetX * 0.02;
        starField.rotation.x = -targetY * 0.02;
        
        wireMesh.rotation.y += 0.002;
        wireMesh.rotation.x += 0.001;
        
        renderer.render(scene, camera);
    }
    renderLoop();

    // Window Resize Handler Update Matrix
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // --- Premium Custom Cursor Easing Mechanics ---
    const cursor = document.querySelector(".custom-cursor");
    const cursorDot = document.querySelector(".custom-cursor-dot");
    
    if (window.innerWidth > 768) {
        document.addEventListener("mousemove", (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
        });

        document.querySelectorAll("a, button, input, textarea, .class-3d-tilt, .hamburger").forEach(element => {
            element.addEventListener("mouseenter", () => cursor.classList.add("expansion-state"));
            element.addEventListener("mouseleave", () => cursor.classList.remove("expansion-state"));
        });
    }

    // --- High-End Native 3D Hover Tilt Mechanics ---
    const tiltCards = document.querySelectorAll(".class-3d-tilt");
    tiltCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            const angleX = (yc - y) / 12; // Controls rotational axis force limits
            const angleY = (x - xc) / 12;
            
            card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
        });
        
        card.addEventListener("mouseleave", () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        });
    });

    // --- Infinite Typing Text Engine Loop ---
    const typingText = document.getElementById("typing-text");
    const roles = ["Professional Website Developer", "Front-End Developer", "UI/UX Designer", "Freelance Web Developer"];
    let roleIdx = 0, charIdx = 0, deleting = false;

    function handleTypingAnimation() {
        const currentString = roles[roleIdx];
        if (deleting) {
            typingText.textContent = currentString.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingText.textContent = currentString.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = deleting ? 35 : 75;

        if (!deleting && charIdx === currentString.length) {
            speed = 2000; // Standstill delay limit for reading ease
            deleting = true;
        } else if (deleting && charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            speed = 400;
        }

        setTimeout(handleTypingAnimation, speed);
    }
    if (typingText) handleTypingAnimation();

    // --- Fixed Navigation & Scroll Top Observers ---
    const navbar = document.querySelector(".navbar");
    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        const heightCalc = document.documentElement.scrollHeight - window.innerHeight;
        const widthProgress = (window.scrollY / heightCalc) * 100;
        scrollProgress.style.width = `${widthProgress}%`;

        if (window.scrollY > 40) navbar.classList.add("scrolled");
        else navbar.classList.remove("scrolled");

        if (window.scrollY > 550) {
            backToTop.style.opacity = "1";
            backToTop.style.pointerEvents = "auto";
        } else {
            backToTop.style.opacity = "0";
            backToTop.style.pointerEvents = "none";
        }
        
        trackNavigationHighlights();
    });

    // --- Mobile Structural Navigation Controls ---
    const hamburger = document.getElementById("hamburgerMenu");
    const navMenu = document.getElementById("navMenu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // --- Async Intersection Observers (Scroll View Reveal) ---
    const elementsToReveal = document.querySelectorAll(".scroll-reveal");
    
    const intersectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                
                // Specific dynamic initialization triggers inside active view blocks
                if (entry.target.classList.contains("skills-section")) {
                    document.querySelectorAll(".bar-fill").forEach(fill => {
                        fill.style.width = fill.getAttribute("data-progress");
                    });
                }
            }
        });
    }, { threshold: 0.12 });

    elementsToReveal.forEach(elem => intersectionObserver.observe(elem));

    // --- Automated Menu Highlight Synchronizer ---
    const siteSections = document.querySelectorAll("section");
    const linksCollection = document.querySelectorAll(".nav-link");

    function trackNavigationHighlights() {
        let activeId = "";
        siteSections.forEach(section => {
            const topOffset = section.offsetTop - 150;
            if (window.scrollY >= topOffset) {
                activeId = section.getAttribute("id");
            }
        });

        linksCollection.forEach(link => {
            link.classList.remove("active-link");
            if (link.getAttribute("href") === `#${activeId}`) {
                link.classList.add("active-link");
            }
        });
    }

    // --- Contact Pipeline Submission Actions ---
    const projectForm = document.getElementById("portfolioContactForm");
    const successBlock = document.getElementById("successBlock");

    if (projectForm) {
        projectForm.addEventListener("submit", (event) => {
            event.preventDefault();
            
            successBlock.classList.add("active");
            projectForm.reset();
            
            setTimeout(() => {
                successBlock.classList.remove("active");
            }, 5500);
        });
    }
});