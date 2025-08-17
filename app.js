const hamb = document.querySelector('#header .nav-bar .nav-list .hamb');
const mobile_menu = document.querySelector('#header .nav-bar .nav-list ul');
const header = document.querySelector('#header');
const navLinks = document.querySelectorAll('#header .nav-bar .nav-list ul li a');


hamb.addEventListener('click', () => {
    hamb.classList.toggle('active');
    mobile_menu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
});

document.addEventListener('scroll', () => {
    let scroll_position = window.scrollY;
    if (scroll_position > 250) {
        header.style.backgroundColor = '#29323c';
    } else {
        header.style.backgroundColor = 'transparent';
    } 
});

// Close menu when clicking a nav link (mobile UX fix)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamb.classList.remove('active');
        mobile_menu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
});