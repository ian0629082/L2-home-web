/* ==========================================================================
   Ian Wang Portfolio - Core JavaScript Logic
   Includes: Dark/Light theme manager, Sticky navbar scroll animations,
             Mobile menu toggle, and Interactive parallax background glow effect.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const glow1 = document.getElementById('glow-1');
    const glow2 = document.getElementById('glow-2');

    /* --------------------------------------------------------------------------
       1. 深淺色主題切換 (Theme Toggle)
       -------------------------------------------------------------------------- */
    // 從 localStorage 讀取主題偏好，若無則預設為淺色模式
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        const isLight = document.body.classList.contains('light-theme');
        if (isLight) {
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'dark');
        }
        
        // 切換主題時添加過渡特效
        document.body.style.transition = 'background-color 0.4s ease, color 0.4s ease';
    });

    /* --------------------------------------------------------------------------
       2. 導覽列滾動效果與頁面滾動監聽 (Navbar Scroll & Active States)
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // 導覽列縮減/毛玻璃加深
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // 滾動時高亮對應的導覽列項目
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // 扣除 nav 高度加上緩衝
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    /* --------------------------------------------------------------------------
       3. 行動裝置選單切換 (Mobile Menu Toggle)
       -------------------------------------------------------------------------- */
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const isOpen = navMenu.classList.contains('open');
        mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileMenuToggle.setAttribute('aria-label', isOpen ? '關閉選單' : '開啟選單');
        document.body.classList.toggle('menu-open', isOpen);
        
        // 切換按鈕圖示
        const toggleIcon = mobileMenuToggle.querySelector('i');
        if (isOpen) {
            toggleIcon.className = 'fa-solid fa-xmark';
        } else {
            toggleIcon.className = 'fa-solid fa-bars';
        }
    });

    // 點擊任何導覽項目後自動關閉行動選單
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            mobileMenuToggle.setAttribute('aria-label', '開啟選單');
            document.body.classList.remove('menu-open');
        });
    });

    // 螢幕切回桌面尺寸時，確保行動版選單不會留下開啟狀態。
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024 && navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            mobileMenuToggle.setAttribute('aria-label', '開啟選單');
            document.body.classList.remove('menu-open');
        }
    });

    /* --------------------------------------------------------------------------
       4. 作品集分頁籤切換 (Portfolio Tabs)
       -------------------------------------------------------------------------- */
    const portfolioTabBtns = document.querySelectorAll('.portfolio-tab-btn');
    const classroomGrid = document.getElementById('tab-classroom');
    const classroomPaginations = document.querySelectorAll('.classroom-pagination');

    if (classroomGrid && classroomPaginations.length) {
        const cards = Array.from(classroomGrid.querySelectorAll('.project-card'));
        const featuredClassroomTitles = [
            '即時天氣視覺化儀表板',
            '電影爬蟲練習',
            'Flappy-Bird-Neuro'
        ];
        const lastClassroomTitle = '十大機器學習演算法動態學習平台';
        const classroomCardOrder = (card) => {
            const title = card.querySelector('.project-title')?.textContent.trim();
            const featuredIndex = featuredClassroomTitles.indexOf(title);

            if (featuredIndex !== -1) return featuredIndex;
            if (title === lastClassroomTitle) return 99;
            return 10;
        };

        cards.sort((a, b) => classroomCardOrder(a) - classroomCardOrder(b));
        cards.forEach(card => classroomGrid.appendChild(card));
        const pageSize = 9;
        const pageCount = Math.ceil(cards.length / pageSize);

        const showPage = (page, shouldScroll = false) => {
            cards.forEach((card, index) => {
                card.hidden = Math.floor(index / pageSize) + 1 !== page;
            });
            document.querySelectorAll('.classroom-pagination .portfolio-page-btn').forEach(button => {
                const isCurrent = Number(button.dataset.page) === page;
                button.classList.toggle('active', isCurrent);
                button.setAttribute('aria-current', isCurrent ? 'page' : 'false');
            });
            if (shouldScroll) {
                classroomGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };

        if (pageCount > 1) {
            for (let page = 1; page <= pageCount; page += 1) {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'portfolio-page-btn';
                button.dataset.page = page;
                button.textContent = page;
                button.setAttribute('aria-label', `第 ${page} 頁`);
                button.addEventListener('click', () => showPage(page, true));
                classroomPaginations.forEach(pagination => {
                    pagination.appendChild(button.cloneNode(true));
                });
            }
            document.querySelectorAll('.classroom-pagination .portfolio-page-btn').forEach(button => {
                button.addEventListener('click', () => showPage(Number(button.dataset.page), true));
            });
            showPage(1);
        }
    }

    portfolioTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            portfolioTabBtns.forEach(b => {
                const isSelected = b === btn;
                b.classList.toggle('active', isSelected);
                b.setAttribute('aria-pressed', String(isSelected));
            });

            const targetId = btn.getAttribute('data-tab');
            document.querySelectorAll('.portfolio-grid').forEach(grid => {
                grid.hidden = grid.id !== targetId;
            });
            if (classroomPaginations.length) {
                classroomPaginations.forEach(pagination => {
                    pagination.hidden = targetId !== 'tab-classroom';
                });
            }
        });
    });

    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();
        if (!name || !email || !message) return;

        const subject = encodeURIComponent(`網站聯絡：${name}`);
        const body = encodeURIComponent(`姓名：${name}\n電子郵件：${email}\n\n訊息：\n${message}`);
        window.location.href = `mailto:a0970187258@gmail.com?subject=${subject}&body=${body}`;
    });

    /* --------------------------------------------------------------------------
       5. 鼠標動態背景光暈跟隨 (Wow Factor: Interactive Background Glow)
       -------------------------------------------------------------------------- */
    /* --------------------------------------------------------------------------
       5. 捲動視差：以 requestAnimationFrame 維持平順，並尊重減少動態效果偏好
       -------------------------------------------------------------------------- */
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let parallaxFrame = null;

    const updateParallax = () => {
        parallaxFrame = null;
        if (reducedMotionQuery.matches) return;

        const viewportHeight = window.innerHeight;
        parallaxElements.forEach(element => {
            const speed = Number(element.dataset.parallax) || 0;
            const rect = element.getBoundingClientRect();
            const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
            const distance = (progress - 0.5) * speed * 320;
            element.style.transform = `translate3d(0, ${distance.toFixed(2)}px, 0)`;
        });
    };

    const requestParallaxUpdate = () => {
        if (!parallaxFrame) {
            parallaxFrame = window.requestAnimationFrame(updateParallax);
        }
    };

    if (parallaxElements.length) {
        requestParallaxUpdate();
        window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
        window.addEventListener('resize', requestParallaxUpdate, { passive: true });
        reducedMotionQuery.addEventListener('change', () => {
            if (reducedMotionQuery.matches) {
                parallaxElements.forEach(element => element.style.removeProperty('transform'));
            } else {
                requestParallaxUpdate();
            }
        });
    }

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // 取得視窗寬高比例，計算偏移值
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        
        const moveX1 = (mouseX - windowWidth / 2) * 0.04;
        const moveY1 = (mouseY - windowHeight / 2) * 0.04;
        const moveX2 = (mouseX - windowWidth / 2) * -0.03;
        const moveY2 = (mouseY - windowHeight / 2) * -0.03;

        // 微調背景發光球體的位置
        if (glow1) {
            glow1.style.transform = `translate(${moveX1}px, ${moveY1}px)`;
        }
        if (glow2) {
            glow2.style.transform = `translate(${moveX2}px, ${moveY2}px)`;
        }
    });
});
