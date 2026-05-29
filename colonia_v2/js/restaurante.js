function showTab(cat, btn) {
  document.querySelectorAll('.categoria-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById('tab-' + cat);
  if (panel) panel.classList.add('active');
  btn.classList.add('active');
}

function filtrarProductos(cat, btn) {
  document.querySelectorAll('.seccion-producto').forEach(s => {
    s.style.display = (cat === 'todos' || s.dataset.cat === cat) ? 'block' : 'none';
  });
  document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

let metodoContacto = 'whatsapp';
function seleccionarMetodo(metodo, btn) {
  metodoContacto = metodo;
  document.querySelectorAll('.method-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}

function limpiarErrores() {
  ['nombre', 'telefono', 'mensaje'].forEach(id => {
    const el = document.getElementById('error-' + id);
    if (el) el.textContent = '';
  });
}

function mostrarError(id, mensaje) {
  const el = document.getElementById('error-' + id);
  if (el) el.textContent = mensaje;
}

function validarTelefono(tel) {
  const limpio = tel.replace(/[\s\-\(\)]/g, '');
  return /^(\+?57)?[0-9]{7,10}$/.test(limpio);
}

function enviarFormulario() {
  limpiarErrores();

  const nombre   = document.getElementById('nombre');
  const telefono = document.getElementById('telefono');
  const interes  = document.getElementById('interes');
  const mensaje  = document.getElementById('mensaje');

  let valido = true;

  if (!nombre || nombre.value.trim().length < 2) {
    mostrarError('nombre', '¿Cómo te llamas?');
    valido = false;
  }
  if (!telefono || telefono.value.trim() === '') {
    mostrarError('telefono', 'Necesitamos un número para contactarte.');
    valido = false;
  } else if (!validarTelefono(telefono.value)) {
    mostrarError('telefono', 'Revisa que el número esté completo.');
    valido = false;
  }
  if (!mensaje || mensaje.value.trim().length < 5) {
    mostrarError('mensaje', 'Cuéntanos un poco más, por favor.');
    valido = false;
  }

  if (!valido) return;

  const prod = interes && interes.value ? `Producto de interés: ${interes.value}. ` : '';
  const texto = `Hola, La Colonia Bufalera! Soy ${nombre.value.trim()}, mi número es ${telefono.value.trim()}. ${prod}${mensaje.value.trim()}`;

  if (metodoContacto === 'whatsapp') {
    window.open('https://wa.me/573104252157?text=' + encodeURIComponent(texto), '_blank');
  } else if (metodoContacto === 'llamada') {
    mostrarExito('Te llamaremos pronto', 'O puedes marcar tú directamente.');
    setTimeout(() => { window.location.href = 'tel:3104252157'; }, 900);
    return;
  } else if (metodoContacto === 'email') {
    const asunto = encodeURIComponent('Consulta — La Colonia Bufalera');
    const cuerpo = encodeURIComponent(texto);
    window.location.href = `mailto:lacoloniabufalera@gmail.com?subject=${asunto}&body=${cuerpo}`;
  }

  mostrarExito('Mensaje enviado', 'Te estamos esperando.');
}

function mostrarExito(titulo, sub) {
  const form = document.getElementById('form-contenido');
  const exito = document.getElementById('form-exito');
  if (form && exito) {
    form.style.display = 'none';
    exito.classList.add('show');
    const t = exito.querySelector('h4');
    const s = exito.querySelector('p');
    if (t) t.textContent = titulo;
    if (s) s.textContent = sub;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});

function toggleMenu() {
  const links = document.querySelector('.nav-links');
  if (!links) return;
  links.classList.toggle('open');
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.valor-card, .producto-card, .mv-card, .historia-visual, .historia-texto, .nos-img-wrap').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
  });
});
