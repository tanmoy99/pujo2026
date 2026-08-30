// =======================================
// DURGA PUJO COUNTDOWN
// =======================================

const pujoDate =
    new Date("October 16, 2026 00:00:00").getTime();


function updateCountdown() {

    const now =
        new Date().getTime();

    const distance =
        pujoDate - now;


    if (distance <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }


    const days =
        Math.floor(
            distance /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                distance %
                (1000 * 60 * 60 * 24)
            )
            /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (
                distance %
                (1000 * 60 * 60)
            )
            /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (
                distance %
                (1000 * 60)
            )
            /
            1000
        );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");


    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");


    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");


    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


updateCountdown();

setInterval(
    updateCountdown,
    1000
);



// =======================================
// IMAGE SLIDER
// =======================================

const slides =
    document.querySelectorAll(".slide");

const dots =
    document.querySelectorAll(".dot");

const prevButton =
    document.getElementById("prevSlide");

const nextButton =
    document.getElementById("nextSlide");


let currentSlide = 0;

let autoSlideInterval;



function showSlide(index) {

    slides.forEach(
        slide =>
            slide.classList.remove("active")
    );


    dots.forEach(
        dot =>
            dot.classList.remove("active-dot")
    );


    currentSlide = index;


    slides[currentSlide]
        .classList.add("active");


    dots[currentSlide]
        .classList.add("active-dot");

}



function nextSlide() {

    currentSlide++;


    if (
        currentSlide >=
        slides.length
    ) {

        currentSlide = 0;

    }


    showSlide(currentSlide);

}



function previousSlide() {

    currentSlide--;


    if (
        currentSlide < 0
    ) {

        currentSlide =
            slides.length - 1;

    }


    showSlide(currentSlide);

}



function startAutoSlide() {

    autoSlideInterval =
        setInterval(
            nextSlide,
            6500
        );

}



function restartAutoSlide() {

    clearInterval(
        autoSlideInterval
    );

    startAutoSlide();

}



nextButton.addEventListener(
    "click",
    () => {

        nextSlide();

        restartAutoSlide();

    }
);



prevButton.addEventListener(
    "click",
    () => {

        previousSlide();

        restartAutoSlide();

    }
);



dots.forEach(
    (dot, index) => {

        dot.addEventListener(
            "click",
            () => {

                showSlide(index);

                restartAutoSlide();

            }
        );

    }
);



startAutoSlide();



// =======================================
// MUSIC BUTTON
// =======================================

const musicButton =
    document.getElementById(
        "musicButton"
    );


musicButton.addEventListener(
    "click",
    () => {

        document
            .getElementById("music")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);