const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const form = document.getElementById('auditionForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const value = name => String(data.get(name) || '').trim();
  const applicant = `${value('firstName')} ${value('lastName')}`.trim();
  const subject = `WGHB Audition — ${applicant || 'New Applicant'} — ${value('role') || 'Artist'}`;
  const body = [
    'WORLD’S GREATEST HOUSE BAND — ONLINE AUDITION',
    '',
    `Name: ${applicant}`,
    `Email: ${value('email')}`,
    `Phone: ${value('phone')}`,
    `Location: ${value('location')}`,
    `Primary Role: ${value('role')}`,
    '',
    'BIO / BACKGROUND',
    value('bio'),
    '',
    'PERFORMANCE & SOCIAL LINKS',
    `Featured Audition Video: ${value('auditionVideo')}`,
    `YouTube: ${value('youtube')}`,
    `Instagram: ${value('instagram')}`,
    `TikTok: ${value('tiktok')}`,
    `Facebook: ${value('facebook')}`,
    `Spotify / SoundCloud: ${value('musicLink')}`,
    `Website: ${value('website')}`,
    `Additional Link: ${value('additionalLink')}`,
    '',
    'ADDITIONAL NOTES',
    value('notes'),
    '',
    'Submitted through worldsgreatesthouseband.com'
  ].join('\n');

  status.textContent = 'Your email program is opening. Please press Send to complete your audition.';
  window.location.href = `mailto:brian@wghband.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});