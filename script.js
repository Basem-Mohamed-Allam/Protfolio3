let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

document.querySelectorAll('.navbar a').forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    };
});

var typed = new Typed(".typing", {
    strings: ["a Full-stack Developer", "a student at Sohag University", "the leader of Team Masaar"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// Skills Animation Observer (Starts from 0 when scrolled into view)
const skillCards = document.querySelectorAll('.skill-card');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.progress-bar');
            const percentText = entry.target.querySelector('.percent');
            
            if (progressBar && percentText) {
                const target = parseInt(percentText.getAttribute('data-target'));
                
                // Animate the bar width
                progressBar.style.width = target + '%';
                
                // Animate the number counting up
                let count = 0;
                const duration = 2000; // 2 seconds to match CSS transition
                const frameRate = 1000 / 60; // 60fps
                const totalFrames = duration / frameRate;
                const increment = target / totalFrames;
                
                const updateCount = () => {
                    count += increment;
                    if(count < target) {
                        percentText.innerText = Math.ceil(count) + '%';
                        requestAnimationFrame(updateCount);
                    } else {
                        percentText.innerText = target + '%';
                    }
                };
                updateCount();
                
                // Stop observing this element once animated
                observer.unobserve(entry.target);
            }
        }
    });
}, { threshold: 0.5 }); // Triggers when 50% of the card is visible

skillCards.forEach(card => {
    observer.observe(card);
});