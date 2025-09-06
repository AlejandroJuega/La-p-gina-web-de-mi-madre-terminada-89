let api = null;

function abrirVideollamada() {
  document.getElementById("videollamada").style.display = "flex";
  document.getElementById("aviso-aula").style.display = "block";

  const domain = "meet.jit.si";
  const options = {
    roomName: "AulaVirtual",
    width: "100%",
    height: "100%",
    parentNode: document.querySelector('#jitsi-container'),
    interfaceConfigOverwrite: {
      SHOW_JITSI_WATERMARK: false,
      SHOW_BRAND_WATERMARK: false,
    },
  };

  api = new JitsiMeetExternalAPI(domain, options);
}

function cerrarVideollamada() {
  if (api) {
    api.dispose();
  }
  document.getElementById("videollamada").style.display = "none";
  document.getElementById("aviso-aula").style.display = "none";
}

function mostrarLogin() {
  const clave = prompt("Introduce la clave de profesor:");
  if (clave === "profesor123") {
    document.getElementById("profesor-login").style.display = "none";
    document.getElementById("profesor-boton").style.display = "block";
  } else {
    alert("❌ Clave incorrecta");
  }
}

window.onload = function() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("admin") === "true") {
    document.getElementById("profesor-login").style.display = "none";
    document.getElementById("profesor-boton").style.display = "block";
    document.getElementById("aviso-profesor").style.display = "block";
  }
};

function reservarClase(horario) {
  document.getElementById("clase-seleccionada").value = horario;
  document.getElementById("formulario-reserva").style.display = "flex";
}

function cerrarFormulario() {
  document.getElementById("formulario-reserva").style.display = "none";
}

function copiarTelefono() {
  navigator.clipboard.writeText("606679511");
  alert("📋 Teléfono copiado: 606679511");
}