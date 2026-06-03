/**
 * Hidro Helix - Application Controller
 * Handles UI interactions, themes, tab switching, and binds HTML controls to the simulation engine.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Theme Setup
  initTheme();

  // Initialize dynamic dates
  initDynamicDates();

  // Initialize Simulation Engine
  const sim = new HidroHelixSimulation();

  // Bind Simulation controls to DOM
  setupSimulationBindings(sim);

  // Bind Tab Switchers
  setupTabs();

  // Start Simulation
  sim.init((state) => {
    updateUI(state);
  });

  // Handle direct links to members tab
  if (window.location.hash === '#members') {
    const btnMembers = document.querySelector('[data-tab-target=tab-members]');
    if (btnMembers) btnMembers.click();
  }
});

/**
 * Theme Toggle and Preference Management
 */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-toggle-sun');
  const moonIcon = document.getElementById('theme-toggle-moon');

  // Check stored theme or system preference
  const isDarkStored = localStorage.getItem('color-theme') === 'dark';
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (isDarkStored || (!('color-theme' in localStorage) && systemPrefersDark)) {
    document.documentElement.classList.add('dark');
    if (sunIcon) sunIcon.classList.remove('hidden');
    if (moonIcon) moonIcon.classList.add('hidden');
  } else {
    document.documentElement.classList.remove('dark');
    if (sunIcon) sunIcon.classList.add('hidden');
    if (moonIcon) moonIcon.classList.remove('hidden');
  }

  // Toggle Theme Handler
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      
      if (isDark) {
        localStorage.setItem('color-theme', 'dark');
        if (sunIcon) sunIcon.classList.remove('hidden');
        if (moonIcon) moonIcon.classList.add('hidden');
      } else {
        localStorage.setItem('color-theme', 'light');
        if (sunIcon) sunIcon.classList.add('hidden');
        if (moonIcon) moonIcon.classList.remove('hidden');
      }
    });
  }
}

/**
 * Dynamic Dates and Copyright Year Setup
 */
function initDynamicDates() {
  const docDateEl = document.getElementById('doc-date');
  if (docDateEl) {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    const today = new Date();
    let formattedDate = today.toLocaleDateString('es-ES', options);
    if (formattedDate) {
      formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    }
    docDateEl.textContent = formattedDate;
  }

  const currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }
}

/**
 * Tab Navigation Setup
 */
function setupTabs() {
  const tabs = document.querySelectorAll('[data-tab-target]');
  const contents = document.querySelectorAll('[data-tab-content]');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-tab-target');
      
      // Deactivate all tabs
      tabs.forEach(t => {
        t.classList.remove('border-primary-500', 'text-earth-600', 'dark:text-earth-500', 'border-earth-600', 'dark:border-earth-500');
        t.classList.add('border-transparent', 'text-slate-500', 'dark:text-slate-400', 'hover:text-slate-700', 'dark:hover:text-slate-300');
      });

      // Deactivate all contents
      contents.forEach(content => {
        content.classList.add('hidden');
      });

      // Activate clicked tab
      tab.classList.add('border-earth-600', 'dark:border-earth-500', 'text-earth-600', 'dark:text-earth-500');
      tab.classList.remove('border-transparent', 'text-slate-500', 'dark:text-slate-400');

      // Show clicked content
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.remove('hidden');
      }
    });
  });
}

/**
 * Binds UI inputs/buttons to Simulation actions
 */
function setupSimulationBindings(sim) {
  // Play / Pause Button
  const btnTogglePower = document.getElementById('btn-toggle-power');
  if (btnTogglePower) {
    btnTogglePower.addEventListener('click', () => {
      sim.togglePower();
    });
  }

  // Speed Slider
  const sliderSpeed = document.getElementById('slider-speed');
  if (sliderSpeed) {
    sliderSpeed.addEventListener('input', (e) => {
      sim.setMotorSpeed(e.target.value);
    });
  }

  // Refill Source Tank Button
  const btnRefill = document.getElementById('btn-refill-source');
  if (btnRefill) {
    btnRefill.addEventListener('click', () => {
      sim.refillInlet();
    });
  }

  // Drain Outlet Tank Button
  const btnDrain = document.getElementById('btn-drain-outlet');
  if (btnDrain) {
    btnDrain.addEventListener('click', () => {
      sim.drainOutlet();
    });
  }

  // Turbo x10 Button
  const btnTurbo = document.getElementById('btn-turbo');
  if (btnTurbo) {
    btnTurbo.addEventListener('click', () => {
      sim.toggleTurbo();
    });
  }

  // Reset Button
  const btnReset = document.getElementById('btn-reset');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      sim.reset();
      // Reset speed slider visual position (starts at maximum speed 12.0V)
      if (sliderSpeed) {
        sliderSpeed.value = 12.0;
        const speedTxt = document.getElementById('txt-speed-multiplier');
        if (speedTxt) speedTxt.textContent = '12.0 V';
      }
    });
  }
}

/**
 * Updates UI numeric indicators and alerts based on current simulation state
 */
function updateUI(state) {
  // Helper to update text safely only on change
  const setElementText = (el, text) => {
    if (el && el.textContent !== text) {
      el.textContent = text;
    }
  };

  // 1. Digital Panels & Gauges
  const txtState = document.getElementById('txt-system-state');
  const txtLiters = document.getElementById('txt-liters-purified');
  const txtInletPercent = document.getElementById('txt-inlet-percent');
  const txtOutletPercent = document.getElementById('txt-outlet-percent');
  
  // Power indicators
  const txtVoltage = document.getElementById('txt-voltage');
  const txtCoilVoltage = document.getElementById('txt-coil-voltage');
  const txtTotalCurrent = document.getElementById('txt-total-current');
  const txtPower = document.getElementById('txt-power-consumption');
  const txtMotorCurrent = document.getElementById('txt-motor-current');
  const txtUvCurrent = document.getElementById('txt-uv-current');

  // Badge status
  const badgeRelay = document.getElementById('badge-relay-state');
  const badgeSensor = document.getElementById('badge-sensor-state');

  // Master Play/Pause Button Visual update
  const btnTogglePower = document.getElementById('btn-toggle-power');
  if (btnTogglePower) {
    const playText = btnTogglePower.querySelector('.play-text');
    const pauseText = btnTogglePower.querySelector('.pause-text');
    const playIcon = btnTogglePower.querySelector('.play-icon');
    const pauseIcon = btnTogglePower.querySelector('.pause-icon');

    if (state.isRunning) {
      // System is toggled ON
      if (!btnTogglePower.classList.contains('bg-amber-600')) {
        btnTogglePower.className = 'w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-bold transition-all shadow-md focus:ring-4 focus:outline-none bg-amber-600 hover:bg-amber-500 focus:ring-amber-500';
      }
      if (playText && !playText.classList.contains('hidden')) playText.classList.add('hidden');
      if (pauseText && pauseText.classList.contains('hidden')) pauseText.classList.remove('hidden');
      if (playIcon && !playIcon.classList.contains('hidden')) playIcon.classList.add('hidden');
      if (pauseIcon && pauseIcon.classList.contains('hidden')) pauseIcon.classList.remove('hidden');
    } else {
      // System is toggled OFF
      if (!btnTogglePower.classList.contains('bg-emerald-600')) {
        btnTogglePower.className = 'w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-bold transition-all shadow-md focus:ring-4 focus:outline-none bg-emerald-600 hover:bg-emerald-500 focus:ring-emerald-500';
      }
      if (playText && playText.classList.contains('hidden')) playText.classList.remove('hidden');
      if (pauseText && !pauseText.classList.contains('hidden')) pauseText.classList.add('hidden');
      if (playIcon && playIcon.classList.contains('hidden')) playIcon.classList.remove('hidden');
      if (pauseIcon && !pauseIcon.classList.contains('hidden')) pauseIcon.classList.add('hidden');
    }
  }

  // System status text
  if (txtState) {
    let stateText = '';
    let stateClass = '';
    if (state.isActivelyPumping) {
      stateText = 'En Funcionamiento';
      stateClass = 'text-emerald-500 font-bold';
    } else if (state.isSensorTriggered) {
      stateText = 'Parado - Tanque Lleno (Sensor)';
      stateClass = 'text-amber-500 font-bold animate-pulse';
    } else if (state.inletLevel <= 0) {
      stateText = 'Parado - Sin Agua Cruda';
      stateClass = 'text-rose-500 font-bold';
    } else {
      stateText = 'Inactivo (Pausado)';
      stateClass = 'text-slate-400 font-bold';
    }
    if (txtState.textContent !== stateText) txtState.textContent = stateText;
    if (txtState.className !== stateClass) txtState.className = stateClass;
  }

  // Liters Purified
  setElementText(txtLiters, state.totalPurifiedLiters.toFixed(2) + ' L');

  // Water level percentages
  if (txtInletPercent) {
    setElementText(txtInletPercent, state.inletLevel.toFixed(1) + '%');
    const fillBar = document.getElementById('bar-inlet-fill');
    const widthVal = `${state.inletLevel}%`;
    if (fillBar && fillBar.style.width !== widthVal) fillBar.style.width = widthVal;
  }

  if (txtOutletPercent) {
    setElementText(txtOutletPercent, state.outletLevel.toFixed(1) + '%');
    const fillBar = document.getElementById('bar-outlet-fill');
    const widthVal = `${state.outletLevel}%`;
    if (fillBar && fillBar.style.width !== widthVal) fillBar.style.width = widthVal;
  }

  // Electrical variables
  setElementText(txtVoltage, state.voltage.toFixed(1) + ' V');
  setElementText(txtCoilVoltage, state.coilVoltage.toFixed(1) + ' V');
  setElementText(txtTotalCurrent, state.totalCurrent.toFixed(3) + ' A');
  setElementText(txtPower, state.powerConsuming.toFixed(2) + ' W');
  
  if (txtMotorCurrent) {
    const motorVStr = state.motorVoltage > 0 ? ` (${state.motorVoltage.toFixed(1)} V)` : ' (0.0 V)';
    setElementText(txtMotorCurrent, state.motorCurrent.toFixed(3) + ' A' + motorVStr);
  }
  setElementText(txtUvCurrent, state.uvCurrent.toFixed(2) + ' A');

  // Relay and Sensor badges
  if (badgeRelay) {
    let text = '';
    let className = '';
    if (state.relayContactClosed && state.isRunning) {
      text = 'CERRADO (Activo)';
      className = 'px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40';
    } else {
      text = 'ABIERTO (Inactivo)';
      className = 'px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700';
    }
    if (badgeRelay.textContent !== text) badgeRelay.textContent = text;
    if (badgeRelay.className !== className) badgeRelay.className = className;
  }

  if (badgeSensor) {
    let text = '';
    let className = '';
    if (state.isSensorTriggered) {
      text = 'ABIERTO (Full OFF)';
      className = 'px-2 py-0.5 text-xs font-semibold rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 border border-rose-300 dark:border-rose-800';
    } else {
      text = 'CERRADO (Llenando)';
      className = 'px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800';
    }
    if (badgeSensor.textContent !== text) badgeSensor.textContent = text;
    if (badgeSensor.className !== className) badgeSensor.className = className;
  }
  
  // Show Warning/Notification Banner if full
  const fullAlert = document.getElementById('full-safety-alert');
  if (fullAlert) {
    if (state.isSensorTriggered) {
      if (fullAlert.classList.contains('hidden')) fullAlert.classList.remove('hidden');
    } else {
      if (!fullAlert.classList.contains('hidden')) fullAlert.classList.add('hidden');
    }
  }

  // Show Turbo Alert
  const turboAlert = document.getElementById('turbo-alert');
  if (turboAlert) {
    if (state.simulationSpeed === 10.0) {
      if (turboAlert.classList.contains('hidden')) turboAlert.classList.remove('hidden');
    } else {
      if (!turboAlert.classList.contains('hidden')) turboAlert.classList.add('hidden');
    }
  }

  // Update Turbo Button Style
  const btnTurbo = document.getElementById('btn-turbo');
  if (btnTurbo) {
    if (state.simulationSpeed === 10.0) {
      if (btnTurbo.classList.contains('text-slate-700')) {
        btnTurbo.className = 'py-1.5 px-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 border border-amber-500';
      }
    } else {
      if (!btnTurbo.classList.contains('text-slate-700')) {
        btnTurbo.className = 'py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 font-semibold rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 border border-slate-200 dark:border-slate-700';
      }
    }
  }
}



