// Inicializar los iconos de Lucide
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
});

// Función para manejar las acciones de los botones principales
function handleAction(actionType) {
  const toast = document.getElementById("toast");

  if (actionType === "capturar") {
    openCameraView();
  } else if (actionType === "introducir") {
    openTextView();
  }

  // Añadir efecto de pulso al botón clickeado (opcional)
}

// Función para la navegación inferior
function navigate(section) {
  const views = ["home-view", "camera-view", "text-view", "aprender-view", "category-view", "biblioteca-view"];
  views.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });

  if (section === "biblioteca") {
    document.getElementById("biblioteca-view").classList.add("active");
  } else if (section === "camara") {
    openCameraView();
  } else if (section === "aprender") {
    openAprenderView();
  } else if (section === "texto") {
    openTextView();
  } else if (section === "home") {
    goHome();
  }
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Función auxiliar para mostrar notificaciones (Toast)
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;

  // Mostrar
  toast.classList.add("show");

  // Ocultar después de 3 segundos
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Variables para la cámara
let stream = null;
let isRecording = false;

// Funciones para la SPA
function goHome() {
  console.log("Going home...");
  const views = ["home-view", "camera-view", "text-view", "aprender-view", "category-view", "biblioteca-view"];
  views.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  
  const homeView = document.getElementById("home-view");
  if (homeView) homeView.classList.add("active");
  
  stopCamera();
}

async function openCameraView() {
  console.log("Opening camera view...");
  const views = ["home-view", "camera-view", "text-view", "aprender-view", "category-view", "biblioteca-view"];
  views.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  
  const cameraView = document.getElementById("camera-view");
  if (cameraView) cameraView.classList.add("active");

  try {
    // Pedir permiso y stream de la cámara (preferencia frontal)
    stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "user" } 
    });
    const videoElement = document.getElementById("camera-feed");
    if (videoElement) {
        videoElement.srcObject = stream;
    }
    
    // Necesitamos reevaluar los íconos de Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
  } catch (err) {
    console.error("Error accediendo a la cámara: ", err);
    showToast("Error de permisos de cámara");
  }
}

function stopCamera() {
  if (stream) {
    const tracks = stream.getTracks();
    tracks.forEach((track) => track.stop());
    const feed = document.getElementById("camera-feed");
    if (feed) feed.srcObject = null;
  }

  if (isRecording) {
    toggleRecording(); // Apaga la simulación si cambian de vista
  }
}

function toggleRecording() {
  isRecording = !isRecording;
  const recordBtn = document.getElementById("record-btn");
  const indicator = document.getElementById("recording-indicator");
  const translationText = document.getElementById("translation-text");

  if (isRecording) {
    recordBtn.classList.add("recording");
    indicator.classList.add("active");
    if (translationText) {
      translationText.textContent = "Detectando y traduciendo... ✋";
      translationText.style.color = "#333";
    }
  } else {
    recordBtn.classList.remove("recording");
    indicator.classList.remove("active");
    if (translationText) {
      translationText.textContent = "¡Hola, mundo! ¡Qué buena tecnología!"; // Texto final simulado
    }
  }
}

// Lógica de Introduce Texto
function openTextView() {
  console.log("Opening text view...");
  const views = ["home-view", "camera-view", "text-view", "aprender-view", "category-view", "biblioteca-view"];
  views.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  
  const textView = document.getElementById("text-view");
  if (textView) textView.classList.add("active");

  // Reset del interfaz al entrar
  const input = document.getElementById("text-input");
  if (input) input.value = "";
  
  const result = document.getElementById("video-result");
  if (result) result.classList.add("hidden");
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function translateText() {
  const inputEl = document.getElementById("text-input");
  const textValue = inputEl ? inputEl.value.trim() : "";
  const videoResultEl = document.getElementById("video-result");

  if (!textValue) {
    showToast("No has escrito nada");
    if (videoResultEl) videoResultEl.classList.add("hidden");
    if (inputEl) {
      inputEl.style.border = "1px solid red";
      setTimeout(() => { inputEl.style.border = "none"; }, 1500);
    }
    return;
  }

  // Hay texto ingresado: Simulamos la respuesta de la API de texto a signos
  showToast("Traduciendo texto a LSE...");
  if (videoResultEl) {
    videoResultEl.classList.remove("hidden");
    videoResultEl.style.opacity = "1";
  }
}

// Lógica de sección Aprender
function openAprenderView() {
  console.log("Opening aprender view...");
  const views = ["home-view", "camera-view", "text-view", "aprender-view", "category-view", "biblioteca-view"];
  views.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove("active");
  });
  
  const aprenderView = document.getElementById("aprender-view");
  if (aprenderView) aprenderView.classList.add("active");
  stopCamera();
}

