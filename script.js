function hearts(count) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement('span');
    h.className = 'float';
    h.textContent = ['❤️', '💖', '💜', '✨'][i % 4];
    h.style.left = Math.random() * 95 + 'vw';
    h.style.fontSize = 16 + Math.random() * 24 + 'px';
    h.style.animationDelay = Math.random() * 1.5 + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 6000);
  }
}

document.getElementById('heart')?.addEventListener('click', () => hearts(20));

const btn = document.getElementById('surpriseBtn');
const secret = document.getElementById('secret');
btn?.addEventListener('click', () => {
  secret.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
  btn.textContent = 'Happy New Year 2027 🎉';
  hearts(60);
});
