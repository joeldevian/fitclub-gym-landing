document.addEventListener('DOMContentLoaded', () => {

  // Initialize Lucide Icons
  lucide.createIcons();

  // Custom Cursor
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    
    const interactables = document.querySelectorAll('a, button, input, textarea, select, .clickable, .faq-question, .service-card, .gallery-item, .toggle-label, .toggle-switch-wrapper, .schedule-tab');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
    });
  }

  // Scroll Progress Bar & Navbar Scroll State & Back to Top & Parallax
  const progressBar = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const fabUp = document.getElementById('fabUp');
  const heroBg = document.querySelector('.hero-bg');

  window.addEventListener('scroll', () => {
    // Progress Bar
    const scrollPx = document.documentElement.scrollTop;
    const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
    if(progressBar) progressBar.style.width = scrolled;

    // Navbar
    if (scrollPx > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to Top
    if (scrollPx > 400) {
      fabUp?.classList.add('visible');
    } else {
      fabUp?.classList.remove('visible');
    }

    // Parallax (Disable on mobile)
    if (window.innerWidth > 768 && heroBg) {
      heroBg.style.transform = `translateY(${scrollPx * 0.4}px)`;
    }
  });

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-drawer-links a');
  
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const icon = mobileDrawer.classList.contains('open') ? 'x' : 'menu';
      mobileMenuBtn.innerHTML = `<i data-lucide="${icon}"></i>`;
      lucide.createIcons();
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.innerHTML = `<i data-lucide="menu"></i>`;
        lucide.createIcons();
      });
    });
  }

  // Scroll Reveal (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    });
  }, revealOptions);
  
  revealElements.forEach(el => {
    // Apply stagger delays via CSS var if specified in HTML data attribute
    const delay = el.getAttribute('data-delay');
    if (delay) el.style.transitionDelay = `${delay}ms`;
    revealObserver.observe(el);
  });

  // Stats CountUp
  const statsElements = document.querySelectorAll('.stat-number');
  let hasCounted = false;
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasCounted) {
      hasCounted = true;
      statsElements.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        let current = start;
        
        const count = setInterval(() => {
          current += increment;
          if (current >= target) {
            stat.innerText = target;
            clearInterval(count);
          } else {
            stat.innerText = Math.ceil(current);
          }
        }, 16);
      });
    }
  }, { threshold: 0.5 });
  
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) statsObserver.observe(statsSection);

  // Pricing Toggle (Monthly / Yearly)
  const monthlyLabel = document.getElementById('labelMonthly');
  const yearlyLabel = document.getElementById('labelYearly');
  const billingToggle = document.getElementById('billingToggle');
  const wrapperToggle = document.querySelector('.billing-toggle');
  const prices = document.querySelectorAll('.plan-price-wrapper');

  if (billingToggle && monthlyLabel && yearlyLabel) {
    const togglePricing = () => {
      wrapperToggle.classList.toggle('is-yearly');
      billingToggle.classList.toggle('yearly');
      const isYearly = billingToggle.classList.contains('yearly');
      
      if (isYearly) {
        yearlyLabel.classList.add('active');
        monthlyLabel.classList.remove('active');
      } else {
        monthlyLabel.classList.add('active');
        yearlyLabel.classList.remove('active');
      }

      prices.forEach(wrapper => {
        const monthlyAmount = wrapper.querySelector('.monthly');
        const yearlyAmount = wrapper.querySelector('.yearly');
        
        monthlyAmount.style.opacity = '0';
        yearlyAmount.style.opacity = '0';
        
        setTimeout(() => {
          if (isYearly) {
            monthlyAmount.classList.add('hidden');
            yearlyAmount.classList.remove('hidden');
          } else {
            yearlyAmount.classList.add('hidden');
            monthlyAmount.classList.remove('hidden');
          }
          monthlyAmount.style.opacity = isYearly ? '0' : '1';
          yearlyAmount.style.opacity = isYearly ? '1' : '0';
        }, 150); // half transition
      });
    };

    billingToggle.addEventListener('click', togglePricing);
    monthlyLabel.addEventListener('click', () => { if(billingToggle.classList.contains('yearly')) togglePricing(); });
    yearlyLabel.addEventListener('click', () => { if(!billingToggle.classList.contains('yearly')) togglePricing(); });
  }

  // Schedule filtering
  const scheduleTabs = document.querySelectorAll('.schedule-tab');
  const scheduleDays = document.querySelectorAll('.schedule-day');

  scheduleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all
      scheduleTabs.forEach(t => t.classList.remove('active'));
      scheduleDays.forEach(d => {
        d.classList.remove('active');
        setTimeout(() => d.style.display = 'none', 400); // Wait for fade out
      });

      // Add active to clicked
      tab.classList.add('active');
      const targetDay = document.getElementById(tab.getAttribute('data-target'));
      if (targetDay) {
        targetDay.style.display = 'block';
        setTimeout(() => targetDay.classList.add('active'), 10);
      }
    });
  });

  // Transformation Slider
  const track = document.getElementById('sliderTrack');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const dotsContainer = document.getElementById('sliderDots');
  const cards = document.querySelectorAll('.transform-card');
  
  if (track && cards.length > 0) {
    let currentIndex = 0;
    let cardsPerView = window.innerWidth > 768 ? 3 : 1;
    let maxIndex = cards.length - cardsPerView;

    // Create dots
    cards.forEach((_, i) => {
      if (i <= maxIndex) {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    });

    const updateSlider = () => {
      const cardWidth = cards[0].offsetWidth + 24; // Width + gap
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
      
      document.querySelectorAll('.slider-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
      
      prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
      nextBtn.style.opacity = currentIndex === maxIndex ? '0.5' : '1';
    };

    const goToSlide = (index) => {
      currentIndex = Math.max(0, Math.min(index, maxIndex));
      updateSlider();
    };

    prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

    window.addEventListener('resize', () => {
      cardsPerView = window.innerWidth > 768 ? 3 : 1;
      maxIndex = Math.max(0, cards.length - cardsPerView);
      goToSlide(Math.min(currentIndex, maxIndex));
      
      // Re-render dots
      dotsContainer.innerHTML = '';
      for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (i === currentIndex) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    });

    // Swipe for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    track.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX, {passive: true});
    track.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) goToSlide(currentIndex + 1); // left swipe
      if (touchEndX - touchStartX > 50) goToSlide(currentIndex - 1); // right swipe
    }, {passive: true});
  }

  // Gallery Lightbox
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  
  if (lightbox) {
    let currentGalleryIndex = 0;
    
    const openLightbox = (index) => {
      currentGalleryIndex = index;
      const imgSrc = galleryItems[index].querySelector('img').src;
      lbImg.src = imgSrc;
      lightbox.classList.add('active');
    };
    
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      setTimeout(() => lbImg.src = '', 300);
    };
    
    const nextImage = () => {
      currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
      lbImg.src = galleryItems[currentGalleryIndex].querySelector('img').src;
    };
    
    const prevImage = () => {
      currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
      lbImg.src = galleryItems[currentGalleryIndex].querySelector('img').src;
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
    });

    lbClose.addEventListener('click', closeLightbox);
    lbNext.addEventListener('click', nextImage);
    lbPrev.addEventListener('click', prevImage);
    
    // Auto close on bg click
    lightbox.addEventListener('click', (e) => {
      if(e.target === lightbox) closeLightbox();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      if(!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    });
    
    // Swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    lightbox.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX, {passive: true});
    lightbox.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) nextImage(); // left swipe
      if (touchEndX - touchStartX > 50) prevImage(); // right swipe
    }, {passive: true});
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all
      faqItems.forEach(faq => faq.classList.remove('active'));
      
      // Open clicked if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Form Validation
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic validation
      let valid = true;
      const name = document.getElementById('name');
      const phone = document.getElementById('phone');
      const check = document.getElementById('consent');
      
      // Reset errors
      document.querySelectorAll('.form-error').forEach(el => el.style.display = 'none');
      
      if(name.value.trim().length < 2) {
        document.getElementById('errName').style.display = 'block';
        valid = false;
      }
      
      if(phone.value.trim().length < 6) {
        document.getElementById('errPhone').style.display = 'block';
        valid = false;
      }
      
      if(!check.checked) {
        document.getElementById('errConsent').style.display = 'block';
        valid = false;
      }
      
      if(valid) {
        // Simulate submit
        const btn = form.querySelector('.form-submit');
        const originalText = btn.innerText;
        btn.innerText = 'ENVIANDO...';
        btn.style.opacity = '0.8';
        
        setTimeout(() => {
          document.getElementById('formSuccess').style.display = 'block';
          form.reset();
          btn.innerText = originalText;
          btn.style.opacity = '1';
          
          setTimeout(() => {
            document.getElementById('formSuccess').style.display = 'none';
          }, 5000);
        }, 1500);
      }
    });
  }

  // Ripple Effect on Buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      if(!this.classList.contains('ripple-fx')) return;
      
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Tilting Cards (3D Effect)
  const tiltCards = document.querySelectorAll('.service-card, .plan-card, .trainer-card, .contact-info-card');
  if (window.matchMedia("(hover: hover)").matches) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        const y = e.clientY - rect.top;  // y position within the element.
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.transition = 'none';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s ease';
      });
    });
  }

});
