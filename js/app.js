// ARQVIS - Lógica de Negocio, Precarga y Animaciones Premium (Canvas + GSAP + Lenis)

document.addEventListener("DOMContentLoaded", () => {
    // Registro de Plugins GSAP
    gsap.registerPlugin(ScrollTrigger);

    const canvas = document.getElementById("product-canvas");
    const ctx = canvas.getContext("2d");
    const loader = document.getElementById("loader");
    const loaderBar = document.querySelector(".loader-bar");
    const loaderPercent = document.querySelector(".loader-percentage");

    // Configuración General
    const totalFrames = 192;
    const images = [];
    const frameIndex = { current: 0 };
    const imageScale = 0.85; // Escala recomendada del 85% para evitar recortes contra los bordes

    // Determinar la ruta de las imágenes demuxeadas
    const getFramePath = (index) => {
        const paddedIndex = String(index).padStart(4, '0');
        return `frames/frame_${paddedIndex}.webp`;
    };

    // --- FASE 1: PRECARGA ASÍNCRONA DE FRAMES ---
    // Fase 1: Cargar primeros 10 frames inmediatamente
    // Fase 2: Cargar el resto en lotes de 15-20
    const preloadFrames = async () => {
        let loadedCount = 0;

        const updateProgress = () => {
            loadedCount++;
            const percent = Math.round((loadedCount / totalFrames) * 100);
            loaderBar.style.width = `${percent}%`;
            loaderPercent.textContent = `${percent}% CARGADO`;
        };

        // Promesa para cargar una sola imagen
        const loadImage = (index) => {
            return new Promise((resolve) => {
                const img = new Image();
                img.src = getFramePath(index);
                img.onload = () => {
                    images[index] = img;
                    updateProgress();
                    resolve();
                };
                img.onerror = () => {
                    // Fallback silencioso en caso de error
                    images[index] = images[0] || new Image();
                    updateProgress();
                    resolve();
                };
            });
        };

        // Fase 1: Carga los primeros 10 de inmediato
        const firstBatch = [];
        for (let i = 0; i < 10; i++) {
            firstBatch.push(loadImage(i));
        }
        await Promise.all(firstBatch);

        // Dibujamos el primer frame en el canvas de inmediato para evitar pantalla en blanco
        renderFrame(0);

        // Fase 2: Cargar el resto en lotes secuenciales de 15 a 20 para no saturar las conexiones
        const batchSize = 20;
        for (let i = 10; i < totalFrames; i += batchSize) {
            const batch = [];
            for (let j = i; j < Math.min(i + batchSize, totalFrames); j++) {
                batch.push(loadImage(j));
            }
            await Promise.all(batch);
        }

        // Una vez cargado el 100%, ocultamos el loader de forma elegante
        gsap.to(loader, {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => {
                loader.style.visibility = "hidden";
                initScrollAnimations();
            }
        });
    };

    // --- RENDERIZADO EN CANVAS (OPTIMIZADO Y RETINA-READY) ---
    const resizeCanvas = () => {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);
        renderFrame(frameIndex.current);
    };

    const renderFrame = (index) => {
        const img = images[index];
        if (!img) return;

        // Limpiar el canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Calcular el escalado inteligente respetando la proporción (Object-Fit: Cover)
        const imgWidth = img.width;
        const imgHeight = img.height;
        const canvasWidth = window.innerWidth;
        const canvasHeight = window.innerHeight;

        const imgRatio = imgWidth / imgHeight;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, x, y;

        if (canvasRatio > imgRatio) {
            // El canvas es más ancho que la imagen
            drawWidth = canvasWidth * imageScale;
            drawHeight = (canvasWidth / imgRatio) * imageScale;
        } else {
            // El canvas es más alto que la imagen
            drawHeight = canvasHeight * imageScale;
            drawWidth = (canvasHeight * imgRatio) * imageScale;
        }

        x = (canvasWidth - drawWidth) / 2;
        y = (canvasHeight - drawHeight) / 2;

        ctx.drawImage(img, x, y, drawWidth, drawHeight);
    };

    // Ajustar tamaño del canvas cuando se redimensiona la ventana
    window.addEventListener("resize", resizeCanvas);

    // --- INSTANCIACIÓN DE LENIS (SCROLL SUAVE COMPATIBLE CON GSAP) ---
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // physics-based scroll
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // --- INICIALIZACIÓN DE ANIMACIONES Y SCROLL TRIGGER ---
    const initScrollAnimations = () => {
        // Revelado circular del hero al hacer scroll
        gsap.to(".canvas-wrap", {
            clipPath: "circle(150% at 50% 50%)",
            ease: "none",
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // Difuminado del hero content inicial
        gsap.to(".hero-content", {
            opacity: 0,
            y: -100,
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // Sincronización del scroll con el fotograma del Canvas
        // La animación del producto debe terminar alrededor del 55% del scroll (Regla 14)
        gsap.to(frameIndex, {
            current: totalFrames - 1,
            ease: "none",
            scrollTrigger: {
                trigger: "#scroll-container",
                start: "top top",
                end: "55% top", // Sincroniza la duración de los frames hasta el 55% de la página
                scrub: 1.8 // Velocidad entre 1.8 - 2.2 para evitar parpadeos y dar fluidez (Regla 14)
            },
            onUpdate: () => {
                // Separamos cálculo de renderizado en requestAnimationFrame para máximo rendimiento
                requestAnimationFrame(() => renderFrame(Math.round(frameIndex.current)));
            }
        });

        // Overlay oscuro dinámico según el rango de scroll para contraste (Regla 5)
        gsap.to("#dark-overlay", {
            opacity: 0.9,
            scrollTrigger: {
                trigger: "#scroll-container",
                start: "30% top",
                end: "50% top",
                scrub: true
            }
        });

        // Animación de los bloques de contenido laterales
        const sections = document.querySelectorAll(".scroll-section");
        sections.forEach((sec) => {
            const animationType = sec.getAttribute("data-animation") || "fade-up";
            const elements = sec.querySelectorAll(".reveal-element");

            let fromVars = {};
            let toVars = {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                rotation: 0,
                duration: 1.2,
                ease: "power3.out"
            };

            // Mapeo detallado de animaciones según el tipo del PDF
            switch (animationType) {
                case "fade-up":
                    fromVars = { opacity: 0, y: 50 };
                    break;
                case "slide-left":
                    fromVars = { opacity: 0, x: -80 };
                    break;
                case "slide-right":
                    fromVars = { opacity: 0, x: 80 };
                    break;
                case "scale-up":
                    fromVars = { opacity: 0, scale: 0.85 };
                    break;
                case "rotate-in":
                    fromVars = { opacity: 0, y: 40, rotation: 3 };
                    break;
                case "stagger-up":
                    // Si es stagger, animamos secuencialmente los elementos hijos
                    gsap.fromTo(elements, 
                        { opacity: 0, y: 60 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 1,
                            stagger: 0.25,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: sec,
                                start: "top 75%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );
                    return; // Saltamos el flujo estándar
                default:
                    fromVars = { opacity: 0, y: 30 };
            }

            // Animación estándar por sección
            gsap.fromTo(sec.querySelector(".section-content"), fromVars, {
                ...toVars,
                scrollTrigger: {
                    trigger: sec,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            });
        });

        // Contadores animados en la sección de estadísticas (Regla 8)
        const stats = document.querySelectorAll(".stat-number");
        stats.forEach((stat) => {
            const targetVal = parseFloat(stat.getAttribute("data-value"));
            const decimals = stat.getAttribute("data-decimals") ? parseInt(stat.getAttribute("data-decimals")) : 0;
            const obj = { value: 0 };
            const hasPlusSign = stat.textContent.includes("+");
            const hasPercent = stat.textContent.includes("%");

            gsap.to(obj, {
                value: targetVal,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: stat,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                onUpdate: () => {
                    let suffix = "";
                    if (hasPlusSign) suffix = "+";
                    if (hasPercent) suffix = "%";
                    stat.textContent = obj.value.toFixed(decimals) + suffix;
                }
            });
        });

        // Animación escalonada de los pasos del proceso
        const procesoSteps = document.querySelectorAll(".proceso-step");
        if (procesoSteps.length > 0) {
            gsap.fromTo(procesoSteps,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".proceso-steps",
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }
    };

    // --- ANIMACIÓN DE ENTRADA INICIAL DEL HERO ---
    const initHeroIntro = () => {
        gsap.timeline()
            .to(".hero-label", { opacity: 1, duration: 1.2, ease: "power2.out" })
            .to(".hero-title", { opacity: 1, duration: 1.5, y: 0, ease: "power3.out" }, "-=0.8")
            .to(".hero-subtitle", { opacity: 1, duration: 1.2, ease: "power2.out" }, "-=1");
    };

    // ============================================= 
    // SISTEMA DE DRAWERS INTERACTIVOS
    // =============================================
    const initDrawerSystem = () => {
        const overlay = document.getElementById("drawer-overlay");
        const drawers = document.querySelectorAll(".drawer");
        const menuLinks = document.querySelectorAll(".menu-link[data-drawer]");

        let activeDrawer = null;

        const openDrawer = (drawerId) => {
            const drawer = document.getElementById(drawerId);
            if (!drawer) return;

            activeDrawer = drawer;
            drawer.classList.add("active");
            overlay.classList.add("active");
            document.body.classList.add("drawer-open");

            // Animación GSAP para el contenido del drawer
            const contentElements = drawer.querySelectorAll(".drawer-service, .drawer-process-step, .drawer-stat, .form-group");
            if (contentElements.length > 0) {
                gsap.fromTo(contentElements,
                    { opacity: 0, x: 30 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.5,
                        stagger: 0.08,
                        ease: "power2.out",
                        delay: 0.3
                    }
                );
            }
        };

        const closeDrawer = () => {
            if (activeDrawer) {
                activeDrawer.classList.remove("active");
            }
            overlay.classList.remove("active");
            document.body.classList.remove("drawer-open");
            activeDrawer = null;
        };

        // Evento: clic en enlaces del menú con data-drawer
        menuLinks.forEach((link) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const drawerId = link.getAttribute("data-drawer");
                openDrawer(drawerId);
            });
        });

        // Evento: cerrar drawer al hacer clic en overlay
        overlay.addEventListener("click", closeDrawer);

        // Evento: cerrar drawer al hacer clic en botón X
        drawers.forEach((drawer) => {
            const closeBtn = drawer.querySelector(".drawer-close");
            if (closeBtn) {
                closeBtn.addEventListener("click", closeDrawer);
            }
        });

        // Evento: cerrar drawer con tecla Escape
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && activeDrawer) {
                closeDrawer();
            }
        });
    };

    // ============================================= 
    // MENÚ HAMBURGER MÓVIL
    // =============================================
    const initMobileMenu = () => {
        const hamburger = document.getElementById("menu-hamburger");
        const mobileMenu = document.getElementById("mobile-menu");
        const mobileLinks = document.querySelectorAll(".mobile-menu-link");

        if (!hamburger || !mobileMenu) return;

        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            mobileMenu.classList.toggle("active");
        });

        // Cerrar menú móvil al hacer clic en un enlace
        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                mobileMenu.classList.remove("active");
            });
        });
    };

    // ============================================= 
    // FORMULARIO DE CONTACTO (Prevención del envío)
    // =============================================
    const initContactForm = () => {
        const form = document.getElementById("contact-form");
        if (!form) return;

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector(".form-submit");
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = "¡MENSAJE ENVIADO!";
            submitBtn.style.background = "var(--primary)";
            submitBtn.style.color = "var(--bg-dark)";
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = "transparent";
                submitBtn.style.color = "var(--primary)";
                form.reset();
            }, 3000);
        });
    };

    // --- INICIALIZACIÓN GENERAL ---
    // Iniciar sistemas interactivos inmediatamente
    initDrawerSystem();
    initMobileMenu();
    initContactForm();

    // Iniciar la descarga de frames y el ciclo del programa
    preloadFrames().then(() => {
        resizeCanvas();
        initHeroIntro();
    });
});
