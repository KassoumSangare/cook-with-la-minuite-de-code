// #########################
// Sélection des éléments
// #########################
const burgerBtn = document.querySelector('.burger-menu');
const navList = document.querySelector('nav ul');
const navLinks = document.querySelectorAll('nav ul li a');
const sections = document.querySelectorAll('section');

// #########################
// Menu Burger
// #########################
burgerBtn.addEventListener('click', () => {
  navList.classList.toggle('active');
  burgerBtn.classList.toggle('active');
});

// Fermer le menu après un clic sur un lien (mobile)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('active');
    burgerBtn.classList.remove('active');
  });
});

// #########################
// Défilement fluide (scroll doux)
// #########################
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    window.scrollTo({
      top: target.offsetTop - 70, // Décalage pour la navbar fixe
      behavior: 'smooth',
    });
  });
});

// #########################
// Changement de lien actif au scroll
// #########################
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
