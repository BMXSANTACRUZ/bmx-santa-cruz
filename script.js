const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.textContent = opened ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


// Vista previa local de imágenes adjuntas; no transmite ni almacena archivos.
const evidenceInput = document.getElementById('report-evidence');
const evidencePreview = document.getElementById('evidence-preview');
if (evidenceInput && evidencePreview) {
  evidenceInput.addEventListener('change', () => {
    evidencePreview.replaceChildren();
    const files = Array.from(evidenceInput.files || []);
    const valid = files.filter(file => ['image/jpeg','image/png','image/webp'].includes(file.type));
    if (valid.length !== files.length) {
      evidencePreview.textContent = 'Uno o más archivos no tienen un formato de imagen admitido.';
      evidenceInput.value = '';
      return;
    }
    valid.slice(0, 8).forEach(file => {
      const img = document.createElement('img');
      img.alt = 'Vista previa de imagen adjunta';
      img.src = URL.createObjectURL(file);
      evidencePreview.appendChild(img);
    });
    if (valid.length > 8) evidencePreview.append('Se mostrarán hasta 8 vistas previas.');
  });
}
const complaintForm = document.getElementById('complaint-form');
if (complaintForm) {
  complaintForm.addEventListener('submit', event => {
    event.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = 'La vista previa funciona, pero el canal aún no está conectado. Esta información no se envió ni se guardó. No ingreses datos reales hasta que se habilite el servicio seguro.';
  });
}
