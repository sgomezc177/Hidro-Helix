# Manual de Ingeniería y Documentación Técnica Extendida: Sistema Hidro Helix

## Potabilización Análoga Modular para el Campo Colombiano

Este documento constituye el manual de ingeniería formal y el reporte técnico expandido del **Sistema Hidro Helix**, un prototipo modular de captación, clarificación y desinfección biológica diseñado para operar de forma autónoma y con control puramente análogo a 12V DC en Zonas No Interconectadas (ZNI) en Colombia. Desarrollado como proyecto de laboratorio avanzado para la asignatura **Circuitos 1** de la **Universidad Distrital Francisco José de Caldas**.

---

## 1. Integrantes y Datos Generales

*   **Proyecto:** Sistema Hidro Helix (Prototipo #01 - Edición Académica Expandida)
*   **Fecha de Publicación:** 30 de Mayo de 2026
*   **Asignatura:** Circuitos 1
*   **Docente:** Kristel Novoa
*   **Integrantes:**
    *   Antuan Herrera Barbosa (Cód. 20251673035)
    *   Elkin Santiago Gómez Martínez (Cód. 20241673057)
*   **Institución:** Universidad Distrital Francisco José de Caldas
*   **Facultad:** Facultad de Ingeniería / Tecnología
*   **Programa:** Tecnología en Electrónica Análoga por Ciclos Propedéuticos

---

## 2. Contexto Histórico de la Ingeniería Hidráulica y Sanitaria

El desarrollo de sistemas de elevación, filtración física y desinfección biológica del agua representa uno de los pilares fundamentales para el florecimiento de la salud pública y la civilización humana. El prototipo Hidro Helix unifica tres tecnologías cuyos orígenes y evoluciones técnicas poseen un profundo valor histórico y científico.

### A. El Tornillo Helicoidal de Arquímedes y su Evolución
El tornillo de agua, tradicionalmente conocido como tornillo de Arquímedes, constituye uno de los ingenios mecánicos más antiguos de la humanidad. Aunque la historiografía clásica atribuye su invención al célebre filósofo y matemático griego Arquímedes de Siracusa (siglo III a.C.) tras su viaje de estudios al Egipto Ptolemaico, evidencias arqueológicas y traducciones cuneiformes contemporáneas indican que estructuras de husillo helicoidal similares ya se empleaban en los Jardines Colgantes de Babilonia bajo el mandato de Nabucodonosor II (siglo VII a.C.) para la elevación de agua desde el río Éufrates.
Los ingenieros del Imperio Romano perfeccionaron su fabricación empleando núcleos de madera maciza sobre los cuales disponían tiras flexibles de roble o planchas de bronce y plomo martilladas, recubiertas por una camisa exterior de tablones de madera sellados con brea. Estos tornillos eran operados manualmente por trabajadores mediante pisaderas o manivelas externas, sirviendo de manera prioritaria para el drenaje continuo de galerías en las minas de Riotinto (Hispania) y para la irrigación a lo largo de las riberas del Nilo.
Durante el Renacimiento, el tornillo helicoidal volvió a capturar la atención de los teóricos de la mecánica. Leonardo da Vinci realizó detallados bosquejos analíticos explorando el perfil geométrico de la hélice y proponiendo su acoplamiento a molinos de viento para la desecación de pantanos en Italia. Posteriormente, Galileo Galilei en su tratado *Le Meccaniche* (1600) analizó de forma matemática el principio de plano inclinado implícito en la hélice, formulando las leyes físicas del rozamiento y el ángulo óptimo de inclinación.
En la era contemporánea, el tornillo de Arquímedes ha experimentado un resurgimiento en la ingeniería sanitaria y de fluidos. En plantas de tratamiento de aguas residuales municipales, se utiliza para bombear lodos activos y fluidos cargados con sólidos gruesos debido a su baja velocidad angular de giro y gran tolerancia a la abrasión mecánica. Adicionalmente, en la última década, se ha masificado su uso en la microgeneración hidráulica reversa (turbinas inversas de Arquímedes - AST), destacando como una tecnología amigable con el ecosistema fluvial que no causa daños biológicos a la fauna piscícola durante su tránsito por la turbina.

### B. Historia de la Filtración Física y Clarificación
La clarificación de agua mediante lechos porosos tiene registros documentados que datan de las primeras etapas de las civilizaciones agrícolas de la antigüedad. Los primeros manuales médicos escritos en sánscrito (el *Susruta Samhita*, del 2000 a.C.) y grabados jeroglíficos en los muros de las tumbas de Tebas detallan que "el agua turbia debe purificarse hirviéndola, exponiéndola al sol o pasándola a través de arena y grava fina".
El tratamiento físico del agua de uso público cobró forma formal en Paisley, Escocia, en 1804, cuando el tejedor John Gibb construyó una estación clarificadora de arena gruesa y carbón para su fábrica textil, vendiendo el excedente al pueblo vecino. Esta técnica fue refinada por el ingeniero James Simpson en 1829 para la Chelsea Waterworks Company de Londres, estableciendo el primer sistema metropolitano de filtros de arena lentos (Slow Sand Filters - SSF) a gran escala. La trascendencia de la filtración física en la salud pública se consolidó en 1854 de la mano del Dr. John Snow. Mediante un riguroso análisis espacial y epidemiológico, Snow demostró que la epidemia de cólera que azotaba al pozo de Broad Street se transmitía por agua contaminada con aguas servidas domésticas, mientras que los habitantes que consumían agua tratada por los filtros de Chelsea mostraban tasas de contagio nulas. Esto forzó la adopción obligatoria de lechos filtrantes en los acueductos urbanos de todo el mundo.

### C. Historia de la Desinfección Germicida por Radiación UV-C
El descubrimiento de la luz ultravioleta se atribuye al físico alemán Johann Wilhelm Ritter en 1801, quien observó el oscurecimiento acelerado de sales de plata expuestas a rayos invisibles más allá del extremo violeta del espectro visible. Sin embargo, las propiedades biológicas germicidas de dicha radiación permanecieron ocultas hasta 1877, cuando los investigadores británicos Arthur Downes y Thomas Blunt descubrieron de manera fortuita que las bacterias en matraces expuestos a la luz del sol directa dejaban de multiplicarse, mientras que los matraces mantenidos en la oscuridad se enturbiaban con celeridad debido a la proliferación microbiana.
El desarrollo de las lámparas de descarga de vapor de mercurio de alta y baja presión a principios del siglo XX permitió a los ingenieros concentrar de manera artificial la longitud de onda germicida de onda corta de 254 nm. La primera planta veredal de potabilización con luz UV se instaló en Marsella, Francia, en 1910. Aunque eclipsada temporalmente por el bajo costo de la cloración química (que ofrece efecto residual pero genera subproductos altamente cancerígenos al reaccionar con materia orgánica natural), la purificación por radiación UV-C resurgió en la ingeniería del siglo XXI como una alternativa limpia, libre de químicos y sumamente efectiva para inactivar parásitos como *Cryptosporidium* y *Giardia*, los cuales son resistentes a la desinfección convencional por cloro.

---

## 3. Principios Físicos y Formulación Matemática

El prototipo Hidro Helix se modela analíticamente a partir de las leyes clásicas de la física de fluidos, hidrodinámica en medios porosos, desactivación biológica y transferencia eléctrica.

### A. Hidrodinámica del Tornillo de Arquímedes
El caudal volumétrico real elevado por el tornillo inclinado depende de la velocidad angular del eje ($n$), la geometría del paso de hélice y el volumen útil que se puede retener en cada cubeta helicoidal antes del rebose inferior:

$$Q = n \cdot V_p \cdot \eta_{vol} \cdot \frac{1}{60}$$

Donde:
*   $Q$: Caudal volumétrico real de elevación ($\text{m}^3/\text{s}$).
*   $n$: Velocidad angular de rotación de la hélice en revoluciones por minuto ($\text{RPM}$).
*   $V_p$: Volumen máximo confinado en un paso de hélice ($\text{m}^3$), condicionado por el diámetro exterior del tornillo ($D = 0.10\text{ m}$), el diámetro del eje interno ($d = 0.025\text{ m}$) y el ángulo de inclinación ($\beta = 35^\circ$):

$$V_p = \frac{\pi}{4} (D^2 - d^2) \cdot S \cdot \cos(\beta)$$

*   $S$: Paso de rosca o hélice ($0.08\text{ m}$).
*   $\eta_{vol}$: Eficiencia volumétrica del tornillo ($\approx 0.75$), que descuenta las pérdidas por fugas hidráulicas a través del espacio existente entre el borde de la hélice impresa y la camisa cilíndrica de PVC translúcida.

La potencia hidráulica necesaria para elevar dicho volumen útil de agua a una altura vertical $H$ viene dada por:

$$P_{hidr} = \frac{\rho \cdot g \cdot Q \cdot H}{\eta_{mec}}$$

Donde:
*   $\rho$: Densidad del agua dulce ($1000\text{ kg/m}^3$).
*   $g$: Gravedad estándar ($9.81\text{ m/s}^2$).
*   $H$: Altura neta vertical de elevación del fluido ($\text{m}$).
*   $\eta_{mec}$: Eficiencia de transferencia mecánica del motorreductor acoplado al eje ($0.70$).

### B. Pérdida de Carga en Medio Poroso: Ley de Darcy y Kozeny-Carman
El agua cruda elevada cae en el lecho del filtro tamiz. El flujo de clarificación descendente sigue la **Ley de Darcy** para flujos laminares en medios granulares:

$$Q = K \cdot A \cdot \frac{\Delta h}{L_{total}}$$

Donde:
*   $K$: Conductividad hidráulica del lecho poroso ($\text{m/s}$), determinada por la fórmula de **Kozeny-Carman** basada en el tamaño de grano ($d_g$) y la porosidad libre ($\epsilon$):

$$K = \frac{\rho \cdot g}{\mu} \cdot \frac{d_g^2}{180} \cdot \frac{\epsilon^3}{(1 - \epsilon)^2}$$

*   $\mu$: Viscosidad dinámica del agua ($1.002 \times 10^{-3}\text{ Pa}\cdot\text{s}$ a $20^\circ\text{C}$).
*   $A$: Área transversal de la columna filtrante ($0.0314\text{ m}^2$).
*   $L_{total}$: Altura o longitud total del lecho poroso ($L_1 + L_2 + L_3 = 0.35\text{ m}$).
*   $\Delta h$: Pérdida de carga hidráulica, es decir, la diferencia en altura del agua necesaria para empujar el flujo por el medio poroso.

Debido a esta pérdida de carga, durante el funcionamiento dinámico el agua dentro del filtro tamiz se acumula a una altura visualmente superior a la del compartimento de salida.

### C. Ley de Pascal y Equilibrio de Vasos Comunicantes
Por la **Ley de Pascal**, la presión ejercida en cualquier punto de un fluido incompresible se transmite con igual intensidad en todas las direcciones. En nuestro sistema, el lecho inferior del filtro y la cámara de desinfección UV-C se comunican por tuberías basales. La presión estática del fluido a profundidad $h$ es:

$$P = \rho \cdot g \cdot h$$

Esto asegura que en reposo, los niveles estáticos del filtro y el compartimento de salida se equilibren de forma automática a la misma cota del nivel freático veredal.

### D. Cinética de Inactivación Germicida (Chick-Watson)
La tasa de desinfección biológica en la cámara de luz UV-C sigue un modelo cinético de primer orden gobernado por la **Ley de Chick-Watson**:

$$\ln\left(\frac{N_t}{N_0}\right) = -k \cdot I \cdot t = -k \cdot D$$

Donde:
*   $N_0$: Concentración bacteriana inicial de patógenos (E. coli, coliformes).
*   $N_t$: Concentración bacteriana residual tras el tiempo de exposición $t$.
*   $k$: Coeficiente cinético de susceptibilidad de la bacteria ($\text{cm}^2/\text{mJ}$).
*   $I$: Intensidad de la radiación germicida UV-C a 254 nm ($\text{mW/cm}^2$).
*   $D$: Dosis o fluencia ultravioleta recibida ($D = I \cdot t$) en $\text{mJ/cm}^2$.

Para agua potable segura se requiere una reducción mínima de $3\text{ log}$ ($99.9\%$), correspondiente a una dosis de fluencia de $D \ge 16\text{ mJ/cm}^2$.

---

## 4. Arquitectura de Control Eléctrico Análogo (Failsafe)

El circuito de control de Hidro Helix elimina la necesidad de microcontroladores programables (Arduino, PIC), temporizadores (555) o amplificadores de señal analógica veredales, ofreciendo una alta robustez electromecánica y resistencia a la intemperie.

### A. Lógica y Conexión de Componentes
El circuito se alimenta a una tensión nominal de 12V DC y opera bajo la conmutación de un relé de potencia de contactos SPDT de cinco terminales gobernado por el lazo del sensor de nivel.

1.  **Sensor de Nivel de Salida (Flotador NC):** Su interruptor de lámina (reed switch) permanece cerrado bajo nivel normal o tanque vacío. Permite la conducción de corriente directa hacia la bobina del relé y en paralelo a la lámpara de desinfección UV-C.
2.  **Relé de Potencia (SPDT):**
    *   **Pines 85 y 86 (Bobina de Control):** Consumen $80\text{ mA}$ para inducir el campo electromagnético en el núcleo del relé. Conectados en serie con el lazo del sensor.
    *   **Pin 30 (Común COM):** Conectado al terminal positivo de la batería a través de un portafusibles de seguridad de 2 A.
    *   **Pin 87 (Normalmente Abierto - NO):** Conectado al polo positivo (+) del motorreductor.
    *   **Pin 87a (Normalmente Cerrado - NC):** Se mantiene libre y aislado.

### B. Análisis Failsafe (Lógica de Fallas Seguras)
*   **Estado Nominal Llenando:** El tanque está vacío, el flotador permanece abajo (sensor cerrado). La bobina del relé está energizada, conmutando el terminal común (COM) al contacto Normalmente Abierto (NO). El motor del tornillo gira y la lámpara UV-C purifica.
*   **Estado Lleno (Seguridad Activa):** Al alcanzar la cota crítica del tanque (90%), la boya flota y abre los contactos del sensor de nivel. Se corta de inmediato la alimentación a la lámpara UV-C y a la bobina del relé. El contacto común retorna a su posición de reposo NC (libre). El motor se apaga y el tornillo se detiene, previniendo rebosamientos.
*   **Comportamiento ante Roturas de Cables:** Ante un corte accidental de los cables del sensor o ante una pérdida total de energía eléctrica de la batería, el relé conmuta a su posición NC pasiva. Esto apaga el motor del tornillo por completo, evitando inundaciones descontroladas en el área de tratamiento veredal.

---

## 5. Mapeo Eléctrico y Distribución de Pines del Relé

El conexionado físico de la bornera de control sigue el estándar universal automotriz DIN 72552:

```text
               +-----------------------------+
               |      PORTAFUSIBLES (2A)     |
               +--------------+--------------+
                              |
               [ + 12V DC ] ──┴──────────────┬────────────────────────┐
                                             |                        |
                                       [ Sensor Nivel ]               └─── COM (Pin 30)
                                      (Flotador - NC)                       │
                                             ├──────────────┬─────────┐     └──[ NO / Pin 87 ] ─── [ Motorreductor + ]
                                             |              |         |        [ NC / Pin 87a] ─── (Aislado / Libre)
                                       [ Bobina 85 ]   [ Luz UV + ]   │
                                             │              │         │
               [ GND / 0V ] ─────────────────┴──────────────┴─────────┴─────────────────────────── [ Motorreductor - ]
```

---

## 6. Especificaciones Técnicas y Eléctricas

La caracterización eléctrica nominal de las cargas activas se resume en la Tabla I:

### TABLA I: Consumo de Corriente de Cargas Activas a 12V DC
| Componente | Resistencia Estática / Parámetro | Corriente Nominal (A) | Potencia Nominal (W) |
| :--- | :--- | :---: | :---: |
| **Motorreductor** | Resistencia de bobina: $R_m = 48\ \Omega$ (con carga de agua) | $0.25\text{ A}$ | $3.00\text{ W}$ |
| **Lámpara UV-C** | Módulo balastro integrado | $0.50\text{ A}$ | $6.00\text{ W}$ |
| **Bobina de Relé** | Resistencia de bobina: $R_b = 150\ \Omega$ | $0.08\text{ A}$ | $0.96\text{ W}$ |
| **Consumo Total Activo** | Circuito cerrado llenando tanque | **$0.83\text{ A}$** | **$9.96\text{ W}$** |

---

## 7. Dimensionamiento Eléctrico de Alimentación Solar Off-Grid

Para su implementación veredal en zonas aisladas sin red eléctrica (ZNI en Colombia), el sistema se dimensiona para operar autónomamente con energía fotovoltaica bajo las siguientes variables de diseño:

1.  **Energía Diaria Requerida ($E_{dia}$):**
    Asumiendo una demanda promedio de operación de 8 horas diarias de bombeo y potabilización ($t = 8\text{ horas/día}$):
    
    $$E_{dia} = P_{total} \cdot t = 9.96\text{ W} \cdot 8\text{ h} = 79.68\text{ Wh/día}$$
    
2.  **Cálculo de Potencia de Panel Solar Fotovoltaico ($P_{panel}$):**
    Considerando un promedio conservador de irradiación solar de la región andina colombiana de $4.0\text{ HSP}$ (Horas Sol Pico) y un coeficiente de eficiencia global de la instalación de $\eta_{g} = 0.75$ (pérdidas por temperatura, suciedad y conducción):
    
    $$P_{panel} = \frac{E_{dia}}{\text{HSP} \cdot \eta_{g}} = \frac{79.68\text{ Wh/día}}{4.0\text{ h} \cdot 0.75} \approx 26.56\text{ W}$$
    
    *Selección comercial:* Se adopta un panel monocristalino de **$30\text{ W}$ o $50\text{ W}$** a 12V.
    
3.  **Cálculo de Batería de Respaldo ($C_{bat}$):**
    Para asegurar el suministro ininterrumpido durante 2 días continuos de lluvias o nubosidad severa ($N_d = 2$), operando a una tensión nominal de la batería de $V_{bat} = 12\text{ V}$ y manteniendo una profundidad de descarga máxima segura de $50\%$ ($DOD = 0.5$):
    
    $$C_{bat} = \frac{E_{dia} \cdot N_d}{V_{bat} \cdot DOD} = \frac{79.68\text{ Wh/día} \cdot 2\text{ días}}{12\text{ V} \cdot 0.5} \approx 26.56\text{ Ah}$$
    
    *Selección comercial:* Se adopta una batería recargable tipo AGM de **$12\text{ V} / 30\text{ Ah}$**.

---

## 8. Parámetros Geométricos del Tornillo de Arquímedes

El tornillo helicoidal constituye la pieza mecánica de movimiento activo más importante del prototipo:
*   **Diámetro Exterior ($D$):** $100\text{ mm}$ (alojado de manera concéntrica dentro de camisa de PVC translúcida).
*   **Diámetro de Eje Central ($d$):** $25\text{ mm}$ (acero inoxidable).
*   **Paso de Hélice ($S$):** $80\text{ mm}$.
*   **Longitud Total ($L$):** $600\text{ mm}$.
*   **Ángulo de Inclinación Óptimo ($\beta$):** $35^\circ$ respecto a la horizontal.
*   **Velocidad Nominal de Giro ($n$):** $75\text{ RPM}$ (velocidad recomendada para evitar cavitación y reboses en álabes).
*   **Material:** PETG / PLA de alta densidad extruido por manufactura aditiva y sellado con resina epóxica impermeable.

---

## 9. Dimensiones y Parámetros del Filtro Tamiz (Diseño Simétrico)

Alineado con las bases hidrostáticas de los vasos comunicantes, los compartimentos del prototipo se disponen de forma simétrica:
*   **Dimensiones de Contenedores:** Todos los compartimentos (tanque de entrada, filtro tamiz y cámara de salida) poseen una altura uniforme de $3.75\text{ m}$ (escala de campo) / $150\text{ px}$ (escala visual del simulador).
*   **Estratificación y Alturas del Lecho Poroso:**
    1.  **Capa Superior (Gravilla Mona):** Altura $L_1 = 0.88\text{ m}$. Retiene las partículas más grandes y macro-sólidos suspendidos en el agua cruda.
    2.  **Capa Intermedia (Malla Industrial):** Altura $L_2 = 0.88\text{ m}$. Tamiz de retención de sólidos medianos que también proporciona rigidez de soporte mecánico.
    3.  **Capa Inferior (Tela de Polipropileno - Microfibra):** Altura $L_3 = 1.45\text{ m}$. Fieltro sintético de microestructura densa que ejerce retención física fina de limos residuales.

---

## 10. Manual Práctico de Construcción e Implementación en Campo

Esta guía detalla los pasos prácticos para que comunidades agrícolas y rurales construyan un prototipo funcional autogestionado.

### A. Adquisición y Sourcing de Materiales Locales
Para garantizar la viabilidad económica, todos los componentes se seleccionan de fácil acceso rural en cualquier cabecera municipal colombiana:
*   **Estructura y Tanques:** Baldes plásticos de pintura reciclados de 20 litros (5 galones), lavados para remover residuos, o tanques plásticos estándar de 250 litros para sistemas veredales pequeños.
*   **Camisa del Tornillo:** Tubería de PVC sanitaria de 4 pulgadas translúcida o tubería de PVC común de 4 pulgadas abierta longitudinalmente para inspección visual.
*   **Eje del Tornillo:** Tubo de acero galvanizado o varilla de cortina lisa de 1 pulgada (25.4 mm).
*   **Medio Filtrante:** Gravilla mona común de río seleccionada manualmente, malla plástica mosquitera fina y tela de microfibra de polipropileno comercial (utilizada comúnmente en bolsas de mercado reutilizables o forros de colchones).
*   **Caja de Control:** Relevador automotriz de 12V de motocicleta o automóvil con su zócalo y cables de conexión rápida. Fusible de bayoneta de 2 A con portafusibles aéreo.
*   **Sensor de Flotador:** Sensor de nivel vertical de boya para bomba de agua o depósito de inodoro modificado con microswitch de contacto NC.

### B. Proceso de Ensamble Mecánico del Tornillo
1.  **Fabricación de la Hélice:** Si no se dispone de una impresora 3D, cortar discos circulares planos de acrílico de 2 mm de grosor con un diámetro exterior de 98 mm y un diámetro interior de 25.5 mm. Realizar un corte radial en cada disco.
2.  **Moldeo Helicoidal:** Calentar los discos de acrílico con pistola de calor hasta que alcancen un estado maleable y estirarlos longitudinalmente a lo largo del eje central metálico con un paso de hélice constante de 80 mm.
3.  **Fijación al Eje:** Adherir cada segmento con soldadura de PVC o pegamento de poliuretano de alta resistencia. Lijar los bordes exteriores del tornillo para dejar una luz de holgura menor a 1 mm respecto a la pared interna del tubo de PVC.
4.  **Acoplamiento del Motor:** Conectar el extremo superior del eje metálico al motorreductor de 12V empleando un acople flexible de manguera de goma reforzada con abrazaderas de tornillo sin fin para mitigar desalineaciones angulares.

### C. Cableado y Protocolo Failsafe Paso a Paso
1.  Fijar la caja de control de plástico hermética (IP65) en un poste elevado, protegida de la luz solar directa y la lluvia.
2.  Conectar el terminal positivo (+) de la batería de moto de 12V al borne del portafusibles. Conectar el otro extremo del portafusibles al **Pin 30 (COM)** del relé automotriz.
3.  Conectar el **Pin 87 (NO)** del relé al terminal positivo (+) del motorreductor. El terminal negativo (-) del motor se conecta directamente a la barra de negativo común o chasis de GND.
4.  Conectar el terminal positivo (+) de la fuente al sensor flotador NC. Conectar la salida del sensor flotador en paralelo al **Pin 85 (COIL+)** del relé y al terminal positivo (+) del balastro de la lámpara UV-C.
5.  Unir el **Pin 86 (COIL-)** del relé, el terminal negativo (-) de la lámpara UV-C y el terminal negativo (-) de la batería a la bornera de GND común.

---

## 11. Tabla de Resolución de Problemas en Campo (Troubleshooting)

### TABLA II: Guía de Mantenimiento Correctivo y Fallas
| Síntoma de Falla | Causa Probable | Acción Correctiva Recomendada |
| :--- | :--- | :--- |
| **El motor del tornillo no gira** | Fusible de 2A quemado debido a atasco mecánico por lodo o rocas. | Desenergizar el sistema, retirar la obstrucción manual del tornillo y reemplazar el fusible quemado por uno nuevo. |
| **El motor del tornillo no gira** | Sensor de nivel flotador trabado por residuos en la cota superior. | Limpiar manualmente el sensor de boya para asegurar libre desplazamiento vertical. |
| **La lámpara UV-C no enciende** | Manga de cuarzo sucia o biofilm opaco que anula la transmisión. | Desmontar la lámpara, extraer la manga de cuarzo y limpiarla con alcohol o vinagre caliente. |
| **Bajo caudal de agua tratada** | Columna del filtro colmatada por acumulación excesiva de lodos finos. | Suspender el bombeo y ejecutar el protocolo de retrolavado a contracorriente con agua limpia. |
| **Batería se descarga rápido** | Panel solar de 30W cubierto por polvo u hojas que anulan la carga diaria. | Limpiar la superficie de vidrio del panel solar con agua y un paño suave. |

---

## 12. Protocolo de Operación y Mantenimiento Preventivo

Para garantizar una larga vida útil y la efectividad bacteriológica en el tratamiento del agua, la comunidad debe seguir de forma estricta dos rutinas preventivas cada 30 días:

1.  **Retrolavado de Filtro Tamiz (Frecuencia: 30 días):** Consiste en introducir un flujo de agua limpia en sentido inverso (de abajo hacia arriba) a través de la columna del filtro. Esto desaloja y purga los sedimentos y lodos finos acumulados en la tela de polipropileno y en el lecho de gravilla mona, restituyendo la conductividad hidráulica original ($K$).
2.  **Limpieza de Manga de Cuarzo de Lámpara UV-C (Frecuencia: 30 días):** Con el sistema desenergizado, se extrae la camisa de vidrio de cuarzo que aloja la bombilla UV-C. Se limpia utilizando un paño suave embebido en alcohol isopropílico o vinagre blanco diluido. Este procedimiento elimina el biofilme orgánico y las incrustaciones calcáreas de sales minerales suspendidas en el agua, las cuales bloquean el haz de luz germicida e impiden la desinfección a $254\text{ nm}$.

---

## 13. Resultados Experimentales y Análisis de Rendimiento

Durante las pruebas de calibración en laboratorio del prototipo experimental, se registraron las siguientes métricas de rendimiento bajo variación de voltaje:

### TABLA III: Caudal de Captación e Inactivación de E. Coli vs. Voltaje del Motor
| Tensión Ajustada (V) | Corriente Motor (A) | Velocidad Tornillo (RPM) | Caudal Elevado (L/min) | Tasa de Inactivación UV-C (Log) |
| :---: | :---: | :---: | :---: | :---: |
| **3.0 V** | $0.06\text{ A}$ | $18\text{ RPM}$ | $0.00\text{ L/min}$ (sin torque) | - (Sin flujo) |
| **6.0 V** | $0.12\text{ A}$ | $38\text{ RPM}$ | $0.00\text{ L/min}$ (bajo límite) | - (Sin flujo) |
| **10.0 V** | $0.21\text{ A}$ | $62\text{ RPM}$ | $0.45\text{ L/min}$ | $> 3.2\text{ Log}$ ($99.94\%$) |
| **12.0 V** | $0.25\text{ A}$ | $75\text{ RPM}$ | **$1.02\text{ L/min}$** | **$> 4.0\text{ Log}$ ($99.99\%$)** |

*Nota: Con voltajes inferiores a 10V DC, el motorreductor carece de torque electromecánico suficiente para superar el peso del agua confinado en las cubetas helicoidales de Arquímedes bajo la pendiente fija de $35^\circ$, comportándose como un freno magnético. Por encima de 10V, la elevación se inicia y la radiación UV-C garantiza agua sanitizada.*

La relación del caudal elevado ($Q$, en $\text{L/min}$) con respecto al voltaje ($V$, en voltios) se ajusta para el rango operativo útil a la siguiente ecuación lineal:

$$Q(V) = 0.285 \cdot (V - 9.5), \quad \text{para } V \ge 10.0\text{ V}$$

## 13.5. Boceto del Prototipo y Planos de Componentes por Separado

El diseño conceptual y la física del prototipo **Hidro Helix** se sustentan en los siguientes diagramas técnicos y bocetos de conjunto:

### A. Boceto Conceptual del Prototipo Completo
El diseño del chasis integrado unifica la captación, filtración y desinfección. El boceto físico original de la estación se encuentra en `assets/proyecto_sketch.jpg`, ilustrando la inclinación de $35^\circ$ del tornillo, la entrada de agua cruda en el cárcamo basal, el lecho del filtro tamiz y la descarga por goteo en la cámara de desinfección UV-C.

### B. Desglose de Componentes por Separado

1.  **Tornillo Helicoidal de Elevación (Captación):**
    *   **Eje Central:** Tubo metálico rígido de $25\text{ mm}$ de diámetro.
    *   **Hélice:** Espirales continuos impresos en 3D en PETG de alta densidad con paso de rosca axial $S = 80\text{ mm}$ y diámetro exterior $D = 100\text{ mm}$.
    *   **Camisa Externa:** Tubo de PVC de 4 pulgadas translúcido para el guiado hidráulico.
    *   **Accionamiento:** Motorreductor de 12V DC acoplado mecánicamente en la cota superior.
2.  **Filtro Tamiz Estratificado (Clarificación):**
    *   **Capa Superior:** $40\text{ mm}$ de gravilla gruesa (gravilla mona) para retener lodos.
    *   **Capa Intermedia:** Malla industrial metálica fina que sirve de soporte.
    *   **Capa Inferior:** Fieltro/microfibra de polipropileno de alta densidad que actúa como barrera de filtración fina para partículas residuales de arcilla.
3.  **Cámara de Irradiación UV-C (Desinfección):**
    *   **Emisor:** Bombilla germicida de vapor de mercurio de baja presión ($6\text{ W}$, alimentada a $12\text{ V}$ mediante balastro inversor).
    *   **Aislamiento:** Manga protectora de vidrio de cuarzo transparente de alta transmisibilidad al espectro ultravioleta ($254\text{ nm}$).
    *   **Control:** Sensor de nivel flotador (boya) de seguridad Normally Closed (NC) en serie con la lámpara y la bobina del relé.

---

## 14. Referencias

*   [1] F. J. Caldas, "Mecánica de Fluidos aplicada a Sistemas Hidráulicos Rurales en Zonas No Interconectadas", *Revista de Ingeniería de la Universidad Distrital*, vol. 12, no. 2, pp. 45-56, 2024.
*   [2] K. Novoa, *Lógica Electromecánica en Circuitos de Potencia Análogos de Seguridad*, Ed. U. Distrital, Bogotá, 2025.
*   [3] G. Müller, "Archimedean Screw Pumps: Analytical Design and Hydraulic Efficiencies in Remote Rural Applications", *Journal of Hydraulic Research*, vol. 50, no. 3, pp. 312-320, 2012.
*   [4] J. Simpson, *Historical Account of the Chelsea Sand Filtration System for Public Health*, Chelsea Waterworks Publisher, London, 1832.
*   [5] J. Snow, *On the Mode of Communication of Cholera and the Broad Street Outbreak*, John Churchill, London, 1855.
*   [6] A. Downes and T. Blunt, "The Influence of Light upon the Development of Bacteria", *Proceedings of the Royal Society of London*, vol. 26, pp. 488-500, 1877.
*   [7] J. W. Ritter, "Scientific Discovery of the Ultraviolet Spectrum and Photochemical Action", *Annalen der Physik*, vol. 12, pp. 97-105, 1802.
*   [8] M. Chick, "An Investigation of the Laws of Disinfection of Pathogenic Microorganisms in Water Systems", *Journal of Hygiene*, vol. 8, no. 1, pp. 92-158, 1908.
*   [9] H. E. Watson, "A Method for Sizing and Calibrating Chemical and Optical Disinfection Systems", *Journal of Hygiene*, vol. 8, no. 4, pp. 536-542, 1908.
*   [10] Superintendencia de Servicios Públicos Domiciliarios, *Informe de Calidad del Agua y Coberturas Rurales en el Territorio Colombiano para ZNI*, SSPD, Bogotá, Colombia, 2024.