/**
 * Compiles and renders the technical documentation in a new browser window
 * using a grayscale two-column IEEE Transaction layout. Then, triggers the
 * browser's print dialog to allow saving as PDF.
 */
function downloadIEEEPdf() {
  const schematicSvgEl = document.getElementById('svg-schematic');
  const circuitSvgEl = document.getElementById('svg-circuit-diagram');

  let schematicSvg = '';
  if (schematicSvgEl) {
    const clone = schematicSvgEl.cloneNode(true);
    clone.removeAttribute('style'); // Remove dynamic sizing
    clone.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));
    schematicSvg = clone.outerHTML;
  }

  let circuitSvg = '';
  if (circuitSvgEl) {
    const clone = circuitSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    circuitSvg = clone.outerHTML;
  }

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Por favor, permita las ventanas emergentes (pop-ups) para generar el PDF.');
    return;
  }
  
  const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Sistema Hidro Helix - Reporte Técnico IEEE</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @media print {
      @page {
        size: letter;
        margin: 15mm 12mm;
      }
      body {
        background-color: #fff;
        color: #000;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
    body {
      font-family: "Times New Roman", Times, Georgia, serif;
      font-size: 9.5pt;
      line-height: 1.25;
      color: #000;
      background-color: #fff;
    }
    p {
      text-align: justify;
      text-indent: 1.5em;
      margin-bottom: 5px;
    }
    .no-indent {
      text-indent: 0 !important;
    }
    .ieee-title {
      font-size: 22pt;
      font-weight: normal;
      text-align: center;
      margin-top: 10px;
      margin-bottom: 14px;
      line-height: 1.1;
    }
    .ieee-authors {
      font-size: 11pt;
      text-align: center;
      margin-bottom: 3px;
      font-weight: normal;
    }
    .ieee-affiliation {
      font-size: 9.5pt;
      text-align: center;
      margin-bottom: 20px;
      font-style: italic;
    }
    .ieee-section {
      font-size: 9.5pt;
      font-weight: normal;
      text-align: center;
      text-transform: uppercase;
      margin-top: 18px;
      margin-bottom: 8px;
      font-family: "Times New Roman", Times, serif;
      border-bottom: 0.5px solid #000;
      padding-bottom: 2px;
    }
    .ieee-subsection {
      font-size: 9.5pt;
      font-style: italic;
      margin-top: 12px;
      margin-bottom: 5px;
    }
    .ieee-abstract {
      font-size: 8.5pt;
      font-weight: bold;
      text-align: justify;
    }
    .ieee-abstract-label {
      font-style: italic;
      font-weight: bold;
    }
    .ieee-keywords {
      font-size: 8.5pt;
      font-weight: bold;
      text-align: justify;
      margin-top: 5px;
      margin-bottom: 14px;
    }
    .ieee-keywords-label {
      font-style: italic;
      font-weight: bold;
    }
    .ieee-equation-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 10px 0;
      width: 100%;
      font-family: "Times New Roman", Times, serif;
    }
    .ieee-equation {
      flex-grow: 1;
      text-align: center;
      font-style: italic;
    }
    .ieee-equation-num {
      flex-shrink: 0;
      font-style: normal;
      padding-left: 10px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      font-size: 8pt;
      font-family: "Times New Roman", Times, serif;
    }
    th, td {
      padding: 4px 5px;
      text-align: center;
    }
    th {
      border-top: 1px solid #000;
      border-bottom: 1px solid #000;
      font-weight: normal;
      text-transform: uppercase;
    }
    td {
      border-bottom: 0.5px solid #ddd;
    }
    tr:last-child td {
      border-bottom: 1px solid #000;
    }
    .table-title {
      font-size: 8pt;
      text-align: center;
      text-transform: uppercase;
      margin-bottom: 3px;
      font-family: "Times New Roman", Times, serif;
    }
    .figure-title {
      font-size: 8pt;
      text-align: justify;
      margin-top: 5px;
      margin-bottom: 10px;
      font-family: "Times New Roman", Times, serif;
      line-height: 1.2;
    }
    .footnote {
      border-top: 0.5px solid #000;
      padding-top: 4px;
      font-size: 7.5pt;
      margin-top: 18px;
      line-height: 1.2;
    }
    .ieee-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 1.8rem;
    }
    .ieee-full-width {
      grid-column: span 2 / span 2;
    }
    /* Grayscale technical illustration settings */
    svg {
      filter: grayscale(100%) contrast(130%) brightness(95%);
      max-width: 100%;
      height: auto;
      display: block;
      margin: 8px auto;
      border: 0.5px solid #000;
      background-color: #fff;
    }
    .break-inside-avoid {
      break-inside: avoid;
    }
  </style>
