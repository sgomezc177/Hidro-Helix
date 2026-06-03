# Sistema Hidro Helix - Página Web Interactiva

Este es el repositorio del proyecto **Sistema Hidro Helix: Potabilización Análoga Modular con Tornillo de Arquímedes**, desarrollado para la asignatura **Circuitos 1** de la **Universidad Distrital Francisco José de Caldas**.

El proyecto consiste en una página web interactiva con simulaciones en tiempo real del flujo de agua y del circuito eléctrico del prototipo, además de un diseño premium y adaptativo con soporte para modo oscuro y claro.

---

## 📁 Estructura del Proyecto

Los archivos se encuentran organizados rigurosamente de la siguiente manera:

```text
/Hidro_Helix/
├── index.html                  # Página principal de la aplicación
├── README.md                   # Instrucciones del proyecto (este archivo)
├── css/
│   └── style.css               # Estilos globales, tipografías y animaciones personalizadas
├── js/
│   ├── app.js                  # Lógica del tema oscuro, pestañas e inicialización de la UI
│   └── simulation.js           # Lógica física del agua, sensor de nivel y cálculos eléctricos
├── assets/
│   └── logo_udistrital.png     # Logo oficial adaptable de la Universidad Distrital (PNG)
└── docs/
    └── documentacion.md        # Manual de ingeniería y documentación técnica
```

---

## 🚀 Tecnologías Utilizadas

1.  **Estructura:** HTML5 Semántico.
2.  **Estilos (CSS):** Tailwind CSS (cargado dinámicamente vía Play CDN) y estilos personalizados en `/css/style.css`.
3.  **Lógica y Animaciones (JS):** Vanilla JavaScript con animaciones vectoriales de alto rendimiento (SVG + CSS Keyframes).
4.  **Diseño Responsivo:** Adaptación fluida para pantallas de escritorio, tablets y dispositivos móviles.

---

## 💻 Características Principales

*   **Modo Claro y Oscuro (Light & Night Mode):** El selector de tema en la barra superior adapta toda la interfaz armónicamente, incluyendo el logo de la universidad y los diagramas de circuitos. Guarda tu preferencia en el almacenamiento local.
*   **Simulador Hidráulico Interactivo (Tab 1):**
    *   **Tornillo de Arquímedes:** Animación helicoidal que aumenta o disminuye de velocidad según el voltaje seleccionado.
    *   **Simulador de Niveles:** El agua fluye del tanque de entrada al de salida interactuando con los lechos del filtro tamiz.
    *   **Sensor de Seguridad:** Al llenarse el tanque de agua potable, el interruptor se abre y desactiva magnéticamente el motor y la luz UV para evitar desbordamiento y optimizar energía.
    *   **Interactividad Directa:** Puedes hacer clic en los tanques del SVG directamente para llenarlos o vaciarlos rápidamente.
*   **Esquema Eléctrico Activo (Tab 2):**
    *   Representación interactiva de la fuente de 12V, el relé, el sensor y los consumos (motor e iluminación UV-C).
    *   Las líneas de flujo de corriente se iluminan con un efecto de brillo de neón cuando pasa corriente por ellas, ayudando a entender el comportamiento del circuito.
    *   **Cálculo en Tiempo Real:** Telemetría eléctrica que calcula voltajes, potencias activas ($P = V \cdot I$) y corrientes totales consumidas en Amperios.
*   **Documentación Técnica (Tab 3 y carpeta docs):**
    *   Manual completo de funcionamiento, lógica del relé y análisis matemático del consumo del prototipo.

---

## 🛠️ ¿Cómo ejecutar localmente?

Dado que el proyecto está desarrollado con tecnologías web estándar (HTML, CSS y JS nativos), no requiere pasos de compilación complejos. 

1.  Simplemente abre el archivo `index.html` en cualquier navegador web moderno (Chrome, Firefox, Edge, Safari, etc.).
2.  También puedes utilizar extensiones de servidor local como **Live Server** en VS Code o ejecutar un servidor HTTP simple desde la terminal si deseas simular peticiones reales:
    ```bash
    # Si tienes Python instalado
    python -m http.server 8000
    ```
    Y luego ingresa a `http://localhost:8000`.
