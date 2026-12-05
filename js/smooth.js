const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {

    const target = document.querySelector(this.getAttribute('href'));

    if (!target) return;

    e.preventDefault();

        const start = window.scrollY;
        const end = target.getBoundingClientRect().top + start - 30;
        const distance = end - start;
        const duration = 1200;

    let startTime = null;

    function scroll(currentTime) {
        if (!startTime) startTime = currentTime;

        const progress = Math.min((currentTime - startTime) / duration, 1);
        const ease = progress < 0.5
        ? 4 * progress ** 3
         : 1 - Math.pow(-2 * progress + 2, 3) / 2;

         window.scrollTo(0, start + distance * ease);

         if (progress < 1) {
                requestAnimationFrame(scroll);
            }
        }

    requestAnimationFrame(scroll);
    });
    });