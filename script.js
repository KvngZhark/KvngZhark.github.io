const $ = id => document.getElementById(id);

// Dark and light mode
$('theme').onclick = () => {
  const dark = document.documentElement.classList.toggle('dark');
  $('theme').textContent = dark ? 'Light mode' : 'Dark mode';
};

// Professional titles that take turns
const roles = ['a technology innovator', 'a biomedical engineering graduate', 'an IT student', 'a community builder'];
let i = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => { i = (i + 1) % roles.length; $('role').textContent = roles[i]; }, 2500);
}

// Contact form: opens the visitor's email app
$('form').onsubmit = e => {
  e.preventDefault();
  location.href = 'mailto:aboagyeprince328@gmail.com?subject=' +
    encodeURIComponent('Portfolio message from ' + $('who').value) +
    '&body=' + encodeURIComponent($('msg').value);
};
