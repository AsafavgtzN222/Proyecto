function toggleMenu() {
  const nav = document.getElementById('nav-principal');
  if (nav) nav.classList.toggle('abierto');
}

document.addEventListener('click', function(e) {
  const nav = document.getElementById('nav-principal');
  const btn = document.querySelector('.hamburger');
  if (nav && btn && !nav.contains(e.target) && !btn.contains(e.target)) {
    nav.classList.remove('abierto');
  }
});

function initFiltros() {
  const botones = document.querySelectorAll('.filtro-btn');
  if (!botones.length) return;
  const mapa = {
    'Todos': null, 'Paletas': 'paletas', 'Chocolates': 'chocolates',
    'Gomitas': 'gomitas', 'Enchilados': 'enchilados', 'Paquetes': 'paquetes', 'Tradicionales': 'tradicionales'
  };
  botones.forEach(btn => {
    btn.addEventListener('click', () => {
      botones.forEach(b => b.classList.remove('activo'));
      btn.classList.add('activo');
      const texto = btn.textContent.trim().replace(/^[^\w]+/, '').split(' ')[0];
      const cat = mapa[texto] ?? null;
      document.querySelectorAll('.tarjeta[data-categoria]').forEach(card => {
        card.style.display = (!cat || card.dataset.categoria === cat) ? '' : 'none';
      });
    });
  });
}

function initFormulario() {
  const btn = document.getElementById('btn-enviar');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const nombre  = document.getElementById('nombre');
    const email   = document.getElementById('email');
    const mensaje = document.getElementById('mensaje');
    const ok      = document.getElementById('msg-exito');
    if (!nombre || !email || !mensaje) return;
    if (!nombre.value.trim())  return marcarError(nombre, 'Escribe tu nombre.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return marcarError(email, 'Correo inválido.');
    if (!mensaje.value.trim()) return marcarError(mensaje, 'Escribe tu mensaje.');
    if (ok) { ok.style.display = 'block'; setTimeout(() => ok.style.display = 'none', 6000); }
    ['nombre','apellido','telefono','email','asunto','mensaje'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  });
}

function marcarError(campo, texto) {
  campo.style.borderColor = 'var(--rojo)';
  campo.focus();
  let err = campo.parentElement.querySelector('.campo-error');
  if (!err) {
    err = document.createElement('span');
    err.className = 'campo-error';
    err.style.cssText = 'color:var(--rojo);font-size:.8rem;font-weight:700;margin-top:.2rem;display:block;';
    campo.parentElement.appendChild(err);
  }
  err.textContent = texto;
  campo.addEventListener('input', () => { campo.style.borderColor = ''; if (err) err.remove(); }, { once: true });
}

function initScrollReveal() {
  const els = document.querySelectorAll('.tarjeta, .mvv-card, .paso-card, .info-card, .servicio-card, .cat-card');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
    obs.observe(el);
  });
}

function initContadores() {
  const nums = document.querySelectorAll('.stat-numero');
  if (!nums.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { animarNumero(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  nums.forEach(el => obs.observe(el));
}

function animarNumero(el) {
  const texto = el.textContent.trim();
  const pre   = texto.startsWith('+') ? '+' : '';
  const suf   = texto.endsWith('%') ? '%' : '';
  const num   = parseInt(texto.replace(/\D/g, ''), 10);
  if (isNaN(num)) return;
  let n = 0;
  const timer = setInterval(() => {
    n += Math.ceil(num / 40);
    if (n >= num) { n = num; clearInterval(timer); }
    el.textContent = pre + n + suf;
  }, 1400 / num);
}

function initScrollTop() {
  const btn = document.createElement('button');
  btn.textContent = '⬆';
  btn.title = 'Volver arriba';
  btn.style.cssText = 'position:fixed;bottom:2rem;right:2rem;width:46px;height:46px;background:var(--rojo);color:white;border:none;border-radius:50%;font-size:1.1rem;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,0.2);opacity:0;transition:opacity 0.3s,transform 0.3s;transform:translateY(20px);z-index:999;';
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => {
    btn.style.opacity   = window.scrollY > 300 ? '1' : '0';
    btn.style.transform = window.scrollY > 300 ? 'translateY(0)' : 'translateY(20px)';
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initNavActivo() {
  const pagina = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.remove('activo');
    const href = a.getAttribute('href');
    if (href === pagina || (pagina === '' && href === 'index.html')) a.classList.add('activo');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavActivo();
  initFiltros();
  initFormulario();
  initScrollReveal();
  initContadores();
  initScrollTop();
});