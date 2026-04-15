document.addEventListener('DOMContentLoaded', () => {
    
    // مراقبة العناصر لعمل تأثيرات الظهور عند النزول (Scroll Animations)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // اختياري: إيقاف المراقبة بعد الظهور الأول ليظل العنصر ظاهراً
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // تطبيق المراقبة على كل العناصر التي تحتوي على كلاس hidden-element
    document.querySelectorAll('.hidden-element').forEach(el => {
        observer.observe(el);
    });

    // تأثير تغيير شكل شريط التمرير (النافبار) عند النزول
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // التمرير السلس للروابط
    document.querySelectorAll('.nav-links a, .cta-button').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId && targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if(targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