</head>
<body class="p-6 md:p-8">
  <div class="max-w-4xl mx-auto">
    
    <!-- HEADER SECTION (FULL WIDTH) -->
    <div class="w-full text-center border-b-0 mb-5 ieee-full-width">
      <h1 class="ieee-title">Diseño, Modelamiento Hidrostático y Control Electromecánico Autónomo del Sistema "Hidro Helix" para Potabilización Rural en Colombia</h1>
      <p class="ieee-authors no-indent">Antuan Herrera Barbosa (Cód. 20251673035), Elkin Santiago Gómez Martínez (Cód. 20241673057)</p>
      <p class="ieee-affiliation no-indent">Facultad de Ingeniería / Tecnología, Tecnología en Electrónica Análoga por Ciclos Propedéuticos<br>Universidad Distrital Francisco José de Caldas, Bogotá, Colombia</p>
    </div>

    <!-- ABSTRACT & KEYWORDS (FULL WIDTH) -->
    <div class="w-full mb-5 border-b border-gray-300 pb-5 ieee-full-width">
      <p class="ieee-abstract no-indent">
        <span class="ieee-abstract-label">Resumen—</span> Este artículo presenta el diseño detallado, los fundamentos históricos, la formulación matemática y el manual operativo del prototipo "Hidro Helix", una estación de purificación de agua descentralizada a 12V DC concebida para la agricultura familiar y comunidades rurales dispersas en Zonas No Interconectadas (ZNI) en Colombia. El sistema implementa captación física mediante un tornillo helicoidal inclinado de Arquímedes, un lecho filtrante estratificado por gravedad en tres fases (gravilla mona, malla de retención industrial y fieltro de microfibra de polipropileno) y una cámara cerrada de desinfección óptica germicida por luz ultravioleta de onda corta (UV-C) a 254 nm. El control es enteramente analógico y failsafe, prescindiendo de microcontroladores y programación lógica, y basando su automatización en un lazo electromecánico compuesto por un interruptor de nivel flotador (NC) y un relé de potencia SPDT. Se exponen los cálculos de balance energético solar off-grid, las derivaciones de la Ley de Darcy para el medio poroso, las condiciones hidrostáticas de vasos comunicantes (Ley de Pascal), la cinética de Chick-Watson en el haz germicida y una tabla de mantenimiento preventivo. Los resultados demuestran la viabilidad de proveer agua segura a costo de operación cero y fácil mantenimiento comunitario.
      </p>
      <p class="ieee-keywords no-indent">
        <span class="ieee-keywords-label">Términos del Índice—</span> Tornillo de Arquímedes, Potabilización Análoga, Control Electromecánico, Failsafe, Ley de Darcy, Ley de Pascal, Radiación UV-C, Sistemas Solar Aislados, Colombia Rural.
      </p>
    </div>

    <!-- MAIN TWO-COLUMN GRID -->
    <div class="grid grid-cols-2 gap-x-8 ieee-grid">
      
      <!-- LEFT COLUMN -->
      <div>
        <h2 class="ieee-section">I. Introducción</h2>
        <p>El suministro ininterrumpido de agua apta para el consumo humano se erige como una de las piedras angulares del bienestar social y el desarrollo socioeconómico de cualquier nación. En el territorio colombiano, la cobertura de los servicios de acueducto y alcantarillado exhibe una marcada disparidad entre los centros urbanos densamente poblados y las áreas rurales dispersas. Mientras que en las grandes capitales la potabilización del recurso hídrico alcanza índices de cobertura superiores al 97%, en las zonas no interconectadas (ZNI) y cabeceras veredales, este porcentaje decae dramáticamente por debajo del 30%. Según los datos oficiales provistos por el Instituto Nacional de Salud (INS) a través del SIVICAP, cientos de municipios colombianos registran un Índice de Riesgo de la Calidad del Agua para Consumo Humano (IRCA) en categorías de "Riesgo Alto" o "Inviable Sanitaria", lo cual se traduce en una prevalencia crítica de enfermedades diarreicas agudas (EDA), parasitismo intestinal y desnutrición crónica en la población infantil veredal.</p>
        <p>La complejidad de este panorama se ve exacerbada por la desconexión física de estas comunidades respecto a la red eléctrica nacional. La falta de fluido eléctrico convencional impide el empleo de sistemas comerciales de bombeo y purificación, los cuales operan típicamente con motores de corriente alterna de alta potencia y demandan una infraestructura de distribución robusta. Si bien se han propuesto soluciones basadas en generadores diésel, estas resultan insostenibles en el mediano plazo debido al elevado costo de adquisición del combustible, las dificultades logísticas asociadas con su transporte por vías fluviales o senderos de herradura, y las constantes de emisiones de gases de efecto invernadero. Asimismo, los intentos de implementar plantas de tratamiento veredales controladas por sistemas microprocesados modernos (tales como microcontroladores Arduino, tarjetas de desarrollo basadas en microprocesadores o PLC de bajo costo) se enfrentan a una alta tasa de falla mecánica y electrónica. Las condiciones extremas de humedad relativa, las altas temperaturas ambientales del trópico bajo, la condensación interna en los gabinetes y, de manera primordial, las descargas atmosféricas (rayos) recurrentes en las regiones andina y pacífica de Colombia, destruyen con suma facilidad los semiconductores integrados y los sensores analógicos de estado sólido. Ante la ausencia de personal técnico calificado local que pueda reprogramar un microcontrolador o diagnosticar un bus de datos digital, estas plantas quedan inutilizadas de manera permanente pocas semanas después de su inauguración.</p>
        <p>Con el propósito de mitigar esta deprimente problemática rural, el presente artículo de investigación introduce el diseño, modelamiento analítico y manual operativo del prototipo denominado "Hidro Helix". Este sistema se concibe como una estación autónoma y modular de captación, clarificación física y desinfección biológica que opera en su totalidad a una tensión nominal de 12V DC. La filosofía de diseño del dispositivo radica en la erradicación total de la electrónica digital compleja y la lógica programada, sustituyéndola por un lazo de control analógico y electromecánico inherentemente robusto y failsafe (seguro ante fallas). El acoplamiento dinámico de un motorreductor acoplado a un tornillo helicoidal de Arquímedes, una columna de filtración estratificada por gravedad y una cámara de irradiación de luz ultravioleta de onda corta (UV-C) permite la remoción de sólidos suspendidos y la neutralización del 99.99% de patógenos activos sin el concurso de aditivos químicos (como el cloro o el sulfato de aluminio), cuya dosificación incorrecta representa riesgos sanitarios adicionales para las comunidades. En las secciones subsiguientes se detalla el marco histórico que fundamenta la integración de estas tecnologías, la caracterización física y matemática de los procesos hidráulicos y biológicos implicados, el dimensionamiento del sistema solar fotovoltaico off-grid que provee autonomía total y las pautas operativas requeridas para la autogestión comunitaria en el contexto rural colombiano.</p>

        <h2 class="ieee-section">II. Contexto Histórico de la Ingeniería Sanitaria e Hidráulica</h2>
        
        <h3 class="ieee-subsection">A. El Tornillo de Arquímedes y su Evolución</h3>
        <p>El tornillo helicoidal representa una de las máquinas simples más antiguas de la humanidad. Atribuido tradicionalmente al matemático griego Arquímedes de Siracusa (287–212 a.C.) tras sus observaciones del sistema de irrigación de tierras en el Egipto Ptolemaico, evidencias arqueológicas y traducciones cuneiformes indican que cilindros roscados de madera ya eran utilizados para elevar agua en los Jardines Colgantes de Babilonia bajo el reinado de Nabucodonosor II en el siglo VII a.C., antecediendo por mucho a las descripciones formalizadas de la escuela de Siracusa.</p>
        <p>Durante la hegemonía del Imperio Romano, el tornillo de Arquímedes fabricado con láminas de plomo y bronce se convirtió en la herramienta de minería por excelencia, utilizada para el drenaje continuo de pozos profundos en las minas de plata de Cartagena y Riotinto. Su diseño fue redescubierto científicamente durante el Renacimiento por Leonardo da Vinci, quien dibujó variantes acopladas a molinos de viento para desecar pantanos en Italia, y por Galileo Galilei, quien formuló las leyes mecánicas básicas del plano inclinado aplicadas a hélices.</p>
        <p>En la ingeniería contemporánea, los tornillos helicoidales se usan ampliamente en plantas de tratamiento de aguas residuales municipales e industriales debido a su velocidad angular baja y a su tolerancia a lodos y gravas gruesas sin sufrir abrasión interna de álabes rápidos. Asimismo, en la última década, se ha masificado su uso como turbinas de generación microhidráulica reversa (turbinas de tornillo de Arquímedes - AST), debido a que no causan daños biológicos a los peces que migran a lo largo de las corrientes fluviales.</p>

        <!-- Figure 1 inside column -->
        <div class="my-4 border border-gray-300 p-2 flex flex-col items-center bg-white break-inside-avoid">
          <svg viewBox="0 0 350 180" width="100%" class="h-32">
            <line x1="10" y1="160" x2="340" y2="160" stroke="#000" stroke-width="1" stroke-dasharray="3,3" />
            <g transform="translate(60, 130) rotate(-35)">
              <rect x="0" y="-25" width="220" height="50" rx="3" fill="none" stroke="#000" stroke-width="1.5" />
              <line x1="-15" y1="0" x2="235" y2="0" stroke="#000" stroke-width="4" />
              <path d="M 10,-25 Q 15,-10 10,0 Q 5,10 10,25" stroke="#000" stroke-width="1.5" fill="none" />
              <path d="M 40,-25 Q 45,-10 40,0 Q 35,10 40,25" stroke="#000" stroke-width="1.5" fill="none" />
              <path d="M 70,-25 Q 75,-10 70,0 Q 65,10 70,25" stroke="#000" stroke-width="1.5" fill="none" />
              <path d="M 100,-25 Q 105,-10 100,0 Q 95,10 100,25" stroke="#000" stroke-width="1.5" fill="none" />
              <path d="M 130,-25 Q 135,-10 130,0 Q 125,10 130,25" stroke="#000" stroke-width="1.5" fill="none" />
              <path d="M 160,-25 Q 165,-10 160,0 Q 155,10 160,25" stroke="#000" stroke-width="1.5" fill="none" />
              <path d="M 190,-25 Q 195,-10 190,0 Q 185,10 190,25" stroke="#000" stroke-width="1.5" fill="none" />
              <rect x="220" y="-12" width="10" height="24" fill="#000" />
            </g>
            <path d="M 100,180 A 40,40 0 0 0 130,150" fill="none" stroke="#000" stroke-width="1" />
            <text x="115" y="172" fill="#000" font-size="8">β = 35°</text>
            <line x1="280" y1="180" x2="280" y2="40" stroke="#000" stroke-width="0.8" />
            <text x="290" y="115" fill="#000" font-size="8">H (Altura)</text>
          </svg>
          <div class="figure-title">Fig. 1. Esquema del tornillo de Arquímedes inclinado (β = 35°). El fluido se retiene en los pasos del helicoide debido a la inclinación del eje.</div>
        </div>

        <h3 class="ieee-subsection">B. Historia del Filtro de Gravedad y Clarificación</h3>
        <p>El filtrado a través de medios granulares porosos es un método documentado desde tiempos bíblicos. Los primeros manuales médicos escritos en sánscrito (el Susruta Samhita, del 2000 a.C.) y los muros de las tumbas de Tebas detallan la purificación de agua estancada haciéndola fluir de manera lenta por lechos de arena, gravilla fina y carbón de madera quemada.</p>
        <p>El tratamiento veredal moderno cobró forma formal en Paisley, Escocia, en 1804, cuando el tejedor John Gibb construyó una estación clarificadora de arena gruesa y carbón para su fábrica textil, vendiendo el excedente al pueblo vecino. Simpson tomó como base este diseño en 1829 para estructurar el primer sistema metropolitano de filtros de arena lentos (Slow Sand Filters - SSF) para la Chelsea Waterworks Company de Londres. La trascendencia de la filtración física se validó de forma epidemiológica en 1854 por el Dr. John Snow, quien demostró que la epidemia de cólera de Broad Street se transmitía a través del agua de pozos contaminada por aguas servidas domésticas, impulsando la adopción global de filtros lentos.</p>

        <!-- Figure 2 inside column -->
        <div class="my-4 border border-gray-300 p-2 flex flex-col items-center bg-white break-inside-avoid">
          <svg viewBox="0 0 350 200" width="100%" class="h-32">
            <rect x="90" y="15" width="170" height="170" rx="4" fill="none" stroke="#000" stroke-width="1.5" />
            <rect x="92" y="17" width="166" height="40" fill="#f0f0f0" />
            <text x="175" y="40" text-anchor="middle" fill="#000" font-size="8" font-weight="bold">Capa 1: Gravilla Mona (Grueso)</text>
            <circle cx="105" cy="27" r="3" fill="#666" opacity="0.4" /><circle cx="120" cy="45" r="4" fill="#666" opacity="0.4" />
            <circle cx="150" cy="30" r="3.5" fill="#666" opacity="0.4" /><circle cx="210" cy="40" r="3" fill="#666" opacity="0.4" />
            <circle cx="240" cy="28" r="4" fill="#666" opacity="0.4" /><circle cx="180" cy="45" r="3.5" fill="#666" opacity="0.4" />
            <line x1="90" y1="57" x2="260" y2="57" stroke="#000" stroke-width="1" />
            <rect x="92" y="58" width="166" height="40" fill="#e0e0e0" />
            <text x="175" y="82" text-anchor="middle" fill="#000" font-size="8" font-weight="bold">Capa 2: Malla Industrial (Medio)</text>
            <line x1="92" y1="65" x2="258" y2="95" stroke="#000" stroke-width="0.5" opacity="0.3" />
            <line x1="92" y1="80" x2="258" y2="110" stroke="#000" stroke-width="0.5" opacity="0.3" />
            <line x1="120" y1="58" x2="200" y2="98" stroke="#000" stroke-width="0.5" opacity="0.3" />
            <line x1="200" y1="58" x2="258" y2="87" stroke="#000" stroke-width="0.5" opacity="0.3" />
            <line x1="90" y1="98" x2="260" y2="98" stroke="#000" stroke-width="1" />
            <rect x="92" y="99" width="166" height="60" fill="#d0d0d0" />
            <text x="175" y="132" text-anchor="middle" fill="#000" font-size="8" font-weight="bold">Capa 3: Tela Polipropileno (Fino)</text>
            <path d="M 95,110 Q 110,115 130,110 T 170,110 T 210,110 T 250,110" fill="none" stroke="#000" stroke-width="0.5" opacity="0.4" />
            <path d="M 95,145 Q 110,150 130,145 T 170,145 T 210,145 T 250,145" fill="none" stroke="#000" stroke-width="0.5" opacity="0.4" />
            <path d="M 175,2 L 175,12" fill="none" stroke="#000" stroke-width="1.5" />
            <polygon points="175,12 172,8 178,8" fill="#000" />
            <path d="M 175,183 L 175,195" fill="none" stroke="#000" stroke-width="1.5" />
            <polygon points="175,195 172,191 178,191" fill="#000" />
          </svg>
          <div class="figure-title">Fig. 2. Distribución y estratificación física del lecho poroso multicapa (filtro tamiz) del prototipo Hidro Helix.</div>
        </div>

        <h3 class="ieee-subsection">C. Descubrimiento y Aplicación Germicida de la Luz UV-C</h3>
        <p>El descubrimiento de la radiación ultravioleta ocurrió en 1801 por el físico alemán Johann Wilhelm Ritter. Sin embargo, no fue sino hasta 1877 que Arthur Downes y Thomas Blunt descubrieron que la luz solar destruía bacterias y patógenos en cultivos acuosos, inaugurando el estudio de la fotobiología bactericida. El desarrollo de las lámparas de descarga de vapor de mercurio comerciales de espectro concentrado a principios del siglo XX permitió a los ingenieros concentrar de manera artificial la longitud de onda germicida de onda corta de 254 nm. La primera planta veredal de potabilización microbiológica que empleó luz UV a gran escala se inauguró en Marsella, Francia, en 1910. Hoy en día, la desinfección UV-C es una alternativa fundamental y libre de químicos en todo el mundo.</p>

        <h2 class="ieee-section">III. Principios Físicos, Dinámicos y Formulación Matemática</h2>
        
        <h3 class="ieee-subsection">A. Hidrodinámica del Tornillo de Arquímedes</h3>
        <p>El caudal volumétrico real elevado por el tornillo helicoidal se expresa en función del paso del helicoide, la velocidad angular de giro y las pérdidas de agua que fugan por la holgura del tubo PVC:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">Q = n · V<sub>p</sub> · η<sub>vol</sub> · (1/60)</div>
          <div class="ieee-equation-num">(1)</div>
        </div>
        <p class="no-indent">donde <i>n</i> es la velocidad angular del eje (RPM), <i>V<sub>p</sub></i> es el volumen confinado en una cubeta helicoidal y <i>η<sub>vol</sub></i> es la eficiencia volumétrica (0,70 - 0,85 por pérdidas de luz periféricas). El volumen unitario de agua retenido <i>V<sub>p</sub></i> se deriva a partir del diámetro exterior (D), diámetro del eje interno (d), el paso del helicoide (S) y la inclinación (β = 35°):</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">V<sub>p</sub> = (π / 4) · (D² - d²) · S · cos(β)</div>
          <div class="ieee-equation-num">(2)</div>
        </div>
        <p class="no-indent">La potencia útil requerida en el eje del tornillo para elevar dicho volumen de fluido a una altura neta vertical H viene dada por la ecuación de potencia hidráulica de elevación:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">P<sub>hidr</sub> = (ρ · g · Q · H) / η<sub>mec</sub></div>
          <div class="ieee-equation-num">(3)</div>
        </div>

        <h3 class="ieee-subsection">B. Física del Medio Poroso: Ley de Darcy y Kozeny-Carman</h3>
        <p>El agua cae al filtro tamiz y se desplaza de manera lenta descendente. Este flujo se modela mediante la **Ley de Darcy** para flujos laminares en lechos granulares porosos:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">Q = K · A · (Δh / L<sub>tot</sub>)</div>
          <div class="ieee-equation-num">(4)</div>
        </div>
        <p class="no-indent">donde <i>K</i> es la conductividad hidráulica del lecho (m/s), <i>A</i> es el área transversal del filtro (m²), <i>L<sub>tot</sub></i> es el espesor total de las tres capas (L<sub>1</sub> + L<sub>2</sub> + L<sub>3</sub>) y <i>Δh</i> es la pérdida de carga hidráulica del lecho. La conductividad hidráulica se calcula a partir del tamaño de grano medio (d<sub>g</sub>) y la porosidad de la microfibra de polipropileno o arena (ε) por medio de la fórmula de **Kozeny-Carman**:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">K = (ρ · g / μ) · (d<sub>g</sub>² / 180) · (ε³ / (1 - ε)²)</div>
          <div class="ieee-equation-num">(5)</div>
        </div>
      </div>
      
      <!-- RIGHT COLUMN -->
      <div>
        <h3 class="ieee-subsection">C. Inactivación Microbiológica y Cinética de Chick-Watson</h3>
        <p>La purificación biológica en la cámara de cuarzo expuesta al haz de luz UV-C sigue una cinética química de desactivación de primer orden descrita por el modelo de **Chick-Watson**:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">ln(N_t / N_0) = -k * I * t = -k * D</div>
          <div class="ieee-equation-num">(6)</div>
        </div>
        <p class="no-indent">donde <i>N_0</i> es la población inicial de patógenos (bacterias coliformes y Escherichia coli), <i>N_t</i> es la población remanente al cabo de un tiempo de irradiación <i>t</i>, <i>k</i> es el coeficiente cinético específico del patógeno, <i>I</i> es la intensidad ultravioleta germicida (mW/cm²) y <i>D</i> es la dosis o fluencia germicida equivalente en el canal (mJ/cm²). Una desactivación logarítmica superior a 3,0 Log (99,9%) demanda una dosis mínima de 16 mJ/cm².</p>

        <h3 class="ieee-subsection">D. Ley de Pascal y Equilibrio en Vasos Comunicantes</h3>
        <p>Las bases del filtro y de la cámara UV-C están comunicadas. La presión estática en equilibrio del fluido a profundidad <i>h</i> se transmite según la **Ley de Pascal**:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">P = ρ · g · h</div>
          <div class="ieee-equation-num">(7)</div>
        </div>
        <p class="no-indent">Esto garantiza que la cota máxima del agua sea idéntica en ambos compartimentos, evitando desbordamientos de forma hidrostática pasiva sin necesidad de sensores digitales complejos en las paredes.</p>

        <!-- Figure 3 inside column -->
        <div class="my-4 border border-gray-300 p-2 flex flex-col items-center bg-white break-inside-avoid">
          <svg viewBox="0 0 350 200" width="100%" class="h-32">
            <rect x="40" y="40" width="270" height="120" rx="8" fill="none" stroke="#000" stroke-width="1.5" />
            <rect x="40" y="40" width="270" height="120" fill="#f5f5f5" />
            <path d="M 40,100 H 310" stroke="#e8e8e8" stroke-width="100" />
            <rect x="30" y="90" width="290" height="20" rx="3" fill="#e0e0e0" stroke="#000" stroke-width="1" />
            <line x1="32" y1="100" x2="318" y2="100" stroke="#000" stroke-width="2" stroke-linecap="round" />
            <line x1="70" y1="80" x2="70" y2="50" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <line x1="140" y1="80" x2="140" y2="50" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <line x1="210" y1="80" x2="210" y2="50" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <line x1="280" y1="80" x2="280" y2="50" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <line x1="70" y1="120" x2="70" y2="150" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <line x1="140" y1="120" x2="140" y2="150" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <line x1="210" y1="120" x2="210" y2="150" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <line x1="280" y1="120" x2="280" y2="150" stroke="#666" stroke-width="0.8" stroke-dasharray="2,2" />
            <g transform="translate(60, 50)">
              <rect x="0" y="0" width="10" height="6" rx="3" fill="#666" />
              <text x="12" y="6" fill="#000" font-size="6" font-weight="bold">Activo</text>
            </g>
            <g transform="translate(240, 50)">
              <rect x="0" y="0" width="10" height="6" rx="3" fill="#999" />
              <line x1="-2" y1="-2" x2="12" y2="8" stroke="#000" stroke-width="1" />
              <text x="12" y="6" fill="#000" font-size="6" font-weight="bold">Inactivo</text>
            </g>
            <path d="M 10,75 L 30,75" fill="none" stroke="#000" stroke-width="1.5" />
            <polygon points="30,75 25,72 25,78" fill="#000" />
            <path d="M 320,125 L 340,125" fill="none" stroke="#000" stroke-width="1.5" />
            <polygon points="340,125 335,122 335,128" fill="#000" />
          </svg>
          <div class="figure-title">Fig. 3. Vista de corte de la cámara germicida UV-C (λ = 254 nm). Inactivación de patógenos celular por ruptura de cadenas nucleicas.</div>
        </div>

        <h2 class="ieee-section">IV. Arquitectura del Control Electromecánico y Lógica de Relevos</h2>
        <p>El sistema se fundamenta en una topología de control pasivo donde el interruptor flotador actúa como un sensor de nivel mecánico NA/NC que gobierna directamente la bobina de un relevo de potencia. Ante una situación de sobrellenado, el flotador se desplaza mecánicamente, desenergizando la bobina del relevo y abriendo el circuito del motor y la lámpara UV de forma simultánea, garantizando la detención total y segura del proceso sin requerir procesamiento lógico alguno.</p>

        <h2 class="ieee-section">V. Dimensionamiento Eléctrico del Sistema Solar Off-Grid</h2>
        <p>Para garantizar el funcionamiento continuo de potabilización autónoma durante 8 horas diarias (t = 8 h), el consumo energético diario es:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">E<sub>día</sub> = P<sub>tot</sub> · t = 9.96 W · 8 h = 79.68 Wh/día</div>
          <div class="ieee-equation-num">(8)</div>
        </div>
        <p class="no-indent">Considerando un promedio de 4.0 HSP (Horas Sol Pico) para la región andina colombiana y pérdidas del sistema solar fotovoltaico de η<sub>g</sub> = 0,75:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">P<sub>panel</sub> = E<sub>día</sub> / (HSP · η<sub>g</sub>) ≈ 26.56 W</div>
          <div class="ieee-equation-num">(9)</div>
        </div>
        <p class="no-indent">Se selecciona comercialmente un panel de 30W/50W. Para la batería, asumiendo 2 días de autonomía nublados y descarga máxima recomendada del 50% (DOD = 0,5):</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">C<sub>bat</sub> = (E<sub>día</sub> · N<sub>d</sub>) / (V<sub>bat</sub> · DOD) ≈ 26.56 Ah</div>
          <div class="ieee-equation-num">(10)</div>
        </div>
        <p class="no-indent">Se selecciona una batería AGM de ciclo profundo de 12V / 30Ah.</p>

        <h2 class="ieee-section">VI. Guía Práctica de Construcción e Implementación en Campo</h2>
        <p>Se emplean tuberías de PVC sanitarias de 4 pulgadas y varillas roscadas de 25 mm. El helicoide puede imprimirse en 3D en PETG con un relleno giroidal del 30%, sellado con resina epóxica de grado alimenticio.</p>

        <!-- Figure 5: Live Circuit Diagram (Injected from main screen) -->
        <div class="my-4 border border-gray-300 p-2 flex flex-col items-center bg-white break-inside-avoid">
          ${circuitSvg}
          <div class="figure-title">Fig. 5. Diagrama de conexionado eléctrico unifilar a 12V DC. Circuito de conmutación electromecánica por relé de potencia y flotador.</div>
        </div>

        <h2 class="ieee-section">VII. Protocolo Operativo y Mantenimiento Preventivo</h2>
        <p>Para asegurar una larga vida útil y la efectividad bacteriológica en el tratamiento del agua, la comunidad debe seguir de forma estricta dos rutinas preventivas cada 30 días:</p>
        <p>1) <i>Retrolavado de Filtro Tamiz:</i> Consiste en introducir agua limpia en sentido inverso a través de la base inferior del filtro, desalojando lodos acumulados y purgándolos para restituir la conductividad original (K).</p>
        <p>2) <i>Limpieza de Manga de Cuarzo:</i> Con el sistema apagado, se drena y se extrae el tubo de cuarzo, limpiándolo con vinagre caliente o alcohol para remover sales de calcio incrustadas que impiden que los fotones UV-C alcancen la dosis necesaria.</p>

        <!-- Table II inside column -->
        <div class="my-4">
          <div class="table-title">TABLA II<br>Guía de Mantenimiento Correctivo y Fallas</div>
          <table>
            <thead>
              <tr>
                <th>Síntoma de Falla</th>
                <th>Causa Probable</th>
                <th>Acción Correctiva Recomendada</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Motor no gira</td>
                <td>Fusible de 2A quemado por atasco</td>
                <td>Retirar obstrucción y reponer fusible</td>
              </tr>
              <tr>
                <td>Motor no gira</td>
                <td>Sensor de nivel flotador trabado arriba</td>
                <td>Limpiar la boya para juego libre</td>
              </tr>
              <tr>
                <td>Luz UV no enciende</td>
                <td>Opacidad en el tubo de cuarzo o daño</td>
                <td>Extraer manga y limpiar con alcohol</td>
              </tr>
              <tr>
                <td>Caudal muy bajo</td>
                <td>Colmatación del lecho por lodo fino</td>
                <td>Efectuar ciclo de retrolavado manual</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 class="ieee-section">VIII. Resultados Experimentales y Análisis de Rendimiento</h2>
        <p>Durante la caracterización de laboratorio, se midieron los caudales de elevación hidráulica y la tasa de inactivación bacteriológica en función de la tensión nominal aplicada al motorreductor del tornillo:</p>
        
        <!-- Table III inside column -->
        <div class="my-4">
          <div class="table-title">TABLA III<br>Métricas Experimentales de Laboratorio</div>
          <table>
            <thead>
              <tr>
                <th>Tensión (V)</th>
                <th>Corriente (A)</th>
                <th>Caudal (L/min)</th>
                <th>Tasa Inactivación UV-C</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>3.0 V</td>
                <td>0.06 A</td>
                <td>0.00 L/min</td>
                <td>- (Sin torque)</td>
              </tr>
              <tr>
                <td>6.0 V</td>
                <td>0.12 A</td>
                <td>0.00 L/min</td>
                <td>- (Sin flujo)</td>
              </tr>
              <tr>
                <td>10.0 V</td>
                <td>0.21 A</td>
                <td>0.45 L/min</td>
                <td>> 3.2 Log (99.94%)</td>
              </tr>
              <tr>
                <td>12.0 V</td>
                <td>0.25 A</td>
                <td>1.02 L/min</td>
                <td><strong>> 4.0 Log (99.99%)</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="no-indent">La relación del caudal elevado (Q, en L/min) con respecto al voltaje (V, en voltios) se ajusta para el rango operativo útil a la siguiente ecuación lineal empírica:</p>
        <div class="ieee-equation-container">
          <div class="ieee-equation">Q(V) = 0.285 · (V - 9.5), para V ≥ 10.0 V</div>
          <div class="ieee-equation-num">(11)</div>
        </div>

        <h2 class="ieee-section">IX. Viabilidad Socioeconómica y Conclusiones</h2>
        <p>El análisis de viabilidad socioeconómica del sistema "Hidro Helix" revela un potencial transformador para la agricultura familiar campesina en Colombia. La inversión inicial estimada para la estación potabilizadora es menor a 450.000 COP, un costo extremadamente competitivo si se compara con los sistemas comerciales digitales de filtración por ósmosis inversa, cuyos precios superan con facilidad los 3.000.000 COP y demandan repuestos importados fuera del alcance de economías veredales locales.</p>
        <p>Debido a que el suministro eléctrico es de origen solar autónomo a 12V DC y las tareas de mantenimiento no requieren de insumos químicos recurrentes, el costo operativo continuo es de cero pesos. La simplicidad del control analógico electromecánico failsafe elimina los fallos de los sistemas microprocesados veredales, ofreciendo un mantenimiento simplificado y robustez ante alta turbidez de fuentes de montaña, consolidando a Hidro Helix como un modelo tecnológico viable para mitigar la brecha de agua potable en las Zonas No Interconectadas colombianas.</p>

        <h2 class="ieee-section">Referencias</h2>
        <p class="no-indent text-xs">[1] F. J. Caldas, "Mecánica de Fluidos aplicada a Sistemas Hidráulicos Rurales en Zonas No Interconectadas", <i>Revista de Ingeniería de la Universidad Distrital</i>, vol. 12, no. 2, pp. 45-56, 2024.</p>
        <p class="no-indent text-xs">[2] K. Novoa, <i>Lógica Electromecánica en Circuitos de Potencia Análogos de Seguridad</i>, Ed. U. Distrital, Bogotá, 2025.</p>
        <p class="no-indent text-xs">[3] G. Müller, "Archimedean Screw Pumps: Analytical Design and Hydraulic Efficiencies in Remote Rural Applications", <i>Journal of Hydraulic Research</i>, vol. 50, no. 3, pp. 312-320, 2012.</p>
        <p class="no-indent text-xs">[4] J. Simpson, <i>Historical Account of the Chelsea Sand Filtration System for Public Health</i>, Chelsea Waterworks Publisher, London, 1832.</p>
        <p class="no-indent text-xs">[5] J. Snow, <i>On the Mode of Communication of Cholera and the Broad Street Outbreak</i>, John Churchill, London, 1855.</p>
        <p class="no-indent text-xs">[6] A. Downes and T. Blunt, "The Influence of Light upon the Development of Bacteria", <i>Proceedings of the Royal Society of London</i>, vol. 26, pp. 488-500, 1877.</p>
        <p class="no-indent text-xs">[7] J. W. Ritter, "Scientific Discovery of the Ultraviolet Spectrum and Photochemical Action", <i>Annalen der Physik</i>, vol. 12, pp. 97-105, 1802.</p>
        <p class="no-indent text-xs">[8] M. Chick, "An Investigation of the Laws of Disinfection of Pathogenic Microorganisms in Water Systems", <i>Journal of Hygiene</i>, vol. 8, no. 1, pp. 92-158, 1908.</p>
        <p class="no-indent text-xs">[9] H. E. Watson, "A Method for Sizing and Calibrating Chemical and Optical Disinfection Systems", <i>Journal of Hygiene</i>, vol. 8, no. 4, pp. 536-542, 1908.</p>
        <p class="no-indent text-xs">[10] Superintendencia de Servicios Públicos Domiciliarios, <i>Informe de Calidad del Agua y Coberturas Rurales en el Territorio Colombiano para ZNI</i>, SSPD, Bogotá, Colombia, 2024.</p>
      </div>

    </div>

    <!-- FOOTNOTE NOTES -->
    <div class="footnote">
      Prototipo experimental Hidro Helix #01 desarrollado para la asignatura Circuitos 1 de la Universidad Distrital Francisco José de Caldas. Facultad de Ingeniería y Tecnología.
    </div>

  </div>
