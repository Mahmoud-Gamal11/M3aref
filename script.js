document.addEventListener('DOMContentLoaded', () => {
    // Background Slider for Landing Section
    const landing = document.querySelector('.landing');
    const prevBtn = document.querySelector('.fa-angle-left');
    const nextBtn = document.querySelector('.fa-angle-right');
    const bullets = document.querySelectorAll('.bullets li');

    const backgrounds = [
        'url("images/background1.jpg")', // استبدل بالمسار الفعلي للصورة الأولى
        'url("images/background2.jpg")', // استبدل بالمسار الفعلي للصورة الثانية
        'url("images/background3.jpg")'  // استبدل بالمسار الفعلي للصورة الثالثة
    ];

    let currentIndex = 0;

    function updateBackground() {
        landing.style.backgroundImage = backgrounds[currentIndex];
        bullets.forEach((bullet, index) => {
            bullet.classList.toggle('active', index === currentIndex);
        });
    }

    function nextBackground() {
        currentIndex = (currentIndex + 1) % backgrounds.length;
        landing.style.opacity = 0;
        setTimeout(() => {
            updateBackground();
            landing.style.opacity = 1;
        }, 500);
    }

    function prevBackground() {
        currentIndex = (currentIndex - 1 + backgrounds.length) % backgrounds.length;
        landing.style.opacity = 0;
        setTimeout(() => {
            updateBackground();
            landing.style.opacity = 1;
        }, 500);
    }

    // Auto Slide every 5 seconds
    let autoSlide = setInterval(nextBackground, 5000);

    // Manual Controls
    nextBtn.addEventListener('click', () => {
        clearInterval(autoSlide);
        nextBackground();
        autoSlide = setInterval(nextBackground, 5000);
    });

    prevBtn.addEventListener('click', () => {
        clearInterval(autoSlide);
        prevBackground();
        autoSlide = setInterval(nextBackground, 5000);
    });

    bullets.forEach((bullet, index) => {
        bullet.addEventListener('click', () => {
            clearInterval(autoSlide);
            currentIndex = index;
            landing.style.opacity = 0;
            setTimeout(() => {
                updateBackground();
                landing.style.opacity = 1;
            }, 500);
            autoSlide = setInterval(nextBackground, 5000);
        });
    });

    // Toggle Menu for Mobile
    const toggleMenu = document.querySelector('.toggle-menu');
    const navUl = document.querySelector('header nav ul');

    toggleMenu.addEventListener('click', () => {
        navUl.classList.toggle('show');
    });

    // Add show class for CSS animation
    navUl.classList.add('mobile-menu');

    // Search Functionality
    const searchIcon = document.querySelector('.form i');
    searchIcon.addEventListener('click', () => {
        const searchBar = document.createElement('div');
        searchBar.classList.add('search-bar');
        searchBar.innerHTML = `
            <input type="text" placeholder="Search courses..." />
            <button>Search</button>
        `;
        document.body.appendChild(searchBar);
        searchBar.style.position = 'fixed';
        searchBar.style.top = '50%';
        searchBar.style.left = '50%';
        searchBar.style.transform = 'translate(-50%, -50%)';
        searchBar.style.background = '#fff';
        searchBar.style.padding = '20px';
        searchBar.style.borderRadius = '10px';
        searchBar.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';
        searchBar.style.zIndex = '1000';
        searchBar.querySelector('button').addEventListener('click', () => {
            searchBar.remove();
        });
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('header nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Scroll Animations for All Sections
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.card, .track-card, .paper, .text-box, .lang, .courses, .tracks-grid, .testimonials, .about-content, .footer-container');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementTop < windowHeight - 100) {
                element.classList.add('fade-in-up');
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Trigger on page load

    // Enhance Track Card Toggle with Animation
    window.toggleDetails = function(card) {
        const details = card.querySelector('.details');
        details.style.display = details.style.display === 'block' ? 'none' : 'block';
        details.classList.toggle('slide-in');
    };

    // Hover Effects for Buttons
    const buttons = document.querySelectorAll('.see-more');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.classList.add('button-hover');
        });
        button.addEventListener('mouseleave', () => {
            button.classList.remove('button-hover');
        });
    });

    // Parallax Effect for Landing Section
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        landing.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    });

    // Loading Animation
    const loadingOverlay = document.createElement('div');
    loadingOverlay.classList.add('loading-overlay');
    loadingOverlay.innerHTML = `<div class="loader"></div>`;
    document.body.appendChild(loadingOverlay);

    window.addEventListener('load', () => {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.remove();
        }, 500);
    });
});

// ************************************
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // إزالة رسائل الخطأ السابقة
    document.querySelectorAll('.error-message').forEach(msg => msg.textContent = "");

    let valid = true;

    if (username === "") {
        usernameInput.parentElement.querySelector('.error-message').textContent = "الرجاء إدخال اسم المستخدم";
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailInput.parentElement.querySelector('.error-message').textContent = "الرجاء إدخال البريد الإلكتروني";
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailInput.parentElement.querySelector('.error-message').textContent = "بريد إلكتروني غير صحيح";
        valid = false;
    }

    if (password === "") {
        passwordInput.parentElement.querySelector('.error-message').textContent = "الرجاء إدخال كلمة المرور";
        valid = false;
    }

    if (valid) {
        alert("تم تسجيل الدخول بنجاح!");
        // أو تحويل المستخدم لصفحة أخرى:
        // window.location.href = "index.html";
    }
});
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    document.querySelectorAll('.error-message').forEach(msg => msg.textContent = "");

    let valid = true;

    if (username === "") {
        usernameInput.parentElement.querySelector('.error-message').textContent = "الرجاء إدخال اسم المستخدم";
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailInput.parentElement.querySelector('.error-message').textContent = "الرجاء إدخال البريد الإلكتروني";
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailInput.parentElement.querySelector('.error-message').textContent = "بريد إلكتروني غير صحيح";
        valid = false;
    }

    if (password === "") {
        passwordInput.parentElement.querySelector('.error-message').textContent = "الرجاء إدخال كلمة المرور";
        valid = false;
    }

    if (valid) {
        window.location.href = "indexLog.html";
    }
});
