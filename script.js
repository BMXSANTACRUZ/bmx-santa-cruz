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


// Afiliación: cálculo de edad y validación visual de archivos. No envía información.
const birthInput = document.getElementById('pilot-birth');
const ageOutput = document.getElementById('pilot-age');
const medicalRequirement = document.getElementById('medical-requirement');
const coverageInput = document.getElementById('coverage-file');

function calculatePilotAge(dateValue) {
  if (!dateValue) return null;
  const birth = new Date(dateValue + 'T12:00:00');
  const today = new Date();
  if (Number.isNaN(birth.getTime()) || birth > today) return null;
  let age = today.getFullYear() - birth.getFullYear();
  const beforeBirthday = today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
  if (beforeBirthday) age--;
  return age;
}
if (birthInput && ageOutput && medicalRequirement && coverageInput) {
  birthInput.addEventListener('change', () => {
    const age = calculatePilotAge(birthInput.value);
    if (age === null) {
      ageOutput.value = birthInput.value ? 'Fecha no válida' : '';
      medicalRequirement.textContent = 'Ingresa una fecha de nacimiento válida para mostrar el requisito de cobertura médica.';
      return;
    }
    ageOutput.value = `${age} años`;
    if (age >= 5) {
      medicalRequirement.textContent = 'REQUISITO OBLIGATORIO: desde los 5 años, adjuntar póliza o certificado vigente de seguro contra accidentes.';
    } else {
      medicalRequirement.textContent = 'Para menores de 5 años: adjuntar constancia de Caja de Salud, seguro particular o SUS.';
    }
  });
}

// Fotografía del rostro del piloto: vista previa local; no se transmite ni almacena.
const faceInput = document.getElementById('pilot-face');
const facePreview = document.getElementById('face-preview');
if (faceInput && facePreview) {
  faceInput.addEventListener('change', () => {
    facePreview.replaceChildren();
    const file = faceInput.files && faceInput.files[0];
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) {
      alert('La fotografía debe estar en formato JPG, PNG o WEBP.');
      faceInput.value = '';
      return;
    }
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.alt = 'Vista previa del rostro del piloto';
    facePreview.appendChild(img);
  });
}
const acceptedDocs = ['application/pdf','image/jpeg','image/png','image/webp'];
['coverage-file','membership-payment','pilot-face'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('change', () => {
    if (el.files.length && !acceptedDocs.includes(el.files[0].type)) {
      alert('Formato no admitido. Adjunta un PDF, JPG, PNG o WEBP.'); el.value = '';
    }
  });
});
const membershipForm = document.getElementById('membership-form');
if (membershipForm) membershipForm.addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('membership-status').textContent = 'La validación visual está lista, pero el servicio todavía no está conectado. No se envió ni guardó ningún dato o archivo. La afiliación y el pago aún no se registraron.';
});