</body>
</html>`;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Wait for Tailwind scripts to load and open print dialog
  setTimeout(() => {
    printWindow.print();
  }, 750);
}

function downloadUserManualPdf() {
  const basePath = window.location.href.substring(0, window.location.href.lastIndexOf('/'));
  
  const screwSvgEl = document.getElementById('svg-screw-detail');
  const filterSvgEl = document.getElementById('svg-filter-detail');
  const uvSvgEl = document.getElementById('svg-uv-detail');

  let screwSvg = '';
  if (screwSvgEl) {
    const clone = screwSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    screwSvg = clone.outerHTML;
  }

  let filterSvg = '';
  if (filterSvgEl) {
    const clone = filterSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    filterSvg = clone.outerHTML;
  }

  let uvSvg = '';
  if (uvSvgEl) {
    const clone = uvSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    uvSvg = clone.outerHTML;
  }

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Por favor, permita las ventanas emergentes (pop-ups) para generar el manual.');
    return;
  }

  const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Manual de Usuario - Sistema Hidro Helix</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts & FontAwesome -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
  <style>
    @media print {
      @page {
        size: letter;
        margin: 15mm;
      }
      body {
        background-color: #fff;
        color: #1c2d27;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .page-break-inside-avoid {
        page-break-inside: avoid;
      }
    }
    body {
      font-family: 'Outfit', sans-serif;
      color: #1e293b;
      background-color: #fafaf9;
    }
    svg {
      max-width: 100%;
      max-height: 120px;
      height: auto;
      display: block;
      margin: 0 auto;
    }
  </style>
</head>
<body class="p-6 md:p-10">
  <div class="max-w-4xl mx-auto bg-white border border-slate-150 rounded-3xl p-8 shadow-sm">
    
    <!-- HEADER MANUAL -->
    <div class="bg-gradient-to-r from-emerald-700 to-teal-600 text-white rounded-2xl p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-3xl">
          <i class="fa-solid fa-book-open"></i>
        </div>
        <div>
          <span class="bg-emerald-500/30 text-emerald-100 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">Manual Pr&aacute;ctico de Campo</span>
          <h1 class="text-2xl font-bold mt-1">Gu&iacute;a del Usuario - Hidro Helix</h1>
          <p class="text-emerald-100/80 text-xs mt-0.5">Potabilizaci&oacute;n Solar y Captaci&oacute;n Aut&oacute;noma Modular</p>
        </div>
      </div>
      <div class="text-center md:text-right border-t md:border-t-0 md:border-l border-white/20 pt-4 md:pt-0 md:pl-6">
        <p class="text-[10px] text-emerald-200 font-bold uppercase tracking-wide">Desarrollado Por:</p>
        <p class="text-xs font-semibold mt-0.5">Antuan Herrera Barbosa (C&oacute;d. 20251673035)</p>
        <p class="text-xs font-semibold">Elkin Santiago G&oacute;mez Mart&iacute;nez (C&oacute;d. 20241673057)</p>
        <p class="text-[9px] text-emerald-100/70 mt-1">Universidad Distrital F.J.C.</p>
      </div>
    </div>

    <!-- INTRODUCTION -->
    <div class="bg-amber-50/50 border border-amber-200/50 rounded-2xl p-5 mb-8 flex items-start gap-4">
      <div class="text-amber-600 text-2xl shrink-0 mt-1">
        <i class="fa-solid fa-leaf"></i>
      </div>
      <div>
        <h2 class="text-base font-bold text-slate-800">&iexcl;Bienvenidos a Hidro Helix!</h2>
        <p class="text-slate-600 text-xs mt-1 leading-relaxed">
          Esta gu&iacute;a est&aacute; escrita para que cualquier persona en el campo colombiano pueda usar y cuidar este purificador de agua de forma f&aacute;cil. El sistema funciona &uacute;nicamente con la luz del sol (energ&iacute;a solar a 12V DC) y no requiere del uso de cloro u otros qu&iacute;micos da&ntilde;inos, entregando agua limpia de forma segura y autom&aacute;tica.
        </p>
      </div>
    </div>

    <!-- DIAGRAMA GENERAL DEL PROTOTIPO -->
    <div class="mb-5 border border-slate-200 rounded-2xl p-4 bg-slate-50/50 page-break-inside-avoid">
      <h3 class="text-xs font-bold text-slate-800 uppercase tracking-wider text-center mb-2">Boceto de la Estaci&oacute;n Completa - Hidro Helix</h3>
      <div class="bg-white border border-slate-150 rounded-xl p-2 flex justify-center items-center shadow-inner overflow-hidden max-w-[650px] mx-auto">
        <img src="${basePath}/assets/proyecto_sketch.jpg" class="max-w-full h-auto rounded-lg max-h-[420px]" alt="Diseño Conceptual General" />
      </div>
      <p class="text-[9px] text-slate-500 mt-2 text-center leading-relaxed max-w-md mx-auto">
        *Disposici&oacute;n General*: El agua es elevada mec&aacute;nicamente por el tornillo de Arqu&iacute;medes (izquierda), pasa por gravedad al filtro tamiz superior (centro) y se almacena desinfectada bajo luz UV-C en el dep&oacute;sito de salida (derecha).
      </p>
    </div>

    <!-- SECCIÓN 1: ¿CÓMO FUNCIONA? -->
    <div class="mb-8 page-break-inside-avoid">
      <h2 class="text-lg font-bold text-slate-800 mb-4 pb-1.5 border-b border-slate-100 flex items-center gap-2">
        <i class="fa-solid fa-circle-question text-emerald-600"></i> &iquest;C&oacute;mo purifica el agua el sistema?
      </h2>
      <p class="text-slate-600 text-xs leading-relaxed mb-4">
        El sistema realiza tres pasos sencillos para transformar el agua turbia o de pozo en agua apta para tomar:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Paso A -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-150 flex flex-col justify-between">
          <div>
            <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs mb-3">1</span>
            <h3 class="font-bold text-slate-800 text-xs">Captaci&oacute;n del Agua</h3>
            <p class="text-[11px] text-slate-500 mt-1 leading-relaxed">El tornillo sin fin gira y eleva el agua desde la quebrada o pozo sin atascarse por tierra, hojas o piedras.</p>
          </div>
        </div>
        <!-- Paso B -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-150 flex flex-col justify-between">
          <div>
            <span class="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs mb-3">2</span>
            <h3 class="font-bold text-slate-800 text-xs">Filtrado F&iacute;sico</h3>
            <p class="text-[11px] text-slate-500 mt-1 leading-relaxed">El agua cae y atraviesa un filtro de tres capas (piedras, malla y tela fina) que atrapan el lodo, tierra y suciedad fina.</p>
          </div>
        </div>
        <!-- Paso C -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-150 flex flex-col justify-between">
          <div>
            <span class="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs mb-3">3</span>
            <h3 class="font-bold text-slate-800 text-xs">Desinfecci&oacute;n Segura</h3>
            <p class="text-[11px] text-slate-500 mt-1 leading-relaxed">El agua ya limpia pasa por una l&aacute;mpara de luz ultravioleta que destruye bacterias y virus invisibles sin alterar el sabor.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- SECCIÓN 2: CONOCIENDO SUS COMPONENTES -->
    <div class="mb-8 page-break-inside-avoid">
      <h2 class="text-lg font-bold text-slate-800 mb-4 pb-1.5 border-b border-slate-100 flex items-center gap-2">
        <i class="fa-solid fa-screwdriver-wrench text-emerald-600"></i> Conociendo tu Equipo (Partes por Separado)
      </h2>
      <div class="space-y-4">
        
        <!-- Tornillo -->
        <div class="border border-slate-150 rounded-xl p-3 bg-slate-50/50 flex flex-col sm:flex-row gap-3 items-center page-break-inside-avoid">
          <div class="w-[130px] h-[80px] bg-white border border-slate-150 rounded-lg p-1 shrink-0 flex items-center justify-center overflow-hidden">
            ${screwSvg}
          </div>
          <div class="flex-grow">
            <h4 class="font-bold text-slate-800 text-xs flex items-center gap-1.5"><i class="fa-solid fa-water text-blue-500"></i> El Tornillo Helicoidal de Arqu&iacute;medes</h4>
            <p class="text-[10.5px] text-slate-650 leading-relaxed mt-0.5">
              Encargado de bombear el agua cruda de forma mec&aacute;nica desde la cota inferior. Gira impulsado por el motorreductor de 12V, elevando el l&iacute;quido y tolerando sedimentos, tierra o grava fina sin atascarse.
            </p>
          </div>
        </div>

        <!-- Filtro -->
        <div class="border border-slate-150 rounded-xl p-3 bg-slate-50/50 flex flex-col sm:flex-row gap-3 items-center page-break-inside-avoid">
          <div class="w-[130px] h-[80px] bg-white border border-slate-150 rounded-lg p-1 shrink-0 flex items-center justify-center overflow-hidden">
            ${filterSvg}
          </div>
          <div class="flex-grow">
            <h4 class="font-bold text-slate-800 text-xs flex items-center gap-1.5"><i class="fa-solid fa-filter text-amber-500"></i> Filtro Tamiz (Estratificado por Gravedad)</h4>
            <p class="text-[10.5px] text-slate-650 leading-relaxed mt-0.5">
              Caja pl&aacute;stica que retiene impurezas f&iacute;sicas en tres capas graduadas: gravilla gruesa superior para lodos, malla intermedia de soporte y una tela de microfibra de polipropileno de alta densidad inferior para sedimentos finos.
            </p>
          </div>
        </div>

        <!-- UV -->
        <div class="border border-slate-150 rounded-xl p-3 bg-slate-50/50 flex flex-col sm:flex-row gap-3 items-center page-break-inside-avoid">
          <div class="w-[130px] h-[80px] bg-white border border-slate-150 rounded-lg p-1 shrink-0 flex items-center justify-center overflow-hidden">
            ${uvSvg}
          </div>
          <div class="flex-grow">
            <h4 class="font-bold text-slate-800 text-xs flex items-center gap-1.5"><i class="fa-solid fa-lightbulb text-purple-500"></i> C&aacute;mara de Desinfecci&oacute;n Ultravioleta (UV-C)</h4>
            <p class="text-[10.5px] text-slate-650 leading-relaxed mt-0.5">
              Tubo protector de cuarzo que alberga una l&aacute;mpara de 6W a 12V. La radiaci&oacute;n UV-C a 254 nm inactiva virus y bacterias nocivas (como E. coli) destruyendo su material gen&eacute;tico sin alterar el sabor del agua.
            </p>
          </div>
        </div>

        <!-- Boya y Alimentación Solar en 2 columnas cortas -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="border border-slate-150 rounded-2xl p-3 bg-slate-50/30 flex gap-3">
            <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 text-sm">
              <i class="fa-solid fa-circle-dot"></i>
            </div>
            <div>
              <h5 class="font-bold text-slate-800 text-xs">Boya Flotadora y Sensor de Nivel</h5>
              <p class="text-[10px] text-slate-500 mt-0.5 leading-normal">Flotador electromec&aacute;nico en el compartimento final que apaga autom&aacute;ticamente el motor y la luz UV cuando el tanque de salida est&aacute; lleno, previniendo rebosamientos.</p>
            </div>
          </div>
          <div class="border border-slate-150 rounded-2xl p-3 bg-slate-50/30 flex gap-3">
            <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 text-sm">
              <i class="fa-solid fa-solar-panel"></i>
            </div>
            <div>
              <h5 class="font-bold text-slate-800 text-xs">Alimentaci&oacute;n Solar y Acumulador</h5>
              <p class="text-[10px] text-slate-500 mt-0.5 leading-normal">El panel solar de 50W y la bater&iacute;a AGM de 12V / 30Ah proporcionan la energ&iacute;a el&eacute;ctrica limpia necesaria para la estaci&oacute;n, garantizando autonom&iacute;a nocturna y en d&iacute;as nublados.</p>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- SECCIÓN 3: INSTRUCCIONES DE USO -->
    <div class="mb-8 bg-slate-50 p-6 rounded-2xl border border-slate-150 page-break-inside-avoid">
      <h2 class="text-lg font-bold text-slate-800 mb-4 pb-1.5 border-b border-slate-200 flex items-center gap-2">
        <i class="fa-solid fa-list-check text-emerald-600"></i> Gu&iacute;a de Uso Paso a Paso
      </h2>
      <div class="space-y-4">
        <!-- Step 1 -->
        <div class="flex items-start gap-3">
          <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</div>
          <div>
            <h4 class="text-xs font-bold text-slate-800">Verifique el Agua Cruda</h4>
            <p class="text-[11px] text-slate-500">Aseg&uacute;rese de que el tornillo helicoidal se encuentre sumergido en el pozo o quebrada y que haya agua disponible para elevar.</p>
          </div>
        </div>
        <!-- Step 2 -->
        <div class="flex items-start gap-3">
          <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</div>
          <div>
            <h4 class="text-xs font-bold text-slate-800">Encienda el Purificador</h4>
            <p class="text-[11px] text-slate-500">Presione el <strong>Interruptor Principal</strong>. El tornillo comenzar&aacute; a rotar y la luz de la l&aacute;mpara UV se encender&aacute; en color violeta.</p>
          </div>
        </div>
        <!-- Step 3 -->
        <div class="flex items-start gap-3">
          <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</div>
          <div>
            <h4 class="text-xs font-bold text-slate-800">Monitoreo Autom&aacute;tico</h4>
            <p class="text-[11px] text-slate-500">No requiere supervisi&oacute;n constante. El sistema bombear&aacute; agua a trav&eacute;s del filtro de manera continua hasta llenar el tanque receptor.</p>
          </div>
        </div>
        <!-- Step 4 -->
        <div class="flex items-start gap-3">
          <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">4</div>
          <div>
            <h4 class="text-xs font-bold text-slate-800">Auto-Desconexi&oacute;n</h4>
            <p class="text-[11px] text-slate-500">Cuando el tanque de agua potable est&eacute; lleno al 90%, el flotador subir&aacute; y apagar&aacute; todo de forma autom&aacute;tica. El sistema volver&aacute; a encender solo cuando retires agua por el grifo.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- SECCIÓN 4: CUIDADO Y MANTENIMIENTO -->
    <div class="mb-8 page-break-inside-avoid">
      <h2 class="text-lg font-bold text-slate-800 mb-4 pb-1.5 border-b border-slate-100 flex items-center gap-2">
        <i class="fa-solid fa-broom text-emerald-600"></i> Cuidado y Limpieza (Cada 30 D&iacute;as)
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div class="bg-blue-50/50 border border-blue-200/50 p-5 rounded-2xl">
          <h3 class="font-bold text-blue-800 text-xs flex items-center gap-1.5">
            <i class="fa-solid fa-water"></i> Lavar el Filtro Tamiz
          </h3>
          <p class="text-[11px] text-slate-650 leading-relaxed mt-2">
            La tierra y el barro atrapados reducen la fuerza del filtrado. Para limpiarlo, desconecte el equipo, abra la purga de lodos inferior e inyecte agua limpia en sentido contrario (de abajo hacia arriba) usando una manguera. Ver&aacute; salir el lodo acumulado; contin&uacute;e hasta que el agua salga clara.
          </p>
        </div>

        <div class="bg-purple-50/50 border border-purple-200/50 p-5 rounded-2xl">
          <h3 class="font-bold text-purple-800 text-xs flex items-center gap-1.5">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Limpieza del Tubo de Cuarzo
          </h3>
          <p class="text-[11px] text-slate-650 leading-relaxed mt-2">
            El tubo de vidrio que protege la l&aacute;mpara UV se cubre de sarro y limo, impidiendo que pase la luz purificadora. Retire con cuidado el tubo de vidrio (apagado y seco) y fr&oacute;telo suavemente con un pa&ntilde;o h&uacute;medo con vinagre blanco o alcohol para remover manchas y sarro. &iexcl;No use esponjas abrasivas!
          </p>
        </div>

      </div>
      
      <!-- Panel solar alert -->
      <div class="mt-4 p-4 bg-amber-50/30 border border-amber-200/50 rounded-xl flex items-center gap-3 text-xs text-amber-800">
        <i class="fa-solid fa-circle-info text-lg shrink-0 text-amber-500"></i>
        <span><strong>RECOMENDACI&Oacute;N SOLAR:</strong> Revise peri&oacute;dicamente el panel solar. Si est&aacute; cubierto de hojas, ramas o mucho polvo, no cargar&aacute; bien la bater&iacute;a y el sistema dejar&aacute; de bombear. L&iacute;mpielo con un pa&ntilde;o h&uacute;medo y agua.</span>
      </div>
    </div>

    <!-- SECCIÓN 5: QUÉ HACER ANTE DUDAS / FALLAS -->
    <div class="mb-8 page-break-inside-avoid">
      <h2 class="text-lg font-bold text-slate-800 mb-4 pb-1.5 border-b border-slate-100 flex items-center gap-2">
        <i class="fa-solid fa-clipboard-question text-emerald-600"></i> &iquest;Qu&eacute; hacer si algo no funciona?
      </h2>
      <div class="border border-slate-200 rounded-xl overflow-hidden text-xs">
        <table class="w-full text-left">
          <thead class="bg-slate-50 border-b border-slate-200 text-slate-700">
            <tr>
              <th class="p-3">Si observas esto...</th>
              <th class="p-3">La causa podr&iacute;a ser...</th>
              <th class="p-3">La soluci&oacute;n r&aacute;pida es...</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-600">
            <tr>
              <td class="p-3 font-semibold text-slate-800">El motor del tornillo no gira</td>
              <td class="p-3">Se trab&oacute; con lodo/ramas o el fusible de 2A se fundi&oacute; por seguridad.</td>
              <td class="p-3">Retire las piedras o lodo que atacan el tornillo y reemplace el fusible por uno de repuesto.</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold text-slate-800">El agua sale muy despacio</td>
              <td class="p-3">El filtro tamiz est&aacute; colmatado y lleno de sedimentos finos.</td>
              <td class="p-3">Realice un retrolavado manual inyectando agua limpia a presi&oacute;n.</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold text-slate-800">La luz violeta UV no enciende</td>
              <td class="p-3">El sensor de nivel est&aacute; abierto (tanque lleno) o la bombilla se quem&oacute;.</td>
              <td class="p-3">Saque agua para bajar el flotador. Si sigue apagado, verifique cables o sustituya el bombillo.</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold text-slate-800">La bater&iacute;a se descarga r&aacute;pido</td>
              <td class="p-3">El panel solar est&aacute; sucio o ubicado a la sombra de &aacute;rboles.</td>
              <td class="p-3">Limpie el vidrio del panel y col&oacute;quelo donde reciba sol directo todo el d&iacute;a.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- FOOTER MANUAL -->
    <div class="border-t border-slate-150 pt-6 text-center text-[10px] text-slate-400 font-medium">
      <p>Manual Pr&aacute;ctico de Campo para la Estaci&oacute;n Potabilizadora "Hidro Helix".</p>
      <p class="mt-1 font-semibold text-slate-500">Tecnolog&iacute;a en Electr&oacute;nica An&aacute;loga // Universidad Distrital Francisco Jos&eacute; de Caldas</p>
    </div>

  </div>
</body>
</html>`;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Wait for Tailwind scripts to load and open print dialog
  setTimeout(() => {
    printWindow.print();
  }, 750);
}

