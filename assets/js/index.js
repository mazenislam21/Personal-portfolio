document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('theme-toggle-button');
  const htmlElement = document.documentElement;

  function updateThemeButtonState(isDark) {
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      htmlElement.classList.add('dark');
      updateThemeButtonState(true);
    } else {
      htmlElement.classList.remove('dark');
      updateThemeButtonState(false);
    }
  }

  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isCurrentlyDark = htmlElement.classList.contains('dark');
      const newTheme = isCurrentlyDark ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function scrollSpy() {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('text-primary');
        link.classList.remove('text-slate-600', 'dark:text-slate-300');
      } else {
        link.classList.remove('text-primary');
        link.classList.add('text-slate-600', 'dark:text-slate-300');
      }
    });
  }

  window.addEventListener('scroll', scrollSpy);
  scrollSpy();

  const filterButtons = document.querySelectorAll('.portfolio-filter');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => {
        btn.classList.remove('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'hover:shadow-lg', 'hover:shadow-primary/50');
        btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-700', 'border', 'border-slate-300', 'dark:border-slate-700');
        btn.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'hover:shadow-lg', 'hover:shadow-primary/50');
      button.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-700', 'border', 'border-slate-300', 'dark:border-slate-700');
      button.setAttribute('aria-pressed', 'true');

      const selectedFilter = button.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        if (selectedFilter === 'all' || itemCategory === selectedFilter) {
          item.classList.remove('hidden');
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.transition = 'all 0.4s ease-in-out';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 30);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  const carousel = document.getElementById('testimonials-carousel');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const carouselIndicators = document.querySelectorAll('.carousel-indicator');

  let currentCarouselIndex = 0;
  const totalCarouselCards = cards.length;

  function getCardsCountPerView() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function updateCarouselView() {
    if (!carousel) return;

    const visibleCards = getCardsCountPerView();
    const maxScrollIndex = Math.max(0, totalCarouselCards - visibleCards);

    if (currentCarouselIndex > maxScrollIndex) {
      currentCarouselIndex = maxScrollIndex;
    }

    const translatePercentage = currentCarouselIndex * (100 / visibleCards);
    carousel.style.transform = `translateX(${translatePercentage}%)`;

    if (prevBtn && nextBtn) {
      if (currentCarouselIndex === 0) {
        prevBtn.classList.add('opacity-50', 'pointer-events-none');
      } else {
        prevBtn.classList.remove('opacity-50', 'pointer-events-none');
      }

      if (currentCarouselIndex >= maxScrollIndex) {
        nextBtn.classList.add('opacity-50', 'pointer-events-none');
      } else {
        nextBtn.classList.remove('opacity-50', 'pointer-events-none');
      }
    }

    carouselIndicators.forEach((indicator) => {
      const indicatorIdx = parseInt(indicator.getAttribute('data-index'));
      if (indicatorIdx === currentCarouselIndex) {
        indicator.classList.add('bg-accent');
        indicator.classList.remove('bg-slate-400', 'dark:bg-slate-600');
        indicator.setAttribute('aria-selected', 'true');
      } else {
        indicator.classList.remove('bg-accent');
        indicator.classList.add('bg-slate-400', 'dark:bg-slate-600');
        indicator.setAttribute('aria-selected', 'false');
      }
    });
  }

  if (carousel) {
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentCarouselIndex > 0) {
          currentCarouselIndex--;
          updateCarouselView();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const visible = getCardsCountPerView();
        const maxScrollIndex = Math.max(0, totalCarouselCards - visible);
        if (currentCarouselIndex < maxScrollIndex) {
          currentCarouselIndex++;
          updateCarouselView();
        }
      });
    }

    carouselIndicators.forEach(indicator => {
      indicator.addEventListener('click', () => {
        const index = parseInt(indicator.getAttribute('data-index'));
        const visible = getCardsCountPerView();
        const maxScrollIndex = Math.max(0, totalCarouselCards - visible);
        currentCarouselIndex = Math.min(index, maxScrollIndex);
        updateCarouselView();
      });
    });

    window.addEventListener('resize', updateCarouselView);
    updateCarouselView();
  }

  const settingsToggle = document.getElementById('settings-toggle');
  const closeSettings = document.getElementById('close-settings');
  const settingsSidebar = document.getElementById('settings-sidebar');
  const fontOptions = document.querySelectorAll('.font-option');
  const colorsGrid = document.getElementById('theme-colors-grid');
  const resetSettingsBtn = document.getElementById('reset-settings');

  function toggleSettingsPanel(open) {
    if (settingsSidebar && settingsToggle) {
      if (open) {
        settingsSidebar.classList.remove('translate-x-full');
        settingsSidebar.setAttribute('aria-hidden', 'false');
        settingsToggle.setAttribute('aria-expanded', 'true');
      } else {
        settingsSidebar.classList.add('translate-x-full');
        settingsSidebar.setAttribute('aria-hidden', 'true');
        settingsToggle.setAttribute('aria-expanded', 'false');
      }
    }
  }

  if (settingsToggle) {
    settingsToggle.addEventListener('click', () => {
      const isOpen = !settingsSidebar.classList.contains('translate-x-full');
      toggleSettingsPanel(!isOpen);
    });
  }

  if (closeSettings) {
    closeSettings.addEventListener('click', () => {
      toggleSettingsPanel(false);
    });
  }

  document.addEventListener('click', (event) => {
    if (settingsSidebar && !settingsSidebar.classList.contains('translate-x-full')) {
      if (!settingsSidebar.contains(event.target) && !settingsToggle.contains(event.target)) {
        toggleSettingsPanel(false);
      }
    }
  });

  function applyFontFamily(fontName) {
    document.body.classList.remove('font-tajawal', 'font-alexandria', 'font-cairo');
    document.body.classList.add(`font-${fontName}`);

    fontOptions.forEach(btn => {
      const btnFont = btn.getAttribute('data-font');
      if (btnFont === fontName) {
        btn.classList.add('active', 'border-primary', 'bg-slate-50', 'dark:bg-slate-800');
        btn.setAttribute('aria-checked', 'true');
      } else {
        btn.classList.remove('active', 'border-primary', 'bg-slate-50', 'dark:bg-slate-800');
        btn.setAttribute('aria-checked', 'false');
      }
    });

    localStorage.setItem('selectedFont', fontName);
  }

  fontOptions.forEach(btn => {
    btn.addEventListener('click', () => {
      const font = btn.getAttribute('data-font');
      applyFontFamily(font);
    });
  });

  const colorPalettes = [
    {
      name: "بنفسجي / لافندر (الافتراضي)",
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#ec4899"
    },
    {
      name: "وردي / برتقالي شروق الشمس",
      primary: "#ec4899",
      secondary: "#f97316",
      accent: "#fb923c"
    },
    {
      name: "أخضر زمردي طبيعي",
      primary: "#10b981",
      secondary: "#059669",
      accent: "#34d399"
    },
    {
      name: "أزرق سماوي ناصع",
      primary: "#3b82f6",
      secondary: "#06b6d4",
      accent: "#22d3ee"
    },
    {
      name: "أحمر وردي جذاب",
      primary: "#ef4444",
      secondary: "#f43f5e",
      accent: "#fb7185"
    },
    {
      name: "ذهبي / برتقالي دافئ",
      primary: "#f59e0b",
      secondary: "#ea580c",
      accent: "#fbbf24"
    }
  ];

  function applyThemeColors(palette) {
    htmlElement.style.setProperty('--color-primary', palette.primary);
    htmlElement.style.setProperty('--color-secondary', palette.secondary);
    htmlElement.style.setProperty('--color-accent', palette.accent);
    localStorage.setItem('selectedTheme', JSON.stringify(palette));
  }

  function renderColorOptions() {
    if (!colorsGrid) return;
    colorsGrid.innerHTML = '';

    const activePaletteStr = localStorage.getItem('selectedTheme');
    const activePalette = activePaletteStr ? JSON.parse(activePaletteStr) : colorPalettes[0];

    colorPalettes.forEach((palette, idx) => {
      const colorBtn = document.createElement('button');
      colorBtn.className = 'w-10 h-10 rounded-full cursor-pointer transition-all duration-300 relative border border-slate-200 dark:border-slate-700 hover:scale-110';
      colorBtn.style.backgroundColor = palette.primary;
      colorBtn.setAttribute('aria-label', palette.name);
      colorBtn.setAttribute('data-index', idx);
      colorBtn.type = 'button';

      if (palette.primary.toLowerCase() === activePalette.primary.toLowerCase()) {
        colorBtn.classList.add('ring-2', 'ring-primary', 'ring-offset-2', 'ring-offset-white', 'dark:ring-offset-slate-900');
      }

      colorBtn.addEventListener('click', () => {
        applyThemeColors(palette);
        document.querySelectorAll('#theme-colors-grid button').forEach(btn => {
          btn.className = 'w-10 h-10 rounded-full cursor-pointer transition-all duration-300 relative border border-slate-200 dark:border-slate-700 hover:scale-110';
        });
        colorBtn.classList.add('ring-2', 'ring-primary', 'ring-offset-2', 'ring-offset-white', 'dark:ring-offset-slate-900');
      });

      colorsGrid.appendChild(colorBtn);
    });
  }

  if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener('click', () => {
      localStorage.removeItem('selectedFont');
      localStorage.removeItem('selectedTheme');
      applyFontFamily('tajawal');
      applyThemeColors(colorPalettes[0]);
      renderColorOptions();
    });
  }

  const savedFont = localStorage.getItem('selectedFont') || 'tajawal';
  applyFontFamily(savedFont);

  const savedThemeColorsStr = localStorage.getItem('selectedTheme');
  if (savedThemeColorsStr) {
    applyThemeColors(JSON.parse(savedThemeColorsStr));
  } else {
    applyThemeColors(colorPalettes[0]);
  }

  renderColorOptions();

  const scrollToTopBtn = document.getElementById('scroll-to-top');

  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollToTopBtn.classList.remove('opacity-0', 'invisible');
        scrollToTopBtn.classList.add('opacity-100', 'visible');
      } else {
        scrollToTopBtn.classList.add('opacity-0', 'invisible');
        scrollToTopBtn.classList.remove('opacity-100', 'visible');
      }
    });

    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});