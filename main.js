/* ===== HERO CANVAS — Particle Field + Floating Icosahedron ===== */
(function initHero() {
  const canvas = document.getElementById('heroCanvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  // Resize
  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // Particles
  const pCount = 1200;
  const pGeo   = new THREE.BufferGeometry();
  const pos    = new Float32Array(pCount * 3);
  const colors = new Float32Array(pCount * 3);

  for (let i = 0; i < pCount; i++) {
    pos[i * 3]     = (Math.random() - 0.5) * 120;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
    const t = Math.random();
    colors[i * 3]     = 0.44 + t * 0.3;
    colors[i * 3 + 1] = 0.18 + t * 0.2;
    colors[i * 3 + 2] = 1.0;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

  const pMat = new THREE.PointsMaterial({ size: 0.18, vertexColors: true, transparent: true, opacity: 0.7 });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Wireframe icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(6, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0xb347ff, wireframe: true, transparent: true, opacity: 0.35
  });
  const ico = new THREE.Mesh(icoGeo, icoMat);
  ico.position.set(14, -2, -8);
  scene.add(ico);

  // Outer ring torus
  const torusGeo = new THREE.TorusGeometry(9, 0.08, 8, 80);
  const torusMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff, transparent: true, opacity: 0.3 });
  const torus    = new THREE.Mesh(torusGeo, torusMat);
  torus.position.set(14, -2, -8);
  torus.rotation.x = Math.PI / 2.5;
  scene.add(torus);

  // Mouse parallax
  let mx = 0, my = 0;
  window.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth  - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate(t) {
    requestAnimationFrame(animate);
    const s = t * 0.001;
    particles.rotation.y = s * 0.05;
    particles.rotation.x = s * 0.02;
    ico.rotation.x = s * 0.4;
    ico.rotation.y = s * 0.6;
    torus.rotation.z = s * 0.3;
    camera.position.x += (mx * 3 - camera.position.x) * 0.03;
    camera.position.y += (-my * 2 - camera.position.y) * 0.03;
    renderer.render(scene, camera);
  }
  animate(0);
})();

/* ===== ABOUT CANVAS — Rotating Octahedron ===== */
(function initAbout() {
  const canvas = document.getElementById('aboutCanvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 6;

  function resizeAbout() {
    const w = canvas.parentElement.clientWidth;
    renderer.setSize(w, 350);
    camera.aspect = w / 350;
    camera.updateProjectionMatrix();
  }
  resizeAbout();
  window.addEventListener('resize', resizeAbout);

  // Inner solid
  const geo1 = new THREE.OctahedronGeometry(2, 0);
  const mat1 = new THREE.MeshBasicMaterial({ color: 0xb347ff, wireframe: true, transparent: true, opacity: 0.5 });
  const mesh1 = new THREE.Mesh(geo1, mat1);
  scene.add(mesh1);

  // Outer cage
  const geo2 = new THREE.OctahedronGeometry(2.8, 1);
  const mat2 = new THREE.MeshBasicMaterial({ color: 0x00f5ff, wireframe: true, transparent: true, opacity: 0.2 });
  const mesh2 = new THREE.Mesh(geo2, mat2);
  scene.add(mesh2);

  // Orbiting ring
  const rGeo = new THREE.TorusGeometry(3.5, 0.04, 6, 60);
  const rMat = new THREE.MeshBasicMaterial({ color: 0x4d79ff, transparent: true, opacity: 0.4 });
  const ring = new THREE.Mesh(rGeo, rMat);
  ring.rotation.x = Math.PI / 3;
  scene.add(ring);

  function animate(t) {
    requestAnimationFrame(animate);
    const s = t * 0.001;
    mesh1.rotation.x = s * 0.5;
    mesh1.rotation.y = s * 0.8;
    mesh2.rotation.x = -s * 0.3;
    mesh2.rotation.z = s * 0.4;
    ring.rotation.y  = s * 0.6;
    renderer.render(scene, camera);
  }
  animate(0);
})();

/* ===== ORBIT CANVAS — Tech Labels Orbiting ===== */
(function initOrbit() {
  const canvas = document.getElementById('orbitCanvas');
  const ctx    = canvas.getContext('2d');
  const techs  = ['Java', 'Spring Boot', 'React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Google Cloud', 'MongoDB', 'N8N'];

  function resize() {
    canvas.width  = canvas.parentElement.clientWidth;
    canvas.height = 300;
  }
  resize();
  window.addEventListener('resize', resize);

  let angle = 0;
  function draw() {
    requestAnimationFrame(draw);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2, cy = canvas.height / 2;
    const rx = Math.min(cx - 60, 320), ry = 100;

    // Faint orbit ellipse
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(179,71,255,0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();

    techs.forEach((label, i) => {
      const a = angle + (i / techs.length) * Math.PI * 2;
      const x = cx + rx * Math.cos(a);
      const y = cy + ry * Math.sin(a);
      const scale = (y - cy + ry) / (2 * ry);
      const sz = 0.7 + scale * 0.7;
      const alpha = 0.4 + scale * 0.6;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `${Math.round(10 * sz + 4)}px 'Orbitron', monospace`;
      ctx.fillStyle = i % 2 === 0 ? '#b347ff' : '#00f5ff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Glow
      ctx.shadowColor = i % 2 === 0 ? '#b347ff' : '#00f5ff';
      ctx.shadowBlur  = 8 * scale;
      ctx.fillText(label, x, y);
      ctx.restore();
    });

    angle += 0.006;
  }
  draw();
})();

/* ===== CONTACT CANVAS — Grid Lines ===== */
(function initContact() {
  const canvas = document.getElementById('contactCanvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 6, 20);
  camera.lookAt(0, 0, 0);

  function resize() {
    const el = canvas.parentElement;
    renderer.setSize(el.clientWidth, el.clientHeight);
    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // Grid
  const gMat = new THREE.LineBasicMaterial({ color: 0x4d79ff, transparent: true, opacity: 0.15 });
  const gGeo = new THREE.BufferGeometry();
  const verts = [];
  const size = 40, step = 4;
  for (let i = -size; i <= size; i += step) {
    verts.push(-size, 0, i,   size, 0, i);
    verts.push(i, 0, -size,   i, 0,  size);
  }
  gGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3));
  scene.add(new THREE.LineSegments(gGeo, gMat));

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.005;
    camera.position.y = 6 + Math.sin(t) * 2;
    renderer.render(scene, camera);
  }
  animate();
})();

/* ===== NAVBAR SCROLL ===== */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== MOBILE NAV ===== */
document.getElementById('navToggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'))
);