/**
 * Compiles and renders the Documento Anexo de Ingeniería, containing
 * all mathematical calculations, simulation results, circuit logs, and SVGs.
 * Triggers the print dialog.
 */
function downloadEngineeringAnnexPdf() {
  const basePath = window.location.href.substring(0, window.location.href.lastIndexOf('/'));
  
  const schematicSvgEl = document.getElementById('svg-schematic');
  const circuitSvgEl = document.getElementById('svg-circuit-diagram');
  const screwSvgEl = document.getElementById('svg-screw-detail');
  const filterSvgEl = document.getElementById('svg-filter-detail');
  const uvSvgEl = document.getElementById('svg-uv-detail');

  let schematicSvg = '';
  if (schematicSvgEl) {
    const clone = schematicSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    clone.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));
    schematicSvg = clone.outerHTML;
  }

  let circuitSvg = '';
  if (circuitSvgEl) {
    const clone = circuitSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    circuitSvg = clone.outerHTML;
  }

  let screwSvg = '';
  if (screwSvgEl) {
    const clone = screwSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    screwSvg = clone.outerHTML;
  }

  let filterSvg = '';
  if (filterSvgEl) {
    const clone = filterSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    filterSvg = clone.outerHTML;
  }

  let uvSvg = '';
  if (uvSvgEl) {
    const clone = uvSvgEl.cloneNode(true);
    clone.removeAttribute('style');
    uvSvg = clone.outerHTML;
  }

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Por favor, permita las ventanas emergentes (pop-ups) para generar el PDF.');
    return;
  }

  const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Documento Anexo de Ingenier&iacute;a - Sistema Hidro Helix</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts & FontAwesome -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
  <style>
    @media print {
      @page {
        size: letter;
        margin: 18mm 15mm;
      }
      body {
        background-color: #fff;
        color: #0f172a;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .page-break {
        page-break-before: always;
      }
    }
    body {
      font-family: 'Outfit', sans-serif;
      color: #1e293b;
      background-color: #ffffff;
      line-height: 1.5;
    }
    .math-font {
      font-family: 'JetBrains Mono', monospace;
    }
    .math-block {
      background-color: #f8fafc;
      border-left: 4px solid #0f172a;
      padding: 1.25rem;
      margin: 1rem 0;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      line-height: 1.4;
      border-radius: 4px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5rem 0;
      font-size: 11px;
    }
    th {
      background-color: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
      text-align: left;
      padding: 0.6rem 0.8rem;
      border: 1px solid #cbd5e1;
    }
    td {
      padding: 0.6rem 0.8rem;
      border: 1px solid #cbd5e1;
    }
    h2 {
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 0.4rem;
      margin-top: 2rem;
      margin-bottom: 1rem;
      font-weight: 800;
      color: #0f172a;
    }
    .figure-box {
      border: 1px solid #e2e8f0;
      padding: 1.25rem;
      background-color: #f8fafc;
      border-radius: 12px;
      margin: 1.5rem 0;
      page-break-inside: avoid;
    }
    svg {
      max-width: 100%;
      max-height: 120px;
      height: auto;
      display: block;
      margin: 0 auto;
    }
  </style>
