    <!-- ==========================================================================
         VANILLA JAVASCRIPT (Can be extracted to js/script.js)
         ========================================================================== -->
    <script>
        /**
         * EVENTORA - Commercial Event Discovery & Demo Ticket Booking Platform
         * Developed for Sysslan IT Solutions Front-End Development Internship
         */

        // 1. CURATED DATASET OF 12 UNIQUE INDIAN EVENTS WITH HIGH-RES UNSPLASH IMAGES
        const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80';

        const EVENTS_DATA = [
            {
                id: 'EVT-101',
                title: 'Arijit Singh Live — Soulful Symphony Tour',
                category: 'Concerts',
                date: '2026-12-20',
                time: '07:00 PM IST',
                venue: 'DY Patil Stadium',
                city: 'Mumbai',
                price: 2499,
                featured: true,
                availability: 'Demo Passes Open • Fan Pit & Gold Zones',
                image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1000&q=80',
                description: 'Experience an unforgettable stadium concert featuring India’s most celebrated playback vocalist accompanied by a 40-piece live symphony orchestra, spatial surround audio, and synchronized pyrotechnics.'
            },
            {
                id: 'EVT-102',
                title: 'India vs Australia — T20 Night Clash',
                category: 'Sports',
                date: '2026-12-24',
                time: '07:30 PM IST',
                venue: 'Shaheed Veer Narayan Singh International Stadium',
                city: 'Raipur',
                price: 1800,
                featured: true,
                availability: 'Demo Passes Open • East & West Pavilion',
                image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1000&q=80',
                description: 'Witness electrifying floodlit T20 cricket action in Raipur as two cricketing powerhouses collide under the stars with live stadium entertainment and fan zones.'
            },
            {
                id: 'EVT-103',
                title: 'Sunburn Arena — Futuristic Neon Festival',
                category: 'Festivals',
                date: '2026-12-29',
                time: '04:00 PM IST',
                venue: 'Mahalaxmi Lawns',
                city: 'Pune',
                price: 3200,
                featured: true,
                availability: 'Demo Passes Open • VIP Deck & Arena',
                image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
                description: 'Asia’s biggest electronic dance music festival brings futuristic 3D kinetic stages, international headliners, laser choreography, and gourmet food villages to Pune.'
            },
            {
                id: 'EVT-104',
                title: 'Dune: Odyssey — IMAX 70mm Midnight Premiere',
                category: 'Movies',
                date: '2026-12-18',
                time: '11:45 PM IST',
                venue: 'PVR ICON IMAX, Phoenix Palladium',
                city: 'Mumbai',
                price: 850,
                featured: true,
                availability: 'Demo Passes Open • Recliner & Prime Rows',
                image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80',
                description: 'Be among the first in India to witness the sci-fi epic in crystal-clear IMAX Laser projection with Dolby Atmos immersive sound and collector souvenir passes.'
            },
            {
                id: 'EVT-105',
                title: 'Zakir Khan — Tathastu Live Stand-Up Special',
                category: 'Comedy Shows',
                date: '2026-12-22',
                time: '08:00 PM IST',
                venue: 'Siri Fort Auditorium',
                city: 'Delhi',
                price: 1299,
                featured: true,
                availability: 'Demo Passes Open • Auditorium Stalls',
                image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1000&q=80',
                description: 'An evening of heartfelt storytelling, observational humor, and signature shayari as Zakir Khan takes the stage in New Delhi for his brand-new comedy tour.'
            },
            {
                id: 'EVT-106',
                title: 'Mughal-e-Azam: The Grand Broadway Musical',
                category: 'Theatre',
                date: '2026-12-27',
                time: '06:30 PM IST',
                venue: 'Jamshed Bhabha Theatre, NCPA',
                city: 'Mumbai',
                price: 2100,
                featured: false,
                availability: 'Demo Passes Open • Royal Balcony & Dress Circle',
                image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1000&q=80',
                description: 'India’s most opulent theatrical production returns with live classical singing, Kathak choreography, Manish Malhotra costumes, and breathtaking palace sets.'
            },
            {
                id: 'EVT-107',
                title: 'Bengaluru FC vs Mohun Bagan — ISL Derby',
                category: 'Sports',
                date: '2027-01-04',
                time: '07:30 PM IST',
                venue: 'Sree Kanteerava Stadium',
                city: 'Bengaluru',
                price: 750,
                featured: false,
                availability: 'Demo Passes Open • West Block & North Stand',
                image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80',
                description: 'Feel the roar of the West Block Blues as two iconic Indian football clubs battle for supremacy in a high-octane Indian Super League clash.'
            },
            {
                id: 'EVT-108',
                title: 'NH7 Weekender — Indie & Rock Carnival',
                category: 'Festivals',
                date: '2027-01-10',
                time: '03:00 PM IST',
                venue: 'Gachibowli Outdoor Arena',
                city: 'Hyderabad',
                price: 2600,
                featured: false,
                availability: 'Demo Passes Open • Weekend Season Pass',
                image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80',
                description: 'A multi-stage celebration of indie music, folk-fusion, art installations, and community vibes featuring over 25 acclaimed artists across two days.'
            },
            {
                id: 'EVT-109',
                title: 'Interstellar Symphony — Live Film & Orchestra',
                category: 'Movies',
                date: '2027-01-12',
                time: '07:00 PM IST',
                venue: 'Good Shepherd Auditorium',
                city: 'Bengaluru',
                price: 1650,
                featured: false,
                availability: 'Demo Passes Open • Orchestra Pit Seating',
                image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1000&q=80',
                description: 'Watch Christopher Nolan’s masterpiece on a giant 4K screen while a 55-piece live orchestra performs Hans Zimmer’s iconic organ score in real time.'
            },
            {
                id: 'EVT-110',
                title: 'Ritviz & Nucleya — Bass Drop Arena Tour',
                category: 'Concerts',
                date: '2027-01-16',
                time: '06:30 PM IST',
                venue: 'Indira Gandhi Indoor Arena',
                city: 'Raipur',
                price: 1199,
                featured: false,
                availability: 'Demo Passes Open • Early Bird & Fan Zone',
                image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=80',
                description: 'Two pioneers of Indian electronic bass music unite in Raipur for a high-energy audio-visual spectacle packed with desi bass drops and custom LED visuals.'
            },
            {
                id: 'EVT-111',
                title: 'Anubhav Singh Bassi — Kisi Ko Batana Mat',
                category: 'Comedy Shows',
                date: '2027-01-19',
                time: '07:30 PM IST',
                venue: 'Shilpakala Vedika',
                city: 'Hyderabad',
                price: 999,
                featured: false,
                availability: 'Demo Passes Open • Gold & Silver Tiers',
                image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=1000&q=80',
                description: 'Get ready for non-stop laughter as Anubhav Singh Bassi shares hilarious anecdotes from hostel life, career misadventures, and everyday chaos.'
            },
            {
                id: 'EVT-112',
                title: 'Hamlet: Shadows of Elsinore — Modern Noir Play',
                category: 'Theatre',
                date: '2027-01-24',
                time: '07:00 PM IST',
                venue: 'Kamani Auditorium',
                city: 'Delhi',
                price: 900,
                featured: false,
                availability: 'Demo Passes Open • Center Auditorium',
                image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1000&q=80',
                description: 'A bold, atmospheric contemporary adaptation of Shakespeare’s classic tragedy featuring dramatic chiaroscuro lighting, live cello music, and powerhouse performances.'
            }
        ];

        const CATEGORIES_META = [
            { name: 'Movies', icon: 'fa-film' },
            { name: 'Concerts', icon: 'fa-music' },
            { name: 'Sports', icon: 'fa-trophy' },
            { name: 'Theatre', icon: 'fa-masks-theater' },
            { name: 'Festivals', icon: 'fa-fire-flame-curved' },
            { name: 'Comedy Shows', icon: 'fa-face-laugh-squint' }
        ];

        const GALLERY_DATA = [
            { title: 'Electric Arena Tour', location: 'Mumbai', span: 'wide tall', img: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1100&q=80' },
            { title: 'Championship Night Lights', location: 'Raipur', span: '', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80' },
            { title: 'Symphony Orchestra Gala', location: 'Delhi', span: '', img: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80' },
            { title: 'Neon Sunset Festival', location: 'Pune', span: 'wide', img: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1100&q=80' },
            { title: 'IMAX Premiere Night', location: 'Bengaluru', span: '', img: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80' },
            { title: 'Stand-Up Arena Special', location: 'Hyderabad', span: '', img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80' }
        ];

        // 2. APPLICATION STATE
        let heroSlideIndex = 0;
        let heroInterval = null;
        let carouselIndex = 0;
        let currentModalEventId = null;

        // 3. HELPER UTILITIES
        function formatCurrency(amount) {
            return '₹' + Number(amount).toLocaleString('en-IN');
        }

        function formatDateReadable(dateStr) {
            const options = { day: 'numeric', month: 'short', year: 'numeric' };
            return new Date(dateStr).toLocaleDateString('en-IN', options);
        }

        function handleImgError(imgEl) {
            imgEl.onerror = null;
            imgEl.src = FALLBACK_IMAGE;
        }

        function showToast(message, iconClass = 'fa-circle-check') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `<i class="fa-solid ${iconClass}" style="color: var(--accent-purple);"></i><span>${message}</span>`;
            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(30px)';
                toast.style.transition = 'all 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }, 3400);
        }

        // 4. NAVIGATION, DAY/NIGHT THEME & SCROLL INTERACTIONS
        function initThemeToggle() {
            const themeBtn = document.getElementById('themeToggleBtn');
            const themeIcon = document.getElementById('themeIcon');
            const themeLabel = document.getElementById('themeLabel');
            const THEME_KEY = 'eventora_theme_mode';

            function applyTheme(mode) {
                if (mode === 'light') {
                    document.body.classList.add('light-mode');
                    themeIcon.className = 'fa-solid fa-moon';
                    if (themeLabel) themeLabel.textContent = 'Night';
                } else {
                    document.body.classList.remove('light-mode');
                    themeIcon.className = 'fa-solid fa-sun';
                    if (themeLabel) themeLabel.textContent = 'Day';
                }
            }

            // Default to Day (light) mode unless user explicitly saved dark mode
            const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
            applyTheme(savedTheme);

            themeBtn.addEventListener('click', () => {
                const isLight = document.body.classList.toggle('light-mode');
                const nextMode = isLight ? 'light' : 'dark';
                localStorage.setItem(THEME_KEY, nextMode);
                applyTheme(nextMode);
                showToast(`Switched to ${isLight ? 'Day (Light)' : 'Night (Dark)'} Mode`, isLight ? 'fa-sun' : 'fa-moon');
            });
        }

        function initBackgroundVideo() {
            const video = document.getElementById('heroVideo');
            if (!video) return;
            video.muted = true;
            video.defaultMuted = true;
            video.playsInline = true;

            const attemptPlay = () => {
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(() => {
                        document.addEventListener('pointerdown', () => video.play(), { once: true });
                    });
                }
            };

            if (video.readyState >= 2) {
                attemptPlay();
            } else {
                video.addEventListener('loadeddata', attemptPlay, { once: true });
            }
        }

        function initNavigation() {
            const navbar = document.getElementById('navbar');
            const hamburger = document.getElementById('hamburgerBtn');
            const navMenu = document.getElementById('navMenu');
            const backToTop = document.getElementById('backToTopBtn');
            const navLinks = document.querySelectorAll('.nav-link');

            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                    backToTop.classList.add('visible');
                } else {
                    navbar.classList.remove('scrolled');
                    backToTop.classList.remove('visible');
                }

                const sections = document.querySelectorAll('section[id]');
                let currentId = 'home';
                sections.forEach(sec => {
                    const top = sec.offsetTop - 130;
                    if (window.scrollY >= top) {
                        currentId = sec.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            });

            hamburger.addEventListener('click', () => {
                const isOpen = navMenu.classList.toggle('active');
                hamburger.classList.toggle('active');
                hamburger.setAttribute('aria-expanded', isOpen);
            });

            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                });
            });

            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // 5. HERO SPOTLIGHT IMAGE SLIDER
        function initHeroSlider() {
            const spotlightEvents = EVENTS_DATA.slice(0, 5);
            const slidesContainer = document.getElementById('heroSlidesContainer');
            const dotsContainer = document.getElementById('heroSliderDots');

            slidesContainer.innerHTML = spotlightEvents.map((ev, idx) => `
                <div class="hero-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
                    <img src="${ev.image}" alt="${ev.title}" onerror="handleImgError(this)">
                    <div class="hero-slide-overlay">
                        <span class="slide-tag">${ev.category}</span>
                        <h3 class="slide-title">${ev.title}</h3>
                        <div class="slide-meta">
                            <span><i class="fa-solid fa-location-dot" style="color: var(--accent-orange);"></i> ${ev.city}</span>
                            <span><i class="fa-regular fa-calendar" style="color: var(--accent-purple);"></i> ${formatDateReadable(ev.date)}</span>
                            <strong style="color: #fff; margin-left: auto;">${formatCurrency(ev.price)}</strong>
                        </div>
                    </div>
                </div>
            `).join('');

            dotsContainer.innerHTML = spotlightEvents.map((_, idx) => `
                <button class="slider-dot ${idx === 0 ? 'active' : ''}" aria-label="Go to slide ${idx + 1}" onclick="goToHeroSlide(${idx})"></button>
            `).join('');

            document.getElementById('heroPrevBtn').addEventListener('click', () => {
                goToHeroSlide((heroSlideIndex - 1 + spotlightEvents.length) % spotlightEvents.length);
            });

            document.getElementById('heroNextBtn').addEventListener('click', () => {
                goToHeroSlide((heroSlideIndex + 1) % spotlightEvents.length);
            });

            startHeroAutoplay(spotlightEvents.length);
        }

        function goToHeroSlide(index) {
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('.slider-dot');
            if (!slides.length) return;

            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));

            heroSlideIndex = index;
            slides[heroSlideIndex].classList.add('active');
            dots[heroSlideIndex].classList.add('active');
        }

        function startHeroAutoplay(totalSlides) {
            clearInterval(heroInterval);
            heroInterval = setInterval(() => {
                goToHeroSlide((heroSlideIndex + 1) % totalSlides);
            }, 4500);
        }

        // 6. EVENT CATEGORIES RENDER & INTERACTION
        function renderCategories() {
            const grid = document.getElementById('categoriesGrid');
            grid.innerHTML = CATEGORIES_META.map(cat => {
                const count = EVENTS_DATA.filter(e => e.category === cat.name).length;
                return `
                    <div class="category-card" data-cat="${cat.name}" role="button" tabindex="0" onclick="selectCategoryCard('${cat.name}')">
                        <div class="category-icon"><i class="fa-solid ${cat.icon}"></i></div>
                        <h3 class="category-title">${cat.name}</h3>
                        <p class="category-count">${count} Live Events</p>
                    </div>
                `;
            }).join('');
        }

        function selectCategoryCard(categoryName) {
            const filterSelect = document.getElementById('categoryFilter');
            filterSelect.value = categoryName;

            document.querySelectorAll('.category-card').forEach(card => {
                card.classList.toggle('active', card.dataset.cat === categoryName);
            });

            applyEventFilters();
            document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
            showToast(`Showing ${categoryName} events`, 'fa-filter');
        }

        function filterByCategoryFromFooter(categoryName) {
            setTimeout(() => selectCategoryCard(categoryName), 200);
        }

        // 7. FEATURED EVENTS CAROUSEL
        function initFeaturedCarousel() {
            const featuredEvents = EVENTS_DATA.filter(e => e.featured);
            const track = document.getElementById('featuredCarouselTrack');

            track.innerHTML = featuredEvents.map(ev => `
                <div class="carousel-slide-item">
                    ${createEventCardHTML(ev)}
                </div>
            `).join('');

            document.getElementById('carouselPrev').addEventListener('click', () => moveCarousel(-1, featuredEvents.length));
            document.getElementById('carouselNext').addEventListener('click', () => moveCarousel(1, featuredEvents.length));
            window.addEventListener('resize', () => updateCarouselPosition(featuredEvents.length));
        }

        function getVisibleCarouselCards() {
            if (window.innerWidth <= 600) return 1;
            if (window.innerWidth <= 1140) return 2;
            return 3;
        }

        function moveCarousel(direction, totalItems) {
            const visible = getVisibleCarouselCards();
            const maxIndex = Math.max(0, totalItems - visible);
            carouselIndex = Math.min(Math.max(carouselIndex + direction, 0), maxIndex);
            updateCarouselPosition(totalItems);
        }

        function updateCarouselPosition(totalItems) {
            const track = document.getElementById('featuredCarouselTrack');
            const visible = getVisibleCarouselCards();
            const maxIndex = Math.max(0, totalItems - visible);
            if (carouselIndex > maxIndex) carouselIndex = maxIndex;

            const slideItem = track.querySelector('.carousel-slide-item');
            if (!slideItem) return;
            const gap = 24;
            const step = slideItem.offsetWidth + gap;
            track.style.transform = `translateX(-${carouselIndex * step}px)`;
        }

        // 8. EVENT CARDS RENDER, SEARCH, FILTER & SORT
        function createEventCardHTML(ev) {
            return `
                <article class="event-card">
                    <div class="event-img-box">
                        <img src="${ev.image}" alt="${ev.title}" loading="lazy" onerror="handleImgError(this)">
                        <div class="event-img-overlay"></div>
                        <span class="event-badge">${ev.category}</span>
                        <span class="event-price-tag">${formatCurrency(ev.price)}</span>
                    </div>
                    <div class="event-body">
                        <h3 class="event-title">${ev.title}</h3>
                        <ul class="event-meta-list">
                            <li><i class="fa-regular fa-calendar"></i> <span>${formatDateReadable(ev.date)} • ${ev.time}</span></li>
                            <li><i class="fa-solid fa-location-dot"></i> <span>${ev.venue}, <strong>${ev.city}</strong></span></li>
                        </ul>
                        <div class="event-actions">
                            <button class="btn btn-glass btn-sm" onclick="openEventModal('${ev.id}')">
                                <i class="fa-regular fa-eye"></i> View Details
                            </button>
                            <button class="btn btn-primary btn-sm" onclick="selectEventForBooking('${ev.id}')">
                                <i class="fa-solid fa-ticket"></i> Book Ticket
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }

        function renderEventsGrid(eventsList) {
            const grid = document.getElementById('eventsGrid');
            if (!eventsList.length) {
                grid.innerHTML = `
                    <div class="no-results">
                        <i class="fa-solid fa-magnifying-glass-minus" style="font-size: 2.5rem; color: var(--accent-purple); margin-bottom: 1rem;"></i>
                        <h3 style="font-family: var(--font-heading); margin-bottom: 0.5rem;">No Matching Events Found</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 1.25rem;">Try searching for another city like Mumbai, Delhi, Bengaluru, Hyderabad, Pune, or Raipur.</p>
                        <button class="btn btn-primary btn-sm" onclick="resetAllFilters()">Reset Search & Filters</button>
                    </div>
                `;
                return;
            }
            grid.innerHTML = eventsList.map(ev => createEventCardHTML(ev)).join('');
        }

        function applyEventFilters() {
            const query = document.getElementById('searchInput').value.trim().toLowerCase();
            const category = document.getElementById('categoryFilter').value;
            const sortBy = document.getElementById('sortFilter').value;

            document.querySelectorAll('.category-card').forEach(card => {
                card.classList.toggle('active', card.dataset.cat === category);
            });

            let filtered = EVENTS_DATA.filter(ev => {
                const matchesCategory = category === 'All' || ev.category === category;
                const matchesQuery =
                    ev.title.toLowerCase().includes(query) ||
                    ev.city.toLowerCase().includes(query) ||
                    ev.venue.toLowerCase().includes(query) ||
                    ev.category.toLowerCase().includes(query);
                return matchesCategory && matchesQuery;
            });

            if (sortBy === 'price-asc') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortBy === 'price-desc') {
                filtered.sort((a, b) => b.price - a.price);
            } else if (sortBy === 'date-asc') {
                filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
            }

            renderEventsGrid(filtered);
        }

        function resetAllFilters() {
            document.getElementById('searchInput').value = '';
            document.getElementById('categoryFilter').value = 'All';
            document.getElementById('sortFilter').value = 'default';
            document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
            renderEventsGrid(EVENTS_DATA);
            showToast('Showing all 12 upcoming events', 'fa-sparkles');
        }

        // 9. EVENT DETAILS MODAL
        function openEventModal(eventId) {
            const ev = EVENTS_DATA.find(item => item.id === eventId);
            if (!ev) return;

            currentModalEventId = ev.id;
            const modalImg = document.getElementById('modalEventImg');
            modalImg.src = ev.image;
            modalImg.onerror = () => handleImgError(modalImg);

            document.getElementById('modalEventCategory').textContent = ev.category;
            document.getElementById('modalEventTitle').textContent = ev.title;
            document.getElementById('modalEventDesc').textContent = ev.description;
            document.getElementById('modalEventDateTime').textContent = `${formatDateReadable(ev.date)} • ${ev.time}`;
            document.getElementById('modalEventVenue').textContent = `${ev.venue}, ${ev.city}`;
            document.getElementById('modalEventPrice').textContent = `${formatCurrency(ev.price)} / pass`;
            document.getElementById('modalEventAvailability').textContent = ev.availability;

            document.getElementById('eventModal').classList.add('open');
        }

        function closeAllModals() {
            document.querySelectorAll('.modal-backdrop').forEach(modal => modal.classList.remove('open'));
        }

        // 10. EVENT GALLERY & LIGHTBOX
        function renderGallery() {
            const grid = document.getElementById('galleryGrid');
            grid.innerHTML = GALLERY_DATA.map((item, idx) => `
                <div class="gallery-item ${item.span}" onclick="openLightbox(${idx})">
                    <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="handleImgError(this)">
                    <div class="gallery-caption">
                        <div>
                            <h4 style="font-family: var(--font-heading); font-size: 1rem; color: #fff;">${item.title}</h4>
                            <small style="color: #cbd5e1;"><i class="fa-solid fa-location-dot" style="color: var(--accent-orange);"></i> ${item.location}</small>
                        </div>
                        <span class="slider-arrow-btn"><i class="fa-solid fa-expand"></i></span>
                    </div>
                </div>
            `).join('');
        }

        function openLightbox(index) {
            const item = GALLERY_DATA[index];
            if (!item) return;
            document.getElementById('lightboxImg').src = item.img;
            document.getElementById('lightboxTitle').textContent = item.title;
            document.getElementById('lightboxLocation').textContent = item.location;
            document.getElementById('lightboxModal').classList.add('open');
        }

        // 11. TICKET BOOKING SYSTEM & DYNAMIC CALCULATION
        function initBookingSystem() {
            const select = document.getElementById('bookingEventSelect');
            const qtyInput = document.getElementById('ticketQty');
            const form = document.getElementById('bookingForm');

            select.innerHTML = EVENTS_DATA.map(ev => `
                <option value="${ev.id}">${ev.title} — ${ev.city} (${formatCurrency(ev.price)})</option>
            `).join('');

            select.addEventListener('change', updateBookingCalculator);
            qtyInput.addEventListener('input', updateBookingCalculator);
            form.addEventListener('submit', handleBookingSubmit);

            updateBookingCalculator();
        }

        function selectEventForBooking(eventId) {
            closeAllModals();
            const select = document.getElementById('bookingEventSelect');
            select.value = eventId;
            updateBookingCalculator();
            document.getElementById('booking-section').scrollIntoView({ behavior: 'smooth' });
            showToast('Event loaded into booking form', 'fa-ticket');
        }

        function updateBookingCalculator() {
            const selectedId = document.getElementById('bookingEventSelect').value;
            const ev = EVENTS_DATA.find(item => item.id === selectedId) || EVENTS_DATA[0];
            let qty = parseInt(document.getElementById('ticketQty').value, 10);
            if (isNaN(qty) || qty < 1) qty = 1;
            if (qty > 10) qty = 10;

            const total = ev.price * qty;

            document.getElementById('summaryEventTitle').textContent = ev.title;
            document.getElementById('summaryUnitPrice').textContent = formatCurrency(ev.price);
            document.getElementById('summaryQty').textContent = `${qty} Pass(es)`;
            document.getElementById('summaryTotalAmount').textContent = formatCurrency(total);

            const previewImg = document.getElementById('previewEventImg');
            previewImg.src = ev.image;
            previewImg.onerror = () => handleImgError(previewImg);
            document.getElementById('previewEventName').textContent = ev.title;
            document.getElementById('previewEventMeta').innerHTML = `<i class="fa-solid fa-location-dot" style="color: var(--accent-orange);"></i> ${ev.venue}, ${ev.city} • ${formatDateReadable(ev.date)}`;
        }

        function handleBookingSubmit(e) {
            e.preventDefault();

            const name = document.getElementById('custName').value.trim();
            const email = document.getElementById('custEmail').value.trim();
            const phone = document.getElementById('custPhone').value.trim();
            const qty = parseInt(document.getElementById('ticketQty').value, 10);
            const eventId = document.getElementById('bookingEventSelect').value;

            document.getElementById('errName').textContent = '';
            document.getElementById('errEmail').textContent = '';
            document.getElementById('errPhone').textContent = '';
            document.getElementById('errQty').textContent = '';

            let isValid = true;
            if (name.length < 3) {
                document.getElementById('errName').textContent = 'Please enter your full name (at least 3 characters).';
                isValid = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('errEmail').textContent = 'Please enter a valid email address.';
                isValid = false;
            }
            if (!/^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ''))) {
                document.getElementById('errPhone').textContent = 'Enter a valid 10-digit Indian mobile number.';
                isValid = false;
            }
            if (isNaN(qty) || qty < 1 || qty > 10) {
                document.getElementById('errQty').textContent = 'Choose between 1 and 10 tickets.';
                isValid = false;
            }

            if (!isValid) {
                showToast('Please fix the highlighted form errors', 'fa-triangle-exclamation');
                return;
            }

            const ev = EVENTS_DATA.find(item => item.id === eventId);
            const totalAmount = ev.price * qty;
            const refNumber = 'EVT-' + Math.floor(100000 + Math.random() * 900000);

            const bookingRecord = {
                reference: refNumber,
                customerName: name,
                customerEmail: email,
                customerPhone: phone,
                eventId: ev.id,
                eventName: ev.title,
                eventDate: ev.date,
                venue: `${ev.venue}, ${ev.city}`,
                quantity: qty,
                totalAmount: totalAmount,
                status: 'Demo Confirmation',
                bookedAt: new Date().toISOString()
            };

            saveBookingToStorage(bookingRecord);
            renderMyBookings();
            renderBookingConfirmation(bookingRecord);
            showToast(`Demo Booking Confirmed (${refNumber})!`, 'fa-ticket');
        }

        function renderBookingConfirmation(record) {
            const screen = document.getElementById('bookingConfirmationScreen');
            const receipt = document.getElementById('confirmationReceipt');

            receipt.innerHTML = `
                <div class="receipt-row"><span>Booking Reference</span><strong>${record.reference}</strong></div>
                <div class="receipt-row"><span>Customer Name</span><strong>${record.customerName}</strong></div>
                <div class="receipt-row"><span>Selected Event</span><strong>${record.eventName}</strong></div>
                <div class="receipt-row"><span>Event Date</span><strong>${formatDateReadable(record.eventDate)}</strong></div>
                <div class="receipt-row"><span>Tickets</span><strong>${record.quantity} Pass(es)</strong></div>
                <div class="receipt-row"><span>Total Amount</span><strong style="color: var(--accent-orange);">${formatCurrency(record.totalAmount)}</strong></div>
                <div class="receipt-row"><span>Status</span><strong style="color: #10b981;">${record.status}</strong></div>
            `;

            screen.classList.add('show');
            screen.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // 12. MY BOOKINGS (LOCALSTORAGE)
        const STORAGE_KEY = 'eventora_demo_bookings';

        function getStoredBookings() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
            } catch {
                return [];
            }
        }

        function saveBookingToStorage(record) {
            const existing = getStoredBookings();
            existing.unshift(record);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
        }

        function renderMyBookings() {
            const bookings = getStoredBookings();
            const grid = document.getElementById('myBookingsGrid');
            document.getElementById('navBookingCount').textContent = bookings.length;

            if (!bookings.length) {
                grid.innerHTML = `
                    <div class="no-results" style="grid-column: 1 / -1;">
                        <i class="fa-solid fa-ticket" style="font-size: 2.2rem; color: var(--accent-purple); margin-bottom: 0.85rem;"></i>
                        <h3 style="font-family: var(--font-heading); margin-bottom: 0.4rem;">No Demo Bookings Yet</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 1.2rem;">Reserve a demo pass above and it will appear right here in your browser storage.</p>
                        <a href="#booking-section" class="btn btn-primary btn-sm">Book Your First Event</a>
                    </div>
                `;
                return;
            }

            grid.innerHTML = bookings.map(b => `
                <div class="booking-ticket-card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem;">
                        <span style="font-family: monospace; font-weight: 700; color: #c4b5fd;">${b.reference}</span>
                        <span class="status-pill">${b.status}</span>
                    </div>
                    <h4 style="font-family: var(--font-heading); font-size: 1.12rem; margin-bottom: 0.65rem;">${b.eventName}</h4>
                    <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 0.35rem;">
                        <i class="fa-regular fa-user" style="width: 18px; color: var(--accent-purple);"></i> ${b.customerName}
                    </p>
                    <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 0.35rem;">
                        <i class="fa-regular fa-calendar" style="width: 18px; color: var(--accent-purple);"></i> ${formatDateReadable(b.eventDate)}
                    </p>
                    <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1rem;">
                        <i class="fa-solid fa-ticket" style="width: 18px; color: var(--accent-purple);"></i> ${b.quantity} Ticket(s) • <strong>${formatCurrency(b.totalAmount)}</strong>
                    </p>
                    <button class="btn btn-glass btn-sm" style="width: 100%;" onclick="openEventModal('${b.eventId}')">
                        View Event Details
                    </button>
                </div>
            `).join('');
        }

        // 13. CONTACT FORM & DEMO AUTH MODAL
        function initFormsAndModals() {
            // Contact Form Validation
            document.getElementById('contactForm').addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('contactName').value.trim();
                const email = document.getElementById('contactEmail').value.trim();
                const subject = document.getElementById('contactSubject').value.trim();
                const message = document.getElementById('contactMessage').value.trim();

                document.getElementById('errContactName').textContent = '';
                document.getElementById('errContactEmail').textContent = '';
                document.getElementById('errContactSubject').textContent = '';
                document.getElementById('errContactMessage').textContent = '';

                let valid = true;
                if (name.length < 2) {
                    document.getElementById('errContactName').textContent = 'Name is required.';
                    valid = false;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    document.getElementById('errContactEmail').textContent = 'Valid email is required.';
                    valid = false;
                }
                if (subject.length < 3) {
                    document.getElementById('errContactSubject').textContent = 'Subject is required.';
                    valid = false;
                }
                if (message.length < 10) {
                    document.getElementById('errContactMessage').textContent = 'Message must be at least 10 characters.';
                    valid = false;
                }

                if (!valid) return;

                document.getElementById('contactSuccessMsg').style.display = 'block';
                document.getElementById('contactForm').reset();
                showToast('Demo inquiry recorded!', 'fa-paper-plane');
            });

            // Demo Login Modal
            document.getElementById('openAuthBtn').addEventListener('click', () => {
                document.getElementById('authModal').classList.add('open');
            });

            document.getElementById('demoAuthForm').addEventListener('submit', (e) => {
                e.preventDefault();
                const userName = document.getElementById('authUserName').value.trim();
                const userEmail = document.getElementById('authUserEmail').value.trim();
                if (!userName || !userEmail) return;

                document.getElementById('authBtnLabel').textContent = userName.split(' ')[0];
                document.getElementById('custName').value = userName;
                document.getElementById('custEmail').value = userEmail;
                closeAllModals();
                showToast(`Signed in as ${userName} (Demo Session)`, 'fa-user-check');
            });

            // Modal Close Listeners
            document.getElementById('closeEventModal').addEventListener('click', closeAllModals);
            document.getElementById('modalSecondaryClose').addEventListener('click', closeAllModals);
            document.getElementById('closeAuthModal').addEventListener('click', closeAllModals);
            document.getElementById('closeLightboxModal').addEventListener('click', closeAllModals);

            document.getElementById('modalBookNowBtn').addEventListener('click', () => {
                if (currentModalEventId) {
                    selectEventForBooking(currentModalEventId);
                }
            });

            // Outside click close
            document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
                backdrop.addEventListener('click', (e) => {
                    if (e.target === backdrop) closeAllModals();
                });
            });

            // Escape key close
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeAllModals();
            });

            // Clear Bookings History
            document.getElementById('clearBookingsBtn').addEventListener('click', () => {
                localStorage.removeItem(STORAGE_KEY);
                renderMyBookings();
                showToast('Demo booking history cleared', 'fa-trash');
            });
        }

        // 14. SCROLL REVEAL ANIMATIONS
        function initScrollReveal() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });

            document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        }

        // 15. INITIALIZE APPLICATION ON DOM CONTENT LOADED
        document.addEventListener('DOMContentLoaded', () => {
            initThemeToggle();
            initBackgroundVideo();
            initNavigation();
            initHeroSlider();
            renderCategories();
            initFeaturedCarousel();
            renderEventsGrid(EVENTS_DATA);
            renderGallery();
            initBookingSystem();
            renderMyBookings();
            initFormsAndModals();
            initScrollReveal();

            // Search & Filter Event Listeners
            document.getElementById('searchInput').addEventListener('input', applyEventFilters);
            document.getElementById('categoryFilter').addEventListener('change', applyEventFilters);
            document.getElementById('sortFilter').addEventListener('change', applyEventFilters);
            document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
        });
    </script>
