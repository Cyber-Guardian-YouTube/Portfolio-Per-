// script.js - ملف الجافا سكريبت للتفاعلات
// كل التعليقات بالعربي لتسهيل الفهم والتعديل

// انتظار تحميل الصفحة كاملة
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. تفعيل/إخفاء قائمة الموبايل
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // إغلاق القائمة عند الضغط على أي رابط
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // 2. تأثير Navbar عند التمرير
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 37, 64, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 37, 64, 0.95)';
        }
    });
    
    // 3. تفعيل شرائط المهارات (Progress Bars)
    function animateSkillBars() {
        const progressBars = document.querySelectorAll('.progress');
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (bar.getBoundingClientRect().top < window.innerHeight - 100) {
                bar.style.setProperty('--progress-width', width);
            }
        });
    }
    
    // تشغيل عند التمرير
    window.addEventListener('scroll', animateSkillBars);
    // تشغيل فوري للمهارات المرئية
    animateSkillBars();
    
    // 4. تأثير Parallax للـ Hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.image-placeholder');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // 5. إضافة تأثير Smooth Reveal عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // تطبيق التأثير على كل الأقسام
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
    
    // 6. تأثير الكتابة المتحركة للعنوان الرئيسي
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
    
    // تشغيل بعد ثانيتين
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }, 1000);
    
    // 7. إضافة Particle Effect للـ Hero (اختياري - تأثير جزيئات)
    function createParticles() {
        const hero = document.querySelector('.hero');
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 5 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
            hero.appendChild(particle);
        }
    }
    
    // إضافة CSS للجزيئات
    const style = document.createElement('style');
    style.textContent = `
        .particle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255,255,255,0.5);
            border-radius: 50%;
            top: 100vh;
            animation: floatUp linear infinite;
        }
        @keyframes floatUp {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 1; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    createParticles();
    
    console.log('✅ تم تحميل جميع التفاعلات بنجاح!');
    console.log('📝 للتعديل: ابحث عن التعليقات بالعربي في الكود');
});
