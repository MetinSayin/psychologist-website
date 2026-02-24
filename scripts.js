// Tüm fonksiyonları global kapsama taşıyalım ki HTML'deki onclick'ler erişebilsin
let slideIndex = 1;

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    // Slayt yoksa veya bulunamazsa hata vermemek için kontrol
    if (slides.length === 0) {
        console.warn("Slider için '.slide' elementleri bulunamadı. HTML yapısını kontrol edin.");
        return;
    }

    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }
    for (i = 0; i < slides.length; i++) {
        slides.item(i).style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        // " active" boşlukla başlamalı
        dots.item(i).className = dots.item(i).className.replace(" active", "");
    }
    slides.item(slideIndex - 1).style.display = "block";
    dots.item(slideIndex - 1).className += " active";
}


document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('header');

    // Hamburger menü toggle
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuBtn.classList.toggle('active'); // Hamburger ikonunu da animasyon için active yap
        });

        // Menü açıkken dışarıya tıklayınca kapatma
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !menuBtn.contains(event.target) && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuBtn.classList.remove('active');
            }
        });
    }

    // Sticky Header Efekti
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) { // 50px aşağı kaydırıldığında küçül
                header.classList.add('shrink');
            } else {
                header.classList.remove('shrink');
            }
        });
    }

    // Hizmetler ve Danışan Kartları Slider (Index sayfasında varsa)
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        const sliderWrapper = sliderContainer.querySelector('.slider-wrapper .slider');
        const prevBtn = sliderContainer.querySelector('.prev-btn');
        const nextBtn = sliderContainer.querySelector('.next-btn');
        let slideIndex = 0;

        function updateSliderPosition() {
            const slideWidth = sliderContainer.querySelector('.hizmet-kart, .danısan-kart').offsetWidth; // İlk kartın genişliğini al
            sliderWrapper.style.transform = `translateX(${-slideIndex * slideWidth}px)`;
        }

        if (prevBtn) {
             prevBtn.addEventListener('click', () => {
                const totalSlides = sliderWrapper.children.length;
                slideIndex = (slideIndex > 0) ? slideIndex - 1 : totalSlides - 1; // Döngüsel kaydırma
                updateSliderPosition();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const totalSlides = sliderWrapper.children.length;
                slideIndex = (slideIndex < totalSlides - 1) ? slideIndex + 1 : 0; // Döngüsel kaydırma
                updateSliderPosition();
            });
        }

        // Pencere yeniden boyutlandırıldığında slider konumunu güncelle
        window.addEventListener('resize', updateSliderPosition);

        // Başlangıçta konumu ayarla
        updateSliderPosition();
    }

    // İletişim Formu Başarı/Hata Mesajları
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get('success');
    const messageContainer = document.createElement('div');
    messageContainer.style.marginTop = '20px';
    messageContainer.style.padding = '10px';
    messageContainer.style.borderRadius = '5px';
    messageContainer.style.textAlign = 'center';
    messageContainer.style.fontWeight = 'bold';

    if (success === '1') {
        messageContainer.textContent = 'Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.';
        messageContainer.style.backgroundColor = '#d4edda';
        messageContainer.style.color = '#155724';
    } else if (success === '0') {
        messageContainer.textContent = 'Mesajınız gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin veya doğrudan e-posta gönderin.';
        messageContainer.style.backgroundColor = '#f8d7da';
        messageContainer.style.color = '#721c24';
    }

    if (success !== null) {
        const contactSection = document.querySelector('.contact-section');
        if (contactSection) { // contactSection'ın varlığını kontrol et
            contactSection.appendChild(messageContainer);
        }
        history.replaceState({}, document.title, window.location.pathname);
    }

    // Danışan Yorumları Slider (testimonialSlider)
    const testimonialSlider = document.getElementById('testimonialSlider');
    if (testimonialSlider) { // Sadece slider varsa çalıştır
        const testimonialItems = testimonialSlider.querySelectorAll('.testimonial-item');
        const prevButton = document.getElementById('prevTestimonial');
        const nextButton = document.getElementById('nextTestimonial');
        const dotsContainer = document.getElementById('testimonialDots');

        let currentIndex = 0;
        let autoSlideInterval;

        function createDots() {
            dotsContainer.innerHTML = '';
            testimonialItems.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (index === 0) {
                    dot.classList.add('active');
                }
                dot.addEventListener('click', () => {
                    showTestimonialSlide(index); // Fonksiyon adını çakışmaması için değiştirdim
                    resetAutoSlide();
                });
                dotsContainer.appendChild(dot);
            });
        }

        function showTestimonialSlide(index) { // Fonksiyon adını çakışmaması için değiştirdim
            if (index >= testimonialItems.length) {
                currentIndex = 0;
            } else if (index < 0) {
                currentIndex = testimonialItems.length - 1;
            } else {
                currentIndex = index;
            }

            testimonialSlider.style.transform = `translateX(-${currentIndex * 100}%)`;

            dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
                if (i === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                showTestimonialSlide(currentIndex + 1);
            }, 5000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                showTestimonialSlide(currentIndex - 1);
                resetAutoSlide();
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                showTestimonialSlide(currentIndex + 1);
                resetAutoSlide();
            });
        }

        if (testimonialItems.length > 0) {
            createDots();
            showTestimonialSlide(0);
            startAutoSlide();
        }
    }
    const officeSliderElements = document.getElementsByClassName("office-slider");
    if (officeSliderElements.length > 0) {
        showSlides(slideIndex); // Global slider için ilk çağrı
    }
});