$(document).ready(function () {
    let currentSlide = 0;
    const slides = $(".Slide");
    const totalSlides = slides.length;
    let autoSlide;

    function showSlide(index) {
        slides.removeClass("active").css("opacity", 0);
        slides.eq(index).addClass("active").css("opacity", 1);
    }

    function showNextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    function showPrevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    // auto slide
    function startAutoSlide() {
        autoSlide = setInterval(showNextSlide, 3000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    // next button
    $("#nextBtn").click(function () {
        stopAutoSlide();
        showNextSlide();
        startAutoSlide();
    });

    // prev button
    $("#prevBtn").click(function () {
        stopAutoSlide();
        showPrevSlide();
        startAutoSlide();
    });

    startAutoSlide();
});



