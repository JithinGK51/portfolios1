document.addEventListener('DOMContentLoaded', () => {
    // Helper functions
    function id(name) { return document.getElementById(name); }

    // --- Custom Cursor ---
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');

    document.addEventListener('mousemove', (e) => {
        if (cursor && cursorDot) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        }
    });

    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card, .service-card, .tab-btn, .modal-close');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.borderColor = 'var(--accent-purple)';
            cursor.style.backgroundColor = 'rgba(139, 92, 246, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'var(--accent-cyan)';
            cursor.style.backgroundColor = 'transparent';
        });
    });

    // --- Loading Screen ---
    const loader = id('loader');
    const progressBar = document.querySelector('.progress-bar');
    const percentage = document.querySelector('.percentage');
    let width = 0;

    if (loader) {
        const loadingInterval = setInterval(() => {
            if (width >= 100) {
                clearInterval(loadingInterval);
                setTimeout(() => {
                    loader.style.opacity = '0';
                    setTimeout(() => {
                        loader.style.display = 'none';
                        document.body.style.overflow = 'auto';
                        reveal(); 
                        showSystemPopup("QUEST RECEIVED: Conquer the Digital Realm", "Daily quest has arrived. Complete your portfolio showcase.");
                    }, 1000);
                }, 500);
            } else {
                width += Math.floor(Math.random() * 10) + 1;
                if (width > 100) width = 100;
                if (progressBar) progressBar.style.width = width + '%';
                if (percentage) percentage.textContent = width + '%';
            }
        }, 150);
    }

    // --- Navbar Scroll Effect ---
    window.addEventListener('scroll', () => {
        const navbar = id('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        updateActiveLink();
    });

    // --- Typing Animation ---
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const professions = [
            "S-RANK DEVELOPER",
            "SHADOW MONARCH",
            "FULL STACK ARCHITECT",
            "SYSTEM EVOLVER",
            "UI/UX NECROMANCER"
        ];
        let profIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentProf = professions[profIndex];
            
            if (isDeleting) {
                typingText.textContent = currentProf.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                typingText.textContent = currentProf.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentProf.length) {
                isDeleting = true;
                typeSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                profIndex = (profIndex + 1) % professions.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }
        type();
    }

    // --- Scroll Reveal ---
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
                if (el.querySelector('.a-num')) {
                    startCounters(el);
                }
            }
        });
    }
    window.addEventListener('scroll', reveal);

    // --- Counter Animation ---
    function startCounters(container) {
        const counters = container.querySelectorAll('.a-num');
        counters.forEach(counter => {
            if (counter.classList.contains('counted')) return;
            
            const target = +counter.getAttribute('data-val');
            let count = 0;
            const increment = target / 50;
            
            const updateCount = () => {
                if (count < target) {
                    count += increment;
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateCount, 40);
                } else {
                    counter.innerText = target;
                    counter.classList.add('counted');
                }
            };
            updateCount();
        });
    }

    // --- 3D Tilt Effect ---
    const cards = document.querySelectorAll('.skill-card, .project-card, .service-card, .status-window, .quest-item');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });

    // --- System Popups ---
    function showSystemPopup(title, msg) {
        const popup = document.createElement('div');
        popup.className = 'system-popup';
        popup.innerHTML = `
            <div class="popup-header">
                <i class='bx bxs-bell'></i>
                <span>SYSTEM NOTIFICATION</span>
            </div>
            <div class="popup-body">
                <h3>${title}</h3>
                <p>${msg}</p>
            </div>
            <div class="popup-footer">
                <button class="popup-btn">OK</button>
            </div>
        `;
        document.body.appendChild(popup);
        
        Object.assign(popup.style, {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '320px',
            background: 'rgba(15, 23, 42, 0.95)',
            border: '1px solid var(--accent-cyan)',
            borderRadius: '8px',
            zIndex: '9999',
            boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)',
            backdropFilter: 'blur(10px)',
            animation: 'slideIn 0.5s ease-out'
        });

        const btn = popup.querySelector('.popup-btn');
        btn.addEventListener('click', () => {
            popup.style.animation = 'slideOut 0.5s ease-in forwards';
            setTimeout(() => popup.remove(), 500);
        });
    }

    // --- Mobile Menu ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active-mobile');
            menuToggle.innerHTML = navLinks.classList.contains('active-mobile') 
                ? "<i class='bx bx-x'></i>" 
                : "<i class='bx bx-menu-alt-right'></i>";
            
            if (navLinks.classList.contains('active-mobile')) {
                Object.assign(navLinks.style, {
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'fixed',
                    top: '0',
                    left: '0',
                    width: '100%',
                    height: '100vh',
                    background: 'var(--bg-darker)',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: '999',
                    gap: '40px'
                });
                navLinks.querySelectorAll('a').forEach(a => a.style.fontSize = '1.5rem');
            } else {
                navLinks.style = '';
            }
        });
    }

    // --- Form Submission ---
    const contactForm = id('quest-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = "<span>TRANSMITTING...</span>";
            btn.disabled = true;
            setTimeout(() => {
                showSystemPopup("QUEST COMPLETED: Message Sent", "Your message has been successfully delivered to the Shadow Monarch.");
                btn.innerHTML = "<span>SUCCESS!</span>";
                btn.style.background = "#27c93f";
                contactForm.reset();
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.style.background = "";
                }, 3000);
            }, 2000);
        });
    }

    // --- Active Link Highlighting ---
    function updateActiveLink() {
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-links a');
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    }

    // --- Quests Modal Logic ---
    const questsModal = id('quests-modal');
    const viewAllQuestsBtn = id('view-all-quests');
    const closeModalBtn = id('close-modal');
    const questsContainer = id('quests-container');
    const tabBtns = document.querySelectorAll('.tab-btn');

    const allQuests = [
        { title: "NEON NEXUS DASHBOARD", desc: "A futuristic real-time monitoring system with 3D data visualization.", rank: "S", tags: ["JS", "Three.js", "CSS3"] },
        { title: "CYBER-RETAIL PORTAL", desc: "High-performance e-commerce platform with AI-driven recommendations.", rank: "A", tags: ["HTML5", "PHP", "MySQL"] },
        { title: "SHADOW ENGINE v2.0", desc: "Custom physics engine for web-based RPG adventures.", rank: "S", tags: ["Vanilla JS", "Canvas", "OOP"] },
        { title: "SPECTER AUTH SYSTEM", desc: "Biometric-inspired secure authentication layer for enterprise apps.", rank: "A", tags: ["Node.js", "JWT", "MongoDB"] },
        { title: "VOID CHAT INTERFACE", desc: "Encrypted real-time messaging with terminal-style UI.", rank: "B", tags: ["Socket.io", "React", "Express"] },
        { title: "MONARCH ASSET MANAGER", desc: "Decentralized storage solution for high-fidelity game assets.", rank: "A", tags: ["Solidity", "IPFS", "Web3"] },
        { title: "DUSK WEATHER PROTOCOL", desc: "Global weather tracking with particle-based atmospheric effects.", rank: "B", tags: ["API", "GSAP", "Canvas"] },
        { title: "PHANTOM PORTFOLIO TEMPLATE", desc: "Ultra-fast, SEO-optimized portfolio engine for developers.", rank: "S", tags: ["Next.js", "Tailwind", "Framer"] }
    ];

    function renderQuests(filter = 'all') {
        if (!questsContainer) return;
        questsContainer.innerHTML = '';
        const filteredQuests = filter === 'all' 
            ? allQuests 
            : allQuests.filter(q => q.rank.toLowerCase() === filter.replace('-rank', ''));

        filteredQuests.forEach((quest, index) => {
            const questCard = document.createElement('div');
            questCard.className = 'quest-item';
            questCard.style.animation = `modalSlideUp 0.5s ease forwards ${index * 0.1}s`;
            questCard.style.opacity = '0';
            questCard.innerHTML = `
                <div class="quest-rank rank-${quest.rank.toLowerCase()}">${quest.rank}-RANK</div>
                <h3>${quest.title}</h3>
                <p>${quest.desc}</p>
                <div class="quest-tags">
                    ${quest.tags.map(tag => `<span>${tag}</span>`).join('')}
                </div>
            `;
            questsContainer.appendChild(questCard);
        });
    }

    if (viewAllQuestsBtn && questsModal) {
        viewAllQuestsBtn.addEventListener('click', () => {
            questsModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            renderQuests();
            console.log("%c[SYSTEM] ACCESSING QUEST LOG...", "color: #00F5FF; font-weight: bold;");
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            questsModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    if (questsModal) {
        questsModal.addEventListener('click', (e) => {
            if (e.target === questsModal) {
                questsModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderQuests(btn.getAttribute('data-filter'));
        });
    });

    // --- Scroll Progress Bar ---
    window.addEventListener('scroll', () => {
        let bar = document.querySelector('.scroll-progress');
        if (!bar) {
            bar = document.createElement('div');
            bar.className = 'scroll-progress';
            document.body.appendChild(bar);
            Object.assign(bar.style, {
                position: 'fixed',
                top: '0',
                left: '0',
                height: '3px',
                background: 'var(--grad-primary)',
                zIndex: '1001',
                width: '0%',
                boxShadow: 'var(--shadow-cyan)'
            });
        }
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        bar.style.width = scrolled + "%";
    });
});

// Inject styles for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
    .popup-btn { background: var(--accent-cyan); color: var(--bg-darker); border: none; padding: 5px 20px; border-radius: 4px; font-weight: 700; cursor: pointer; transition: 0.3s; }
    .popup-btn:hover { background: var(--text-white); box-shadow: var(--shadow-cyan); }
    .popup-header { display: flex; align-items: center; gap: 10px; padding: 10px 15px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 0.7rem; font-weight: 700; color: var(--accent-cyan); }
    .popup-body { padding: 15px; }
    .popup-body h3 { font-size: 1rem; margin-bottom: 5px; color: var(--text-white); }
    .popup-body p { font-size: 0.8rem; color: var(--text-dim); }
    .popup-footer { padding: 10px 15px; text-align: right; }
`;
document.head.appendChild(style);