const mockCategoryData = {
  "Abecedario": ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "Ñ", "O", "P", "Q", "R"],
  "Números": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "20", "50"],
  "Colores": ["Rojo", "Azul", "Verde", "Blanco", "Negro", "Amarillo"],
  "Saludos": ["Hola", "Adiós", "Buenos días", "Buenas tardes", "Buenas noches"],
  "Verbos": ["Comer", "Beber", "Dormir", "Jugar", "Trabajar", "Aprender"],
  "Familia": ["Madre", "Padre", "Hijo", "Hija", "Hermano", "Hermana"]
};

function openCategoryView(categoryName) {
  console.log("Opening category view: ", categoryName);
  
  const aprenderView = document.getElementById("aprender-view");
  const categoryView = document.getElementById("category-view");
  
  if (aprenderView) aprenderView.classList.remove("active");
  if (categoryView) categoryView.classList.add("active");

  const titleEl = document.getElementById("category-title");
  if (titleEl) titleEl.textContent = categoryName;

  const gridEl = document.getElementById("category-items-grid");
  gridEl.innerHTML = ""; // Limpiar contenido previo

  if (categoryName === "Abecedario") {
    gridEl.innerHTML = `
      <div style="grid-column: 1 / -1; display: flex; justify-content: center; align-items: flex-start; padding: 10px;">
        <img src="Abecedario.png" alt="Abecedario LSE" style="width: 100%; max-width: 400px; border-radius: 12px; object-fit: contain;">
      </div>
    `;
  } else if (categoryName === "Colores") {
    gridEl.innerHTML = `
      <div style="grid-column: 1 / -1; display: flex; justify-content: center; align-items: flex-start; padding: 10px;">
        <img src="Colores.png" alt="Colores LSE" style="width: 100%; max-width: 400px; border-radius: 12px; object-fit: contain;">
      </div>
    `;
  } else if (categoryName === "Números") {
    gridEl.innerHTML = `
      <div style="grid-column: 1 / -1; display: flex; justify-content: center; align-items: flex-start; padding: 10px;">
        <img src="Numeros.png" alt="Números LSE" style="width: 100%; max-width: 400px; border-radius: 12px; object-fit: contain;">
      </div>
    `;
  } else if (categoryName === "Verbos") {
    gridEl.innerHTML = `
      <div style="grid-column: 1 / -1; display: flex; justify-content: center; align-items: flex-start; padding: 10px;">
        <img src="Verbos.png" alt="Verbos LSE" style="width: 100%; max-width: 400px; border-radius: 12px; object-fit: contain;">
      </div>
    `;
  } else if (categoryName === "Saludos") {
    gridEl.innerHTML = `
      <div style="grid-column: 1 / -1; display: flex; justify-content: center; align-items: flex-start; padding: 10px;">
        <img src="Saludos.png" alt="Saludos LSE" style="width: 100%; max-width: 400px; border-radius: 12px; object-fit: contain;">
      </div>
    `;
  } else if (categoryName === "Familia") {
    gridEl.innerHTML = `
      <div style="grid-column: 1 / -1; display: flex; justify-content: center; align-items: flex-start; padding: 10px;">
        <img src="Familia.png" alt="Familia LSE" style="width: 100%; max-width: 400px; border-radius: 12px; object-fit: contain;">
      </div>
    `;
  } else {
    // Para el resto de categorías, renderizamos los placeholders simulados
    const items = mockCategoryData[categoryName] || ["Elemento 1", "Elemento 2"];
    
    items.forEach(itemText => {
      const html = `
        <div class="category-item">
          <div class="sign-placeholder">
            <i data-lucide="hand"></i>
          </div>
          <span>${itemText}</span>
        </div>
      `;
      gridEl.innerHTML += html;
    });
  }

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Funciones para el Modal del GIF
function openGifModal(gifSrc) {
  const modal = document.getElementById('gif-modal');
  const gifDisplay = document.getElementById('gif-display');
  
  if (modal && gifDisplay) {
    gifDisplay.src = gifSrc;
    modal.classList.add('active');
    
    // Re-inicializar iconos si es necesario (para el botón de cerrar)
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }
}

function closeGifModal() {
  const modal = document.getElementById('gif-modal');
  if (modal) {
    modal.classList.remove('active');
  }
}
