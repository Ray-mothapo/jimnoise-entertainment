// ---------- Sidebar toggle ----------
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}

// ---------- Popup merch ----------
function openPopup(imgSrc) {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popup-img").src = imgSrc;
  const caption = encodeURIComponent("Dropping soon... stay ready for the link 🔥\nHistory in the making, don’t miss out 🚀");
  document.getElementById("buyNowBtn").href = "https://wa.me/27725069320?text=" + caption;
  document.getElementById("popup").setAttribute('aria-hidden', 'false');
}
function closePopup() {
  document.getElementById("popup").style.display = "none";
  document.getElementById("popup").setAttribute('aria-hidden', 'true');
}

// ---------- Lightbox ----------
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').style.display = 'flex';
}
document.getElementById('lightbox').addEventListener('click', function(){
  this.style.display='none';
});

// ---------- Audio controls ----------
const track = document.getElementById('track');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');

playBtn.addEventListener('click', () => {
  track.play().catch(e => console.log('Playback prevented:', e));
  playBtn.style.display = 'none';
  pauseBtn.style.display = '';
});
pauseBtn.addEventListener('click', () => {
  track.pause();
  pauseBtn.style.display = 'none';
  playBtn.style.display = '';
});

// ---------- Booking form ----------
document.getElementById('bookingForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = encodeURIComponent(this.name.value || '—');
  const eventType = encodeURIComponent(this.eventType.value || '—');
  const date = encodeURIComponent(this.date.value || '—');
  const details = encodeURIComponent(this.details.value || '—');
  const message = `Booking Request:%0AName: ${name}%0AEvent: ${eventType}%0ADate: ${date}%0ADetails: ${details}`;
  window.open(`https://wa.me/27725069320?text=${message}`, '_blank');
});

// ---------- Countdown ----------
const countdownEl = document.getElementById('countdown');
const targetDate = new Date("2025-12-25T00:00:00");

function updateCountdown(){
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    countdownEl.textContent = "Merch is live! Check the Buy Now button.";
    return;
  }

  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const mins = Math.floor((diff % (1000*60*60)) / (1000*60));
  const secs = Math.floor((diff % (1000*60)) / 1000);
  countdownEl.textContent = `${days}d ${hours}h ${mins}m ${secs}s until next drop`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ---------- Counters ----------
const counters = document.querySelectorAll('[data-target]');
counters.forEach(counterEl => {
  const update = () => {
    const target = +counterEl.getAttribute('data-target');
    const current = +counterEl.textContent;
    const inc = Math.ceil(target / 100);

    if (current < target) {
      counterEl.textContent = current + inc;
      setTimeout(update, 30);
    } else {
      counterEl.textContent = target;
    }
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        update();
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(counterEl);
});

// ---------- Swiper ----------
const swiper = new Swiper('.mySwiper', {
  loop: true,
  pagination: {
    el: '.swiper-pagination',
  },
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
});

// ---------- AOS ----------
AOS.init({ once: true, duration: 800 });

// ---------- Dark/Light mode toggle ----------
const modeToggle = document.getElementById('modeToggle');

if (localStorage.getItem('jm-mode') === 'light')
  document.body.classList.add('light-mode');

function setModeButton() {
  modeToggle.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
}
setModeButton();

modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('jm-mode', document.body.classList.contains('light-mode') ? 'light' : 'dark');
  setModeButton();
});

// ---------- Esc close ----------
document.addEventListener('keydown', function(e){
  if (e.key === 'Escape') {
    document.getElementById('sidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    closePopup();
    document.getElementById('lightbox').style.display='none';
  }
});
