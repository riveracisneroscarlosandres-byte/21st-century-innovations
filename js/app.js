
function initAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    if (accordionItems.length > 0) {
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            const content = item.querySelector('.accordion-content');
            
            header.addEventListener('click', function() {

                accordionItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        otherItem.querySelector('.accordion-content').style.maxHeight = '0';
                    }
                });
                
  
                const isActive = item.classList.toggle('active');
                
                if (isActive) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = '0';
                }
            });
        });
    }
}

function animateHeroSection() {
    const hero = document.querySelector('.hero');
    const titleWords = document.querySelectorAll('.title-word');
    const subtitle = document.querySelector('.hero .subtitle');
    const ctaButton = document.querySelector('.hero .cta-button');
    const scrollIndicator = document.querySelector('.hero-scroll');


    gsap.set([...titleWords, subtitle, ctaButton, scrollIndicator], {
        opacity: 0,
        y: 20
    });


    gsap.to(subtitle, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.3, 
        ease: "power2.out"
    });


    gsap.to(scrollIndicator, {
        opacity: 1,
        duration: 0.5,
        delay: 0.8
    });
}


function setupHeroObserver() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateHeroSection();
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    });

    observer.observe(heroSection);
}


document.addEventListener('DOMContentLoaded', function() {

    if (typeof gsap !== 'undefined') {

        animateHeroSection();
        

        setupHeroObserver();
    }


    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => loader.remove(), 500);
        }, 1000);
    }
    

    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    if (window.scrollY > 50) navbar.classList.add('scrolled');


    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 500,
            once: false,
            mirror: true,
            offset: 200,
            disable: window.innerWidth < 768
        });
    }

     initAccordion();


    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        ScrollTrigger.config({
            autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
        });


        document.querySelectorAll("[data-aos]").forEach(element => {
            const animation = element.dataset.aos;
            const delay = element.dataset.aosDelay || 0;
            
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reset",
                    markers: false
                }
            });
            

        });
        
       


        function setupHeroAnimations() {
            const hero = document.querySelector('.hero');
            const heroContent = document.querySelector('.hero-content');
            const titleWords = document.querySelectorAll('.title-word');
            const subtitle = document.querySelector('.hero .subtitle');
            const ctaButton = document.querySelector('.hero .cta-button');


            gsap.set([...titleWords, subtitle, ctaButton], {
                opacity: 0,
                y: 20
            });

            const heroTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: hero,
                    start: "top bottom",
                    end: "bottom top",
                    toggleActions: "play none none reset",
                    onEnter: () => animateHeroElements(),
                    onEnterBack: () => animateHeroElements()
                }
            });


            function animateHeroElements() {
                gsap.killTweensOf([...titleWords, subtitle, ctaButton]);
                
                titleWords.forEach((word, index) => {
                    gsap.to(word, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: index * 0.15,
                        ease: "back.out(1.2)"
                    });
                });

                gsap.to(subtitle, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: 0.6,
                    ease: "power2.out"
                });

                gsap.to(ctaButton, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: 0.9,
                    ease: "elastic.out(1, 0.5)"
                });
            }

            // Animación inicial
            animateHeroElements();
        }

        setupHeroAnimations();

        // 6. Barras de progreso (mantenido igual)
        document.querySelectorAll('.progress-fill').forEach(progressBar => {
            const targetProgress = progressBar.dataset.progress || 100;
            const card = progressBar.closest('.engineering-card');
            
            gsap.to(progressBar, {
                width: `${targetProgress}%`,
                scrollTrigger: {
                    trigger: card,
                    start: "top 60%",
                    end: "bottom 10%",
                    scrub: 3,
                    toggleActions: "play none none reset",
                    onUpdate: self => {
                        if (self.direction < 0) {
                            progressBar.style.width = `${targetProgress * self.progress}%`;
                        }
                    }
                }
            });
        });
    }

    // 7. Menú móvil (mantenido igual)
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            document.querySelector('.nav-links').classList.toggle('active');
        });
    }

    // 8. Recargar animaciones al redimensionar (mantenido igual)
    window.addEventListener('resize', function() {
        if (typeof AOS !== 'undefined') AOS.refresh();
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    });
});

// 9. Scroll suave (mantenido igual)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;
        
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        
        if (typeof gsap !== 'undefined') {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: {
                    y: targetPosition,
                    autoKill: false
                },
                ease: "power2.inOut"
            });
        } else {
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
        
        const menuToggle = document.querySelector('.menu-toggle');
        if (menuToggle.classList.contains('active')) {
            menuToggle.classList.remove('active');
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});
