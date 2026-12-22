// =========================================
// ABOUT CAROUSEL
// =========================================

const aboutTrack = document.querySelector(
    '#about-carousel .carousel-track'
);

const aboutSlides = document.querySelectorAll(
    '#about-carousel section'
);

const aboutNext = document.getElementById('about-next');
const aboutPrev = document.getElementById('about-prev');

let aboutIndex = 0;

function updateAboutCarousel() {

    if (!aboutTrack || !aboutSlides.length) return;

    const width = aboutSlides[0].offsetWidth;

    aboutTrack.style.transform =
        `translateX(-${aboutIndex * width}px)`;
}

if (aboutNext && aboutPrev) {

    aboutNext.addEventListener('click', () => {

        aboutIndex =
            (aboutIndex + 1) % aboutSlides.length;

        updateAboutCarousel();
    });

    aboutPrev.addEventListener('click', () => {

        aboutIndex =
            (aboutIndex - 1 + aboutSlides.length)
            % aboutSlides.length;

        updateAboutCarousel();
    });
}

window.addEventListener(
    'resize',
    updateAboutCarousel
);

updateAboutCarousel();


// =========================================
// TAH'S WEBDEV PRODUCT CAROUSEL
// =========================================

const showcase = document.querySelector(
    '#webdev-showcase'
);

if (showcase) {

    const track = showcase.querySelector(
        '.showcase-track'
    );

    const slides = showcase.querySelectorAll(
        '.showcase-slide'
    );

    const nextBtn = showcase.querySelector(
        '.showcase-next'
    );

    const prevBtn = showcase.querySelector(
        '.showcase-prev'
    );

    const dotsContainer = showcase.querySelector(
        '.showcase-dots'
    );

    let currentIndex = 0;
    let autoSlide;

    const slideDuration = 4000;

    // Create navigation dots

    slides.forEach((slide, index) => {

        const dot = document.createElement('button');

        dot.classList.add('showcase-dot');

        dot.setAttribute(
            'aria-label',
            `Go to slide ${index + 1}`
        );

        dot.addEventListener('click', () => {

            currentIndex = index;

            updateShowcase();
            restartAutoSlide();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(
        '.showcase-dot'
    );

    // Update slide position

    function updateShowcase() {

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        dots.forEach((dot, index) => {

            dot.classList.toggle(
                'active',
                index === currentIndex
            );
        });
    }

    // Next slide

    function nextSlide() {

        currentIndex =
            (currentIndex + 1) % slides.length;

        updateShowcase();
    }

    // Previous slide

    function prevSlide() {

        currentIndex =
            (currentIndex - 1 + slides.length)
            % slides.length;

        updateShowcase();
    }

    // Start automatic sliding

    function startAutoSlide() {

        clearInterval(autoSlide);

        autoSlide = setInterval(
            nextSlide,
            slideDuration
        );
    }

    // Restart automatic sliding

    function restartAutoSlide() {

        clearInterval(autoSlide);

        startAutoSlide();
    }

    // Next button

    nextBtn.addEventListener('click', () => {

        nextSlide();
        restartAutoSlide();
    });

    // Previous button

    prevBtn.addEventListener('click', () => {

        prevSlide();
        restartAutoSlide();
    });

    // Pause on hover

    showcase.addEventListener('mouseenter', () => {

        clearInterval(autoSlide);
    });

    showcase.addEventListener('mouseleave', () => {

        startAutoSlide();
    });

    // Initialize

    updateShowcase();
    startAutoSlide();
}
