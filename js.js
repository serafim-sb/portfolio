const burgerMenu = document.getElementById('burgerMenu');
const headerNavigation = document.querySelector('.header_navigation');
const headerLinks = document.querySelectorAll('.header_link');


if (burgerMenu && headerNavigation) {
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        headerNavigation.classList.toggle('active');
    });

    headerLinks.forEach(link => {
        link.addEventListener('click', () => {
            burgerMenu.classList.remove('active');
            headerNavigation.classList.remove('active');
        });
    });
}
        


const phrases = [
    "приносят прибыль", 
    "приводят клиентов",
    "окупаются за месяц",
    "работают на вас 24/7",
    "увеличивают чеки",
    "продают на автомате",
    "влюбляют клиентов",
    "стоят доступно", 
];
let phraseIndex = 0; 
let charIndex = 0;   
let isDeleting = false;

const dynamicText = document.querySelector(".dynamic-text");

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        dynamicText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        dynamicText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2000;
        isDeleting = true; 
    } 
    else if (isDeleting && charIndex === 0) {
        isDeleting = false; 
        phraseIndex = (phraseIndex + 1) % phrases.length; 
        speed = 500; 
    }
    setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);