/* ===== INTERSECTION OBSERVER — reveal + skill bars ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const delay = parseInt(el.dataset.delay || 0);

    setTimeout(() => {
      el.classList.add('visible');

      // Animate skill bars inside the card
      el.querySelectorAll('.bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });

      // Counter animation for stats
      el.querySelectorAll('.stat-num').forEach(num => {
        const target = +num.dataset.target;
        let cur = 0;
        const step = target / 40;
        const interval = setInterval(() => {
          cur = Math.min(cur + step, target);
          num.textContent = Math.floor(cur);
          if (cur >= target) clearInterval(interval);
        }, 30);
      });
    }, delay);

    observer.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.skill-card, .timeline-item, .project-card, .about-stats').forEach(el => observer.observe(el));

// /* ===== CONTACT FORM ===== */
// document.getElementById('contactForm').addEventListener('submit', function(e) {
//   e.preventDefault();
//   const btn = this.querySelector('button[type="submit"]');
//   const orig = btn.textContent;
//   btn.textContent = 'Sending...';
//   btn.disabled = true;
//   setTimeout(() => {
//     btn.textContent = 'Message Sent!';
//     btn.style.background = 'linear-gradient(135deg, #00f5ff, #4d79ff)';
//     setTimeout(() => { btn.textContent = orig; btn.disabled = false; btn.style.background = ''; }, 3000);
//     this.reset();
//   }, 1200);
// });


  document.getElementById('downloadCV').addEventListener('click', async function (e) {
    // 1. Stop the default static link behavior
    e.preventDefault(); 

    const fileUrl = this.getAttribute('href');
    
    // 2. Generate a random string or number (e.g., 6-digit random ID)
    const randomValue = Math.random().toString(36).substring(2, 8).toUpperCase(); 
    const newFileName = `ParakathBegam_AI_Engineer_${randomValue}.pdf`;

    try {
      // 3. Fetch the original file from the resume folder into memory (creates a copy)
      const response = await fetch(fileUrl);
      if (!response.ok) throw new Error('File not found');
      const fileBlob = await response.blob();

      // 4. Create a temporary object URL for the copied file and trigger download
      const blobUrl = URL.createObjectURL(fileBlob);
      const tempLink = document.createElement('a');
      tempLink.href = blobUrl;
      tempLink.download = newFileName;

      document.body.appendChild(tempLink);
      tempLink.click();

      // 5. Clean up memory
      document.body.removeChild(tempLink);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open original file if fetch fails
      window.open(fileUrl, '_blank');
    }
  });

/* ===== CONTACT FORM TO EMAIL (AJAX via Web3Forms) ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const formStatus = document.getElementById('contactFormStatus');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    formStatus.textContent = '';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm)
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'The form service rejected the message.');
      }

      formStatus.textContent = 'Message sent successfully. Thank you!';
      submitBtn.textContent = 'Message Sent!';
      contactForm.reset();
    } catch (error) {
      console.error('Contact form submission failed:', error);
      formStatus.textContent = 'Your message could not be sent. Please try again later.';
      submitBtn.textContent = 'Send Failed';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}
/* ===== CASE STUDY MODAL ===== */
const caseStudyModals = {
  ecommerce: document.getElementById('caseStudyModal'),
  'linkedin-automation': document.getElementById('linkedinAutomationModal'),
  'adk-project': document.getElementById('adkProjectModal')
};

document.querySelectorAll('[data-case-study]').forEach(btn => {
  const modal = caseStudyModals[btn.dataset.caseStudy];
  if (!modal) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('.case-study-modal').forEach(modal => {
  const closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  };

  modal.querySelector('[data-close-case-study]').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;

  const openModal = Object.values(caseStudyModals).find(modal => modal && modal.style.display === 'flex');
  if (openModal) {
    openModal.style.display = 'none';
    document.body.style.overflow = '';
  }
});