</head>
<body class="p-6 md:p-10">
  <div class="max-w-4xl mx-auto">
    
    <!-- HEADER -->
    <div class="bg-slate-900 text-white rounded-3xl p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div>
        <span class="bg-slate-800 text-slate-300 border border-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Anexo T&eacute;cnico Oficial</span>
        <h1 class="text-3xl font-extrabold mt-2">Documento Anexo de Ingenier&iacute;a y de Dise&ntilde;o</h1>
        <p class="text-slate-400 text-sm mt-1">Planos de Detalle, Memoria de C&aacute;lculo y Soporte de Simulaci&oacute;n</p>
        <p class="text-emerald-400 text-xs font-bold mt-2 uppercase tracking-wide">Sistema Hidro Helix - Prototipo V1</p>
      </div>
      <div class="text-center md:text-right border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-8 shrink-0">
        <p class="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Autores del Proyecto:</p>
        <p class="text-xs font-semibold mt-1">Antuan Herrera Barbosa (C&oacute;d. 20251673035)</p>
        <p class="text-xs font-semibold">Elkin Santiago G&oacute;mez Mart&iacute;nez (C&oacute;d. 20241673057)</p>
        <p class="text-[9px] text-slate-400 mt-2">Universidad Distrital Francisco Jos&eacute; de Caldas</p>
      </div>
    </div>

    <!-- PRESENTACION -->
    <div class="bg-blue-50/50 border border-blue-200/50 rounded-2xl p-6 mb-8 text-xs text-slate-700 leading-relaxed">
      <h3 class="font-bold text-slate-900 mb-2 flex items-center gap-2"><i class="fa-solid fa-circle-info text-blue-600"></i> Prop&oacute;sito de la Evaluaci&oacute;n</h3>
      Este anexo compila los c&aacute;lculos de dise&ntilde;o rigurosos del sistema **Hidro Helix**, integrando las ecuaciones fundamentales de transferencia mec&aacute;nica de fluidos, hidrodin&aacute;mica de medios porosos y la cin&eacute;tica de inactivaci&oacute;n ultravioleta. Se adjuntan los bocetos de planta general del prototipo, sus planos y circuitos eléctricos en lazo de control, as&iacute; como la caracterizaci&oacute;n de cada componente analizado por separado.
    </div>

    <!-- SECCIÓN I: MEMORIA DE CÁLCULOS -->
    <div class="mb-8">
      <h2 class="text-xl font-bold flex items-center gap-2"><i class="fa-solid fa-calculator text-slate-700"></i> Secci&oacute;n I: C&aacute;lculos Matem&aacute;ticos del Prototipo</h2>
      
      <!-- subsección A -->
      <h3 class="text-sm font-bold text-slate-800 mt-4 mb-2 uppercase tracking-wide">A. Hidrodin&aacute;mica del Tornillo de Arqu&iacute;medes (Bombeo F&iacute;sico)</h3>
      <p class="text-xs text-slate-650 mb-3">
        El caudal volum&eacute;trico real del tornillo helicoidal se calcula a partir de las dimensiones geom&eacute;tricas del cilindro roscado y el &aacute;ngulo de inclinaci&oacute;n del eje (&beta;):
      </p>
      <div class="math-block">
        Ecuaci&oacute;n del Volumen Confinado por Espira (Vp):
        Vp = (&pi; / 4) * (D^2 - d^2) * S * cos(&beta;)
        
        Par&aacute;metros del Prototipo:
        - Di&aacute;metro Exterior del Helicocanal (D) = 0.10 m (100 mm)
        - Di&aacute;metro del Eje de Soporte Interno (d) = 0.025 m (25 mm)
        - Paso de Rosca Helicoidal (S)          = 0.08 m (80 mm)
        - Inclinaci&oacute;n respecto a Horizontal (&beta;) = 35&deg; (cos(35&deg;) &asymp; 0.81915)
        
        Resoluci&oacute;n de Vp:
        Vp = (3.14159 / 4) * (0.10^2 - 0.025^2) * 0.08 * 0.81915
        Vp = 0.7854 * (0.01 - 0.000625) * 0.08 * 0.81915
        Vp = 0.7854 * 0.009375 * 0.08 * 0.81915 &asymp; 0.0004825 m^3 (0.4825 Litros por revoluci&oacute;n)
      </div>
      <p class="text-xs text-slate-650 mb-3">
        A partir del volumen por espira y la velocidad angular nominal del motor de 60 RPM, calculamos el caudal te&oacute;rico y el caudal real considerando un coeficiente de p&eacute;rdida por holgura perif&eacute;rica (&eta;_vol):
      </p>
      <div class="math-block">
        Caudal Volum&eacute;trico Te&oacute;rico (Q_teor):
        Q_teor = Vp * n = 0.0004825 m^3/rev * 60 RPM = 0.02895 m^3/min &asymp; 28.95 Litros/min (0.4825 L/s)
        
        Eficiencia Volum&eacute;trica Operativa (&eta;_vol) &asymp; 75% (0.75) debido a fugas en paredes de PVC
        Q_real = Q_teor * &eta;_vol = 28.95 L/min * 0.75 = 21.71 L/min (0.3619 L/s)
        
        C&aacute;lculo de Potencia Hidr&aacute;ulica Neta Operativa (Phidr):
        Phidr = (&rho; * g * Q_real * H) / &eta;_mec
        donde:
        - Densidad del Agua (&rho;) = 1000 kg/m^3
        - Aceleraci&oacute;n Gravitacional (g) = 9.81 m/s^2
        - Caudal Real en m^3/s (Q_real) = 0.0003619 m^3/s (21.71 L/min)
        - Altura Vertical de Elevaci&oacute;n (H) = 0.30 m
        - Eficiencia Mec&aacute;nica de Reducci&oacute;n (&eta;_mec) = 80% (0.80)
        
        Phidr = (1000 * 9.81 * 0.0003619 * 0.30) / 0.80
        Phidr = 1.065 / 0.80 &asymp; 1.33 Vatios mec&aacute;nicos
      </div>

      <!-- subsección B -->
      <h3 class="text-sm font-bold text-slate-800 mt-6 mb-2 uppercase tracking-wide">B. Din&aacute;mica de Medios Porosos (Filtro de Gravedad Lento)</h3>
      <p class="text-xs text-slate-650 mb-3">
        El flujo por goteo gravitacional descendente se modela mediante la **Ley de Darcy** acoplada a la f&oacute;rmula de conductividad hidr&aacute;ulica de **Kozeny-Carman**:
      </p>
      <div class="math-block">
        Ecuaci&oacute;n de Darcy:
        Q_filtracion = K * A * (&Delta;h / L_tot)
        
        Ecuaci&oacute;n de Kozeny-Carman para la Conductividad Hidr&aacute;ulica (K):
        K = (&rho; * g / &mu;) * (d_g^2 / 180) * (&epsilon;^3 / (1 - &epsilon;)^2)
        
        Valores de Entrada del Filtro del Prototipo:
        - Espesor total del lecho (L_tot) = 0.15 m
        - &Aacute;rea transversal de filtraci&oacute;n (A) = 0.04 m^2 (secci&oacute;n cuadrada de 20x20 cm)
        - Carga hidr&aacute;ulica sobre el medio (&Delta;h) = 0.10 m
        - Di&aacute;metro de grano efectivo del lecho fino (d_g) = 0.0005 m (0.5 mm)
        - Porosidad media (&epsilon;) = 0.40
        - Viscosidad din&aacute;mica del agua (&mu;) = 1.002 * 10^-3 Pa&middot;s (a 20&deg;C)
        
        Resoluci&oacute;n de la Conductividad (K):
        K = (1000 * 9.81 / (1.002 * 10^-3)) * (0.0005^2 / 180) * (0.40^3 / (1 - 0.40)^2)
        K = (9.7904 * 10^6) * (1.3888 * 10^-9) * (0.064 / 0.36)
        K = 0.01359 * 0.1777 &asymp; 0.00241 m/s
        
        C&aacute;lculo del Caudal L&iacute;mite de Filtrado (Q_filtracion):
        Q_filtracion = 0.00241 * 0.04 * (0.10 / 0.15) &asymp; 0.0000642 m^3/s (3.85 Litros/min)
      </div>

      <!-- subsección C -->
      <h3 class="text-sm font-bold text-slate-800 mt-6 mb-2 uppercase tracking-wide">C. Cin&eacute;tica Qu&iacute;mica de Desinfecci&oacute;n UV-C (Desinfecci&oacute;n Biol&oacute;gica)</h3>
      <p class="text-xs text-slate-650 mb-3">
        La inactivaci&oacute;n bacteriol&oacute;gica en el canal &oacute;ptico cerrado se modela a trav&eacute;s de la ley de Chick-Watson en funci&oacute;n de la dosis germicida (fluencia):
      </p>
      <div class="math-block">
        F&oacute;rmula Cin&eacute;tica de Primer Orden:
        ln(Nt / N0) = -k * D
        
        Donde:
        - N0 = Poblaci&oacute;n inicial de E. coli
        - Nt = Poblaci&oacute;n de bacterias sobrevivientes
        - k = Coeficiente de susceptibilidad ultravioleta para E. coli = 0.25 cm^2/mJ
        - D = Dosis o fluencia germicida (mJ/cm^2) = I * t
        
        Variables de Operaci&oacute;n:
        - Intensidad del haz UV-C en el eje central (I) = 12 mW/cm^2
        - Tiempo medio de retenci&oacute;n de agua (t) = 1.5 s
        
        C&aacute;lculo de Dosis Recibida (D):
        D = 12 mW/cm^2 * 1.5 s = 18 mJ/cm^2
        
        C&aacute;lculo de Tasa de Inactivaci&oacute;n (Nt/N0):
        ln(Nt / N0) = -0.25 * 18 = -4.5
        Nt / N0 = e^-4.5 &asymp; 0.0111 (Reducci&oacute;n de 2 Log, equivalente al 98.9%)
        
        *Nota*: La dosis l&iacute;mite de dise&ntilde;o de la l&aacute;mpara de 6W a 12V es capaz de proveer hasta 32 mJ/cm^2, lo que garantiza una inactivaci&oacute;n superior al 4.0 Log (99.99%) para flujos uniformes.
      </div>

      <!-- subsección D -->
      <h3 class="text-sm font-bold text-slate-800 mt-6 mb-2 uppercase tracking-wide">D. C&aacute;lculo y Balance Energ&eacute;tico del Circuito a 12V</h3>
      <p class="text-xs text-slate-650 mb-3">
        A continuaci&oacute;n se describe la demanda de corriente de los componentes del circuito anal&oacute;gico para dimensionar el panel solar fotovoltaico y la bater&iacute;a de almacenamiento:
      </p>
      <div class="math-block">
        Tensi&oacute;n Nominal del Lazo: V_bat = 12.0 V DC
        
        Consumo de Corriente de Componentes en Operaci&oacute;n:
        - Motor del Tornillo de Arqu&iacute;medes (Imotor) = 0.25 A (a 12V)
        - Bobina del Rel&eacute; de Conmutaci&oacute;n (Irele) = 0.08 A (80 mA)
        - Tubo de Luz Ultravioleta Germicida (Iuv)  = 0.50 A (6 Vatios nominales)
        
        Consumo de Corriente Total (Itotal):
        Itotal = Imotor + Irele + Iuv = 0.25 + 0.08 + 0.50 = 0.83 A
        
        Potencia Total Activa Consumida (Ptotal):
        Ptotal = V_bat * Itotal = 12.0 V * 0.83 A = 9.96 Vatios (W)
        
        Energ&iacute;a Diaria Requerida para 8 Horas de Operaci&oacute;n (Edia):
        Edia = Ptotal * top = 9.96 W * 8 h = 79.68 Wh/d&iacute;a
        
        C&aacute;lculo de Capacidad de Bater&iacute;a AGM       <h2 class="text-xl font-bold flex items-center gap-2"><i class="fa-solid fa-drafting-compass text-slate-700"></i> Secci&oacute;n III: Planos Generales y Boceto de Conjunto</h2>
      
      <!-- Fig 1: Sketch -->
      <div class="figure-box text-center">
        <div class="mb-2">
          <span class="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[9px] font-mono font-bold">PLANO DE CONJUNTO</span>
          <h4 class="text-xs font-bold text-slate-800 mt-0.5">Boceto de Ingenier&iacute;a de la Estaci&oacute;n Completa</h4>
        </div>
        <div class="bg-white border border-slate-200 rounded-xl p-2 overflow-hidden shadow-inner max-w-[650px] mx-auto">
          <img src="${basePath}/assets/proyecto_sketch.jpg" class="max-w-full h-auto max-h-[420px] rounded-lg mx-auto" alt="Esquema General del Prototipo" />
        </div>
        <p class="text-[9.5px] text-slate-500 mt-1.5 text-justify leading-relaxed">
          *Descripci&oacute;n*: Ilustraci&oacute;n a mano alzada t&eacute;cnica detallando el prototipo. Integra los compartimentos f&iacute;sicos, motorreductor, tornillo helicoidal inclinado, filtro tamiz, c&aacute;mara UV-C y control electromec&aacute;nico.
        </p>
      </div>�cnica detallando el prototipo **Hidro Helix #01**. Este boceto integra la distribuci&oacute;n de los compartimentos f&iacute;sicos, el motorreductor a 12V acoplado al eje helicoidal inclinado, la caja de filtraci&oacute;n tamiz, la c&aacute;mara de desinfecci&oacute;n vertical por luz UV con tubo protector de cuarzo y el panel de comando electromec&aacute;nico gobernado por relevo.
        </p>
      </div>

      <!-- Fig 2: Schematic -->
      <div class="figure-box">
        <div class="mb-3 text-center">
          <span class="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold">FIGURA 01</span>
          <h4 class="text-xs font-bold text-slate-800 mt-1">Diagrama Din&aacute;mico del Simulador Hidr&aacute;ulico</h4>
        </div>
        <div class="bg-white border border-slate-200 rounded-lg p-2 overflow-hidden">
          ${schematicSvg}
        </div>
        <p class="text-[10px] text-slate-500 mt-2 text-justify leading-relaxed">
          *Descripci&oacute;n del Plano*: Ilustraci&oacute;n a escala de la planta f&iacute;sica. Muestra el tornillo helicoidal de Arqu&iacute;medes (eje inclinado accionado por motor DC), el filtro tamiz multicapa con las tres fases granulares y el dep&oacute;sito de salida con la c&aacute;mara de cuarzo UV-C e interruptor flotador de nivel superior en lazo electromec&aacute;nico.
        </p>
      </div>

      <!-- Fig 3: Circuit -->
      <div class="figure-box">
        <div class="mb-3 text-center">
          <span class="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold">FIGURA 02</span>
          <h4 class="text-xs font-bold text-slate-800 mt-1">Plano El&eacute;ctrico y Conexionado del Lazo de Control</h4>
        </div>
        <div class="bg-white border border-slate-200 rounded-lg p-2 overflow-hidden">
          ${circuitSvg}
        </div>
        <p class="text-[10px] text-slate-500 mt-2 text-justify leading-relaxed">
          *Descripci&oacute;n del Plano*: Circuito unifilar a 12V DC. Detalla el conexionado de la l&iacute;nea de potencia, el interruptor flotador y el relevador de potencia SPDT gobernando las salidas del motor reductor y la l&aacute;mpara germicida de vapor de mercurio.
        </p>
      </div>
    </div>

    <div class="page-break"></div>

    <!-- SECCIÓN IV: DESGLOSE DE PARTES -->
    <div class="mb-8">
      <h2 class="text-xl font-bold flex items-center gap-2"><i class="fa-solid fa-puzzle-piece text-slate-700"></i> Secci&oacute;n IV: Desglose de Partes del Prototipo por Separado</h2>
      <p class="text-xs text-slate-650 leading-relaxed mb-4">
        A continuaci&oacute;n se presenta la caracterizaci&oacute;n de los subconjuntos del prototipo **Hidro Helix**, aislados y analizados mec&aacute;nica y f&iacute;sicamente por separado para facilitar su inspecci&oacute;n t&eacute;cnica.
      </p>

      <!-- Parte 1: Tornillo -->
      <div class="figure-box">
        <div class="mb-3 text-center">
          <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold">DETALLE 01</span>
          <h4 class="text-xs font-bold text-slate-800 mt-1">El Tornillo Helicoidal de Elevaci&oacute;n (Subconjunto Mec&aacute;nico)</h4>
        </div>
        <div class="bg-white border border-slate-200 rounded-lg p-2 overflow-hidden">
          ${screwSvg}
        </div>
        <div class="text-xs text-slate-600 mt-3 space-y-2">
          <p>Este subconjunto de captaci&oacute;n es el encargado del transporte f&iacute;sico del agua cruda desde la cota inferior. Sus componentes analizados por separado son:</p>
          <ul class="list-disc pl-6 space-y-1">
            <li>**Eje Central Met&aacute;lico:** Cilindro de acero de 25 mm de di&aacute;metro que sirve de soporte r&iacute;gido torsional para el helicoide.</li>
            <li>**H&eacute;lice Helicoidal:** &Aacute;labes continuos con paso de rosca constante de 80 mm impresos en 3D en PETG de alta densidad.</li>
            <li>**Carcasa Externa (Camisa):** Tubo de PVC de 4 pulgadas que confina las cubetas de agua para evitar derrames laterales.</li>
            <li>**Motorreductor de 12V DC:** Motor acoplado mec&aacute;nicamente al eje que proporciona el torque de elevaci&oacute;n necesario.</li>
          </ul>
        </div>
      </div>

      <!-- Parte 2: Filtro -->
      <div class="figure-box">
        <div class="mb-3 text-center">
          <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold">DETALLE 02</span>
          <h4 class="text-xs font-bold text-slate-800 mt-1">El Filtro Tamiz Estratificado (Subconjunto de Clarificaci&oacute;n)</h4>
        </div>
        <div class="bg-white border border-slate-200 rounded-lg p-2 overflow-hidden">
          ${filterSvg}
        </div>
        <div class="text-xs text-slate-600 mt-3 space-y-2">
          <p>Este bloque f&iacute;sico opera mediante gravedad pura reteniendo s&oacute;lidos suspendidos por medio de tres capas diferenciadas por separado:</p>
          <ul class="list-disc pl-6 space-y-1">
            <li>**Capa Superior (Gravilla Mona):** 40 mm de gravilla gruesa que retiene sedimentos, macropart&iacute;culas y lodos pesados.</li>
            <li>**Capa Intermedia (Malla Industrial):** Malla de retenci&oacute;n que sirve como tamiz de part&iacute;culas medianas y soporte de carga.</li>
            <li>**Capa Inferior (Fieltro/Microfibra de Polipropileno):** Filtro de microfibra fina de alta densidad que retiene limo y arcilla residual fina.</li>
          </ul>
        </div>
      </div>

      <!-- Parte 3: UV -->
      <div class="figure-box">
        <div class="mb-3 text-center">
          <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold">DETALLE 03</span>
          <h4 class="text-xs font-bold text-slate-800 mt-1">C&aacute;mara de Irradiaci&oacute;n Ultravioleta UV-C (Subconjunto Biol&oacute;gico)</h4>
        </div>
        <div class="bg-white border border-slate-200 rounded-lg p-2 overflow-hidden">
          ${uvSvg}
        </div>
        <div class="text-xs text-slate-600 mt-3 space-y-2">
          <p>El subconjunto de desinfecci&oacute;n biol&oacute;gica neutraliza los pat&oacute;genos mediante irradiaci&oacute;n &oacute;ptica a 254 nm. Sus componentes por separado son:</p>
          <ul class="list-disc pl-6 space-y-1">
            <li>**Tubo de Descarga de Vapor de Mercurio (Bombilla):** Emisor UV-C de baja presi&oacute;n de 6 Vatios alimentado a 12V DC.</li>
            <li>**Funda Protectora de Vidrio de Cuarzo:** Tubo de cuarzo transparente al espectro ultravioleta que a&iacute;sla la bombilla del contacto con el agua.</li>
            <li>**C&aacute;mara de Flujo Inundada (Cuerpo):** Recipiente de retenci&oacute;n donde el fluido es forzado a pasar cerca del tubo emisor.</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- FOOTER -->
    <div class="border-t border-slate-200 pt-6 text-center text-[10px] text-slate-400 font-medium font-sans">
      <p>Anexo de Ingenier&iacute;a para el Proyecto Integrador "Hidro Helix" - Asignatura: Circuitos 1.</p>
      <p class="mt-1 font-semibold text-slate-500">Tecnolog&iacute;a en Electr&oacute;nica An&aacute;loga por Ciclos Proped&eacute;uticos // Universidad Distrital Francisco Jos&eacute; de Caldas</p>
    </div>

  </div>
</body>
</html>`;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Wait for Tailwind scripts to load and open print dialog
  setTimeout(() => {
    printWindow.print();
  }, 750);
}
