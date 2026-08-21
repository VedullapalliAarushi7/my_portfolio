/* ==========================================================================
   PREMIUM PORTFOLIO INTERACTIVE LOGIC (VERTICAL SCROLL VERSION)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // Elements
  const sections = document.querySelectorAll('.panel-section');
  const navLinks = document.querySelectorAll('.nav-link');
  const logo = document.querySelector('.logo');
  const navLinksContainer = document.getElementById('nav-links');
  const navIndicator = document.querySelector('.nav-indicator');
  const hamburger = document.getElementById('hamburger');
  const typewriterElement = document.getElementById('typewriter');
  const actionButtons = document.querySelectorAll('.scroll-prompt, .hero-actions .btn-primary');
  
  // Helper: check mobile screen
  const isMobile = () => window.innerWidth <= 768;

  /* ==========================================================================
     1. SCROLL SPY & NAVIGATION INDICATOR
     ========================================================================== */

  // Active Nav Underline Positioning
  function updateNavIndicator() {
    if (isMobile()) return;
    const activeLink = document.querySelector('.nav-link.active');
    if (activeLink) {
      const rect = activeLink.getBoundingClientRect();
      const containerRect = document.querySelector('.nav-container').getBoundingClientRect();
      navIndicator.style.left = `${rect.left - containerRect.left}px`;
      navIndicator.style.width = `${rect.width}px`;
    }
  }

  // Shift background orbs based on active index to change visual depth
  function shiftBackgroundOrbs(index) {
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');
    
    const orbConfig = [
      { o1: 'translate(0, 0) scale(1)', o2: 'translate(0, 0) scale(1)', o3: 'scale(1)' },
      { o1: 'translate(150px, 80px) scale(1.1)', o2: 'translate(-100px, -50px) scale(0.9)', o3: 'scale(1.2) translate(-50px, 50px)' },
      { o1: 'translate(-50px, 150px) scale(0.95)', o2: 'translate(100px, 80px) scale(1.15)', o3: 'scale(0.8) translate(100px, -100px)' },
      { o1: 'translate(100px, -50px) scale(1.05)', o2: 'translate(-150px, 100px) scale(0.9)', o3: 'scale(1.1) translate(0px, 120px)' },
      { o1: 'translate(-100px, 100px) scale(1.15)', o2: 'translate(80px, -90px) scale(1.05)', o3: 'scale(0.9) translate(-100px, -50px)' },
      { o1: 'translate(50px, 150px) scale(0.9)', o2: 'translate(-120px, 60px) scale(1.1)', o3: 'scale(1.2) translate(50px, -20px)' },
      { o1: 'translate(-80px, -80px) scale(1.1)', o2: 'translate(150px, 120px) scale(0.95)', o3: 'scale(1.0) translate(80px, 80px)' },
      { o1: 'translate(120px, 60px) scale(1.0)', o2: 'translate(-80px, -120px) scale(1.1)', o3: 'scale(0.85) translate(-120px, 40px)' }
    ];

    if (orbConfig[index]) {
      const config = orbConfig[index];
      orb1.style.transform = config.o1;
      orb2.style.transform = config.o2;
      orb3.style.transform = config.o3;
    }
  }

  let isScrolling = false;

  // Scroll Spy using IntersectionObserver
  const scrollSpyObserver = new IntersectionObserver((entries) => {
    if (isScrolling) return; // Skip spy calculations during smooth scrolling
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        
        if (activeLink) {
          // Remove active class from all links and sections
          navLinks.forEach(link => link.classList.remove('active'));
          sections.forEach(sec => sec.classList.remove('active'));
          
          // Add active class to current link and section
          activeLink.classList.add('active');
          entry.target.classList.add('active');
          
          // Sync indicators and background orbs
          updateNavIndicator();
          const index = parseInt(activeLink.getAttribute('data-index'));
          shiftBackgroundOrbs(index);
        }
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px' // Trigger active state when section takes up the center of viewport
  });

  // Observe all sections for scroll spy
  sections.forEach(section => scrollSpyObserver.observe(section));

  /* ==========================================================================
     2. VERTICAL SCROLL REVEAL & PARALLAX ANIMATIONS
     ========================================================================== */
  
  // Element reveal animation on scroll using IntersectionObserver
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, we don't need to observe it again
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px' // Trigger slightly before element enters view
  });

  // Observe elements
  const revealItems = document.querySelectorAll('.reveal-item');
  revealItems.forEach(item => revealObserver.observe(item));

  // Parallax Scroll & Edge Cases Highlight
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // 1. Parallax on Background Shapes
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
      const speed = (index + 1) * 0.08;
      const rotationSpeedX = scrolled * 0.1;
      const rotationSpeedY = scrolled * 0.05;
      shape.style.transform = `translateY(${scrolled * speed}px) rotateX(${rotationSpeedX}deg) rotateY(${rotationSpeedY}deg)`;
    });
    
    // 2. Parallax on Background Orbs
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');
    if (orb1 && orb2 && orb3) {
      orb1.style.marginTop = `${scrolled * 0.04}px`;
      orb2.style.marginTop = `${-scrolled * 0.03}px`;
      orb3.style.marginTop = `${scrolled * 0.02}px`;
    }

    // 3. Scroll spy fallback edge-case (Absolute Top and Absolute Bottom)
    if (isScrolling) return;

    if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 50)) {
      // Scrolled to bottom -> force Highlight Contact
      const contactLink = document.querySelector('.nav-link[href="#contact"]');
      if (contactLink && !contactLink.classList.contains('active')) {
        navLinks.forEach(link => link.classList.remove('active'));
        contactLink.classList.add('active');
        updateNavIndicator();
      }
    } else if (window.scrollY < 80) {
      // Scrolled to top -> force Highlight Home
      const homeLink = document.querySelector('.nav-link[href="#hero"]');
      if (homeLink && !homeLink.classList.contains('active')) {
        navLinks.forEach(link => link.classList.remove('active'));
        homeLink.classList.add('active');
        updateNavIndicator();
      }
    }
  });

  /* ==========================================================================
     3. EVENT LISTENERS
     ========================================================================== */

  // Click on Nav Links -> Smooth Scroll with strict indicator snap
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        // Strict snap: set active state immediately on click
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        updateNavIndicator();

        // Sync background orbs immediately
        const index = parseInt(link.getAttribute('data-index'));
        shiftBackgroundOrbs(index);

        // Lock scroll spy updates during scrolling transition
        isScrolling = true;

        const offset = 80;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Re-enable scroll spy calculations after scroll completes
        setTimeout(() => {
          isScrolling = false;
        }, 800);
      }
      
      // Close mobile menu if open
      navLinksContainer.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // Click on Logo -> Smooth Scroll to Top
  logo.addEventListener('click', (e) => {
    e.preventDefault();
    isScrolling = true;
    
    // Highlight home
    const homeLink = document.querySelector('.nav-link[href="#hero"]');
    if (homeLink) {
      navLinks.forEach(l => l.classList.remove('active'));
      homeLink.classList.add('active');
      updateNavIndicator();
      shiftBackgroundOrbs(0);
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    setTimeout(() => {
      isScrolling = false;
    }, 800);
  });

  // Scroll Prompts / Action button clicks
  actionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetIndex = parseInt(btn.getAttribute('data-target'));
      const targetIds = ['#hero', '#about', '#education', '#skills', '#projects', '#internship', '#certifications', '#contact'];
      const targetSection = document.querySelector(targetIds[targetIndex]);
      
      if (targetSection) {
        // Sync active nav item if it exists in the navLinks list
        const activeNavTarget = document.querySelector(`.nav-link[href="${targetIds[targetIndex]}"]`);
        if (activeNavTarget) {
          navLinks.forEach(l => l.classList.remove('active'));
          activeNavTarget.classList.add('active');
          updateNavIndicator();
          shiftBackgroundOrbs(parseInt(activeNavTarget.getAttribute('data-index')));
        }

        isScrolling = true;

        const offset = 80;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        setTimeout(() => {
          isScrolling = false;
        }, 800);
      }
    });
  });

  // Resize Handler to adjust sliding underline
  window.addEventListener('resize', () => {
    updateNavIndicator();
  });

  // Mobile Hamburger Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksContainer.classList.toggle('open');
  });

  /* ==========================================================================
     4. INTERACTIVE EFFECTS (CARDS GLOW, TYPEWRITER)
     ========================================================================== */

  // Cursor-Tracking Spotlight Glow & 3D Tilt on Glassmorphism Cards
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D Tilt Calculation
      const cardWidth = rect.width;
      const cardHeight = rect.height;
      const mouseX = x - cardWidth / 2;
      const mouseY = y - cardHeight / 2;
      
      const rotateX = -(mouseY / (cardHeight / 2)) * 6; // max 6 degrees tilt
      const rotateY = (mouseX / (cardWidth / 2)) * 6; // max 6 degrees tilt
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
  });

  // Typewriter role animation
  const roles = [
    "Full Stack Developer",
    "Computer Science Engineer",
    "AI / ML Enthusiast",
    "Creative Problem Solver"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeRole() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of text
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next
    }

    setTimeout(typeRole, typingSpeed);
  }

  // Start Typewriter
  if (typewriterElement) {
    setTimeout(typeRole, 1000);
  }

  /* ==========================================================================
     5. FORM SUBMISSION VALIDATION & RESPONSE
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.btn-submit');
      const origText = submitBtn.querySelector('span').textContent;
      
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Sending Message...';
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      const formData = new FormData(contactForm);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      })
      .then(async (response) => {
        let jsonRes = await response.json();
        if (response.status == 200) {
          formStatus.classList.add('success');
          formStatus.textContent = '✓ ' + (jsonRes.message || 'Message sent successfully!');
          contactForm.reset();
        } else {
          formStatus.classList.add('error');
          formStatus.textContent = '✗ ' + (jsonRes.message || 'Something went wrong.');
        }
      })
      .catch(error => {
        formStatus.classList.add('error');
        formStatus.textContent = '✗ Failed to send message. Please try again.';
      })
      .then(() => {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = origText;
        setTimeout(() => {
          formStatus.textContent = '';
        }, 5000);
      });
    });
  }

  // Init indicator position
  setTimeout(updateNavIndicator, 500);
});
