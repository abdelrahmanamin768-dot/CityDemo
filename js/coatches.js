        // Sample data - Replace with your backend data
        const coachesData = [
            { name: 'عبدالستار صبري', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'مدرب رئيسي' },
            { name: 'سيد معوض', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'مساعد مدرب' },
            { name: 'حسام حسن', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'مدرب لياقة' },
            { name: 'أسامة عرابي', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'مدرب' },
            { name: 'محمد صلاح', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'محلل فني' },
            { name: 'أحمد حسن', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'مدرب' },
            { name: 'طارق مصطفى', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'مدرب حراس' },
            { name: 'كريم فؤاد', job: 'كرة القدم', image: '../assets/coatches/1.png', badge: 'مدرب شباب' },
        ];

        // Determine cards per slide based on screen size
        function getCardsPerSlide() {
            const width = window.innerWidth;
            if (width < 768) return 1;
            if (width < 992) return 2;
            if (width < 1200) return 3;
            return 4;
        }

        // Create slides with cards
        function createSlides() {
            const cardsPerSlide = getCardsPerSlide();
            const totalSlides = Math.ceil(coachesData.length / cardsPerSlide);
            const carouselInner = document.getElementById('carouselInner');
            const indicators = document.getElementById('carouselIndicators');
            
            carouselInner.innerHTML = '';
            indicators.innerHTML = '';

            for (let i = 0; i < totalSlides; i++) {
                const slideStart = i * cardsPerSlide;
                const slideEnd = slideStart + cardsPerSlide;
                const slideCoaches = coachesData.slice(slideStart, slideEnd);

                // Create carousel item
                const carouselItem = document.createElement('div');
                carouselItem.className = `carousel-item ${i === 0 ? 'active' : ''}`;

                // Create row for cards
                const row = document.createElement('div');
                row.className = 'row g-4 justify-content-center';

                // Add cards to row
                slideCoaches.forEach(coach => {
                    const colSize = 12 / cardsPerSlide;
                    const col = document.createElement('div');
                    col.className = `col-${colSize} col-sm-6 col-md-${12 / Math.min(cardsPerSlide, 2)} col-lg-${12 / Math.min(cardsPerSlide, 3)} col-xl-${12 / cardsPerSlide}`;
                    
                    col.innerHTML = `
                        <div class="coach-card">
                            <div class="coach-img-wrapper">
                                <img src="${coach.image}" class="coach-img" alt="${coach.name}" onerror="this.style.display='none'">
                            </div>
                            <div class="coach-info">
                                <h3 class="coach-name">${coach.name}</h3>
                                <p class="coach-job">${coach.job}</p>
                            </div>
                        </div>
                    `;
                    
                    row.appendChild(col);
                });

                carouselItem.appendChild(row);
                carouselInner.appendChild(carouselItem);

                // Create indicator
                const indicator = document.createElement('button');
                indicator.type = 'button';
                indicator.setAttribute('data-bs-target', '#coachesCarousel');
                indicator.setAttribute('data-bs-slide-to', i);
                indicator.setAttribute('aria-label', `Slide ${i + 1}`);
                if (i === 0) {
                    indicator.classList.add('active');
                    indicator.setAttribute('aria-current', 'true');
                }
                indicators.appendChild(indicator);
            }
        }

        // Initialize carousel
        createSlides();

        // Reinitialize on window resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                createSlides();
            }, 250);
        });

        // Auto-advance carousel every 5 seconds
        const carousel = new bootstrap.Carousel(document.getElementById('coachesCarousel'), {
            interval: 5000,
            ride: 'carousel',
            wrap: true
        });