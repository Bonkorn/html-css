const header = document.querySelector('.site-header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = Math.max(0, window.scrollY);

    if (Math.abs(currentScrollY - lastScrollY) < 6) {
        return;
    }

    if (currentScrollY > lastScrollY && currentScrollY > header.offsetHeight) {
        header.classList.add('header-hidden');
    } else {
        header.classList.remove('header-hidden');
    }

    lastScrollY = currentScrollY;
}, { passive: true });