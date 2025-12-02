const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("open");
});

document.addEventListener("DOMContentLoaded", () => {
    // Footer Year
    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if(menuToggle && mobileMenu){
        menuToggle.addEventListener('click', () => {
            const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!expanded));
            if(mobileMenu.hasAttribute('hidden')) mobileMenu.removeAttribute('hidden');
            else mobileMenu.setAttribute('hidden','');
        });
    }

    // Smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', e => {
            const target = document.querySelector(link.getAttribute('href'));
            if(target){
                e.preventDefault();
                target.scrollIntoView({behavior:'smooth'});
                if(mobileMenu && !mobileMenu.hasAttribute('hidden')){
                    mobileMenu.setAttribute('hidden','');
                    menuToggle && menuToggle.setAttribute('aria-expanded','false');
                }
            }
        });
    });

});
