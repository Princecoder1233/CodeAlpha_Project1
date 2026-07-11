const themeBtn = document.getElementById('themeBtn'), startBtn = document.getElementById('startBtn'), enterBtn = document.getElementById('enterBtn'), html = document.documentElement;

        themeBtn.addEventListener('click', () => {
            if (html.getAttribute('data-theme') === 'dark') {
                html.removeAttribute('data-theme'); themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i> <span>Dark Mode</span>';
            } else {
                html.setAttribute('data-theme', 'dark'); themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i> <span>Light Mode</span>';
            }
        });

        const transitionToPage = (id) => {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(id).classList.add('active');
        };
        startBtn.addEventListener('click', () => transitionToPage('page2'));
        enterBtn.addEventListener('click', () => transitionToPage('page3'));

        const slides = document.querySelectorAll('.slide'), prevSlideBtn = document.getElementById('prevSlideBtn'), nextSlideBtn = document.getElementById('nextSlideBtn'), slideCounter = document.getElementById('slideCounter'), dotsContainer = document.getElementById('dotsContainer');
        let currentSlideIndex = 0;

        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `dot ${index === 0 ? 'active-dot' : ''}`;
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        const dots = document.querySelectorAll('.dot');

        const updateSlidesUI = () => {
            slides.forEach((slide, index) => {
                slide.className = 'slide';
                if (index === currentSlideIndex) slide.classList.add('active-slide');
                else if (index < currentSlideIndex) slide.classList.add('prev-slide');
            });
            dots.forEach((dot, index) => index === currentSlideIndex ? dot.classList.add('active-dot') : dot.classList.remove('active-dot'));
            slideCounter.textContent = `Slide ${currentSlideIndex + 1} of ${slides.length}`;
        };

        const goToSlide = (i) => { if (i >= 0 && i < slides.length) { currentSlideIndex = i; updateSlidesUI(); } };
        nextSlideBtn.addEventListener('click', () => goToSlide(currentSlideIndex < slides.length - 1 ? currentSlideIndex + 1 : 0));
        prevSlideBtn.addEventListener('click', () => goToSlide(currentSlideIndex > 0 ? currentSlideIndex - 1 : slides.length - 1));

        document.addEventListener('keydown', (e) => {
            if (document.getElementById('page3').classList.contains('active')) {
                if (e.key === 'ArrowRight') nextSlideBtn.click();
                if (e.key === 'ArrowLeft') prevSlideBtn.click();
            }
        });