

window.addEventListener("scroll", function(){

    let section = document.querySelector("#about");
    let position = section.getBoundingClientRect().top;
    let screenPosition = window.innerHeight / 1.3;

    if(position < screenPosition){

        document.querySelector(".about-right").classList.add("show");
        startCounter();
    }
});

function startCounter(){

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");
        let count = 0;
        const increment = target / 100;

        function update(){
            count += increment;

            if(count < target){
                counter.innerText = Math.ceil(count);
                setTimeout(update, 20);
            } else{
                counter.innerText = target + "+";
            }
        }

        update();
    });
}


    
const track = document.querySelector('.review-track');
const cards = document.querySelectorAll('.review-card');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;

function getCardsPerView() {
    if (window.innerWidth <= 600) {
        return 1;
    } else if (window.innerWidth <= 992) {
        return 2;
    } else {
        return 3;
    }
}

function updateSlider() {
    const cardWidth = cards[0].offsetWidth + 20; // margin included
    track.style.transform = `translateX(-${index * cardWidth}px)`;
}

nextBtn.addEventListener('click', () => {
    const cardsPerView = getCardsPerView();
    if (index < cards.length - cardsPerView) {
        index++;
        updateSlider();
    }
});

prevBtn.addEventListener('click', () => {
    if (index > 0) {
        index--;
        updateSlider();
    }
});

window.addEventListener('resize', () => {
    index = 0;
    updateSlider();
});

const video = document.getElementById("showcaseVideo");
const playBtn = document.getElementById("playBtn");

playBtn.addEventListener("click", function () {
    video.play();
    playBtn.style.display = "none";
});

video.addEventListener("pause", function () {
    playBtn.style.display = "flex";
});

video.addEventListener("ended", function () {
    playBtn.style.display = "flex";
});

