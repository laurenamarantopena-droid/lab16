const toggle = document.getElementById('nav-toggle');
const nav = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    nav.style.transition = "all 0.3s ease";
});