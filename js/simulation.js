/**
 * Hidro Helix - Simulation Engine
 * Manages the state and animations of the physical water system and electrical circuits.
 */

class HidroHelixSimulation {
  constructor() {
    // Initial states
    this.isRunning = false;
    this.simulationSpeed = 1.0; // Multiplicador de velocidad de simulación (1x o 10x)
    this.motorVoltage = 12.0; // V DC (Rango de 3V a 12V, 5V límite)
    this.motorSpeedFactor = 2.0; // Multiplicador de velocidad (motorVoltage / 6.0)
    
    // Water levels (Liters: 0.0 to 5.0 L)
    this.inletLevel = 4.0; // 4.0 Litros (80%)
    this.outletLevel = 0.5; // 0.5 Litros (10%)
    
    // Control thresholds
    this.outletFullThreshold = 4.5; // 4.5 Litros (90% - Trigger level sensor OFF)
    this.isSensorTriggered = false; // High level alarm active (stops system)
    
    // Spring water inflow rate (nacimiento de agua: Liters per second at 1x speed)
    this.springFlowRate = 0.05; // 0.05 L/s (recarga automática)
    
    // Electrical constants
    this.voltageInput = 12.0; // V DC
    this.relayCoilCurrent = 0.08; // A
    this.uvLampCurrent = 0.50; // A
    this.baseMotorCurrent = 0.25; // A under nominal load (250 mA according to datasheet)
    
    // Performance stats
    this.totalPurifiedLiters = 0.0;
    this.flowRatePerSecond = 0.15; // Liters per second at 1.0x speed
    
    // Callback function to update UI
    this.onStateUpdate = null;
    
    // Internal loop timer
    this.lastTimestamp = null;
    this.animationFrameId = null;
  }

  init(callback) {
    this.onStateUpdate = callback;
    this.lastTimestamp = performance.now();
    this.startLoop();
  }

  startLoop() {
    const loop = (timestamp) => {
      const deltaTime = (timestamp - this.lastTimestamp) / 1000.0; // seconds
      this.lastTimestamp = timestamp;
      
      this.update(deltaTime);
      
      this.animationFrameId = requestAnimationFrame(loop);
    };
    this.animationFrameId = requestAnimationFrame(loop);
  }

  stopLoop() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  // Update simulation math
  update(dt) {
    // Force dt cap to prevent wild jumps on background tabs
    if (dt > 0.1) dt = 0.1;

    // A system is physically operational ONLY if:
    // 1. the run toggle is ON (this.isRunning)
    // 2. the level sensor has NOT triggered (outlet tank not full)
    // 3. there is water left in the source/inlet tank
    // 4. the motor voltage is 10V or more (below 10V the motor has insufficient torque to elevate water)
    const canPump = this.motorVoltage >= 10.0;
    const isActivelyPumping = this.isRunning && !this.isSensorTriggered && this.inletLevel > 0.001 && canPump;

    // Check level sensor trigger
    if (this.outletLevel >= this.outletFullThreshold) {
      this.isSensorTriggered = true;
    } else {
      this.isSensorTriggered = false;
    }

    // Simulate natural water spring (nacimiento de agua) refilling the inlet tank constantly
    const springInflow = this.springFlowRate * dt * this.simulationSpeed;
    this.inletLevel = Math.min(5.0, this.inletLevel + springInflow);

    if (isActivelyPumping) {
      // Calculate current flow rate (proportional to flow factor: 0.1 at 10V, 1.0 at 12V)
      const flowFactor = 0.1 + 0.9 * (this.motorVoltage - 10.0) / (12.0 - 10.0);
      const currentFlow = this.flowRatePerSecond * flowFactor * dt * this.simulationSpeed;
      
      // Transfer water (draw from inlet, put into outlet up to capacity 5.0L)
      const actualFlow = Math.min(currentFlow, this.inletLevel);
      this.inletLevel -= actualFlow;
      this.outletLevel = Math.min(5.0, this.outletLevel + actualFlow);
      
      // Accumulate purified liters
      this.totalPurifiedLiters += actualFlow;
    }

    // Compute electrical metrics
    const metrics = this.calculateElectricalMetrics(isActivelyPumping);
    
    // Fire callback for UI
    if (this.onStateUpdate) {
      // Convert Liters back to percentage (0-100) for the UI's progress bars
      const inletPercent = (this.inletLevel / 5.0) * 100.0;
      const outletPercent = (this.outletLevel / 5.0) * 100.0;

      this.onStateUpdate({
        isRunning: this.isRunning,
        simulationSpeed: this.simulationSpeed,
        isActivelyPumping,
        isSensorTriggered: this.isSensorTriggered,
        inletLevel: inletPercent,
        outletLevel: outletPercent,
        inletLiters: this.inletLevel,
        outletLiters: this.outletLevel,
        motorSpeedFactor: this.motorSpeedFactor,
        totalPurifiedLiters: this.totalPurifiedLiters,
        ...metrics
      });
    }

    // Drive SVG DOM modifications directly
    this.updateSVGAnimationStates(isActivelyPumping);
  }

  calculateElectricalMetrics(isActivelyPumping) {
    let coilVoltage = 0.0;
    let coilCurrent = 0.0;
    let relayContactClosed = false;
    let motorCurrent = 0.0;
    let uvCurrent = 0.0;
    
    // El sistema completo solo recibe energía de la fuente si la simulación está activa (isRunning = true)
    if (this.isRunning) {
      // El sensor de nivel controla directamente la bobina del relé y la lámpara UV-C
      if (!this.isSensorTriggered) {
        coilVoltage = this.voltageInput;
        coilCurrent = this.relayCoilCurrent;
        relayContactClosed = true;
        uvCurrent = this.uvLampCurrent; // La luz UV-C se activa mientras el sensor está activo
      }
      
      // El motorreductor se alimenta a través del contacto NO del relé
      if (relayContactClosed) {
        // La corriente nominal del motor escala linealmente con el voltaje ajustado (de 3V a 12V)
        // A 12V consume 250 mA (0.25 A), a 5V consume aprox. 104 mA (0.104 A)
        const nominalCurrentAtVoltage = 0.25 * (this.motorVoltage / 12.0);
        if (this.inletLevel > 0) {
          // Motor con carga (agua en tanque de entrada)
          motorCurrent = nominalCurrentAtVoltage;
        } else {
          // Motor sin carga (tanque de entrada vacío)
          motorCurrent = nominalCurrentAtVoltage * 0.5;
        }
      }
    }

    const totalCurrent = coilCurrent + motorCurrent + uvCurrent;
    const powerConsuming = this.voltageInput * totalCurrent;

    return {
      voltage: this.isRunning ? this.voltageInput : 0.0,
      coilVoltage,
      coilCurrent,
      motorVoltage: relayContactClosed && this.isRunning ? this.motorVoltage : 0.0,
      motorCurrent,
      uvCurrent,
      totalCurrent,
      powerConsuming,
      relayContactClosed
    };
  }

  // Action methods
  togglePower() {
    this.isRunning = !this.isRunning;
  }

  setMotorSpeed(voltage) {
    this.motorVoltage = Math.max(3.0, Math.min(12.0, parseFloat(voltage)));
    this.motorSpeedFactor = this.motorVoltage / 6.0;
  }

  refillInlet() {
    this.inletLevel = 5.0; // 5.0 Litros (100%)
  }

  drainOutlet() {
    this.outletLevel = 0.0;
    this.isSensorTriggered = false;
  }

  reset() {
    this.isRunning = false;
    this.simulationSpeed = 1.0;
    this.inletLevel = 4.0; // 4.0 L (80%)
    this.outletLevel = 0.5; // 0.5 L (10%)
    this.totalPurifiedLiters = 0.0;
    this.motorVoltage = 12.0;
    this.motorSpeedFactor = 2.0;
    this.isSensorTriggered = false;
  }

  toggleTurbo() {
    this.simulationSpeed = this.simulationSpeed === 10.0 ? 1.0 : 10.0;
    return this.simulationSpeed === 10.0;
  }

  // Directly update elements in the DOM SVGs (system schematic & circuit diagram)
  updateSVGAnimationStates(isActivelyPumping) {
    // 1. Water Levels visually in SVG
    const svgInletWater = document.getElementById('svg-water-inlet');
    const svgOutletWater = document.getElementById('svg-water-outlet');
    
    // Update numerical Liter text indicators in SVG
    const textInletLiters = document.getElementById('svg-text-inlet-liters');
    const textOutletLiters = document.getElementById('svg-text-outlet-liters');
    if (textInletLiters) {
      const txtVal = this.inletLevel.toFixed(2) + ' L';
      if (textInletLiters.textContent !== txtVal) {
        textInletLiters.textContent = txtVal;
      }
    }
    if (textOutletLiters) {
      const txtVal = this.outletLevel.toFixed(2) + ' L';
      if (textOutletLiters.textContent !== txtVal) {
        textOutletLiters.textContent = txtVal;
      }
    }

    if (svgInletWater) {
      // Tanque de entrada (Cárcamo) - Y de 240 a 390. Base y=388 (con padding de 2px), altura máx = 146
      const maxHeight = 146;
      const inletPercent = (this.inletLevel / 5.0) * 100.0;
      const height = (inletPercent / 100.0) * maxHeight;
      const heightStr = height.toString();
      const yStr = (388 - height).toString();
      if (svgInletWater.getAttribute('height') !== heightStr) {
        svgInletWater.setAttribute('height', heightStr);
      }
      if (svgInletWater.getAttribute('y') !== yStr) {
        svgInletWater.setAttribute('y', yStr);
      }
    }
    
    if (svgOutletWater) {
      // Tanque de salida (UV) - Y de 240 a 390. Al estar a la misma altura que el filtro y el tanque de entrada (vasos comunicantes / Ley de Pascal), la altura máxima del agua es 146 (y=242). Base y=388, altura máx = 146
      const maxHeight = 146;
      const outletPercent = (this.outletLevel / 5.0) * 100.0;
      const height = (outletPercent / 100.0) * maxHeight;
      const heightStr = height.toString();
      const yStr = (388 - height).toString();
      if (svgOutletWater.getAttribute('height') !== heightStr) {
        svgOutletWater.setAttribute('height', heightStr);
      }
      if (svgOutletWater.getAttribute('y') !== yStr) {
        svgOutletWater.setAttribute('y', yStr);
      }
    }

    // 2. Archimedes Screw Helix animation (rotates if motor is powered, even if it's not pumping)
    const helixG = document.getElementById('svg-helix-screw');
    if (helixG) {
      const motorRunning = this.isRunning && !this.isSensorTriggered;
      if (motorRunning) {
        if (helixG.classList.contains('animate-screw-paused')) {
          helixG.classList.remove('animate-screw-paused');
        }
        // Set dynamic speed via CSS custom property (incorporates simulation acceleration)
        const duration = (1.0 / this.motorSpeedFactor) / this.simulationSpeed;
        const durationStr = `${duration}s`;
        if (helixG.style.animationDuration !== durationStr) {
          helixG.style.animationDuration = durationStr;
        }
      } else {
        if (!helixG.classList.contains('animate-screw-paused')) {
          helixG.classList.add('animate-screw-paused');
        }
      }
    }

    // 3. Flow Lines (Water paths) - only animate if water is actively climbing (>= 10V)
    const waterFlows = document.querySelectorAll('.water-flow-line');
    waterFlows.forEach(line => {
      if (isActivelyPumping) {
        if (line.classList.contains('animate-water-paused')) {
          line.classList.remove('animate-water-paused');
        }
        const flowFactor = 0.1 + 0.9 * (this.motorVoltage - 10.0) / (12.0 - 10.0);
        const duration = (2.0 / flowFactor) / this.simulationSpeed;
        const durationStr = `${duration}s`;
        if (line.style.animationDuration !== durationStr) {
          line.style.animationDuration = durationStr;
        }
      } else {
        if (!line.classList.contains('animate-water-paused')) {
          line.classList.add('animate-water-paused');
        }
      }
    });

    // 4. LUZ UV glow
    const uvGlow = document.getElementById('svg-uv-glow');
    if (uvGlow) {
      // The light is ON if relay contact is closed and master switch is ON
      const uvOn = !this.isSensorTriggered && this.isRunning;
      if (uvOn) {
        if (uvGlow.classList.contains('hidden')) {
          uvGlow.classList.remove('hidden');
        }
        if (!uvGlow.classList.contains('animate-uv')) {
          uvGlow.classList.add('animate-uv');
        }
      } else {
        if (!uvGlow.classList.contains('hidden')) {
          uvGlow.classList.add('hidden');
        }
        if (uvGlow.classList.contains('animate-uv')) {
          uvGlow.classList.remove('animate-uv');
        }
      }
    }

    // 5. LED Status indicators on Control Box
    const ledPower = document.getElementById('svg-led-power');
    const ledRelay = document.getElementById('svg-led-relay');
    const ledSensor = document.getElementById('svg-led-sensor');

    if (ledPower) {
      if (this.isRunning) {
        if (ledPower.getAttribute('fill') !== '#22c55e') ledPower.setAttribute('fill', '#22c55e');
        if (!ledPower.classList.contains('animate-led-green')) ledPower.classList.add('animate-led-green');
      } else {
        if (ledPower.getAttribute('fill') !== '#64748b') ledPower.setAttribute('fill', '#64748b');
        if (ledPower.classList.contains('animate-led-green')) ledPower.classList.remove('animate-led-green');
      }
    }

    if (ledRelay) {
      const relayClosed = !this.isSensorTriggered;
      const fillVal = (relayClosed && this.isRunning) ? '#3b82f6' : '#64748b';
      if (ledRelay.getAttribute('fill') !== fillVal) ledRelay.setAttribute('fill', fillVal);
    }

    if (ledSensor) {
      if (this.isSensorTriggered) {
        if (ledSensor.getAttribute('fill') !== '#ef4444') ledSensor.setAttribute('fill', '#ef4444');
        if (!ledSensor.classList.contains('animate-led-red')) ledSensor.classList.add('animate-led-red');
      } else {
        if (ledSensor.getAttribute('fill') !== '#e2e8f0') ledSensor.setAttribute('fill', '#e2e8f0');
        if (ledSensor.classList.contains('animate-led-red')) ledSensor.classList.remove('animate-led-red');
      }
    }

    // 6. Update Electrical Circuit Diagram glow lines
    const isCoilActive = this.isRunning && !this.isSensorTriggered;
    const circuitGlowLines = document.querySelectorAll('.circuit-glow');
    circuitGlowLines.forEach(line => {
      if (isCoilActive) {
        if (line.classList.contains('hidden')) line.classList.remove('hidden');
        if (line.style.animationDuration !== '1.5s') line.style.animationDuration = '1.5s';
      } else {
        if (!line.classList.contains('hidden')) line.classList.add('hidden');
      }
    });

    // Sensor line state (energized/active vs de-energized)
    const sensorCoilGlow = document.querySelectorAll('.circuit-coil-glow');
    sensorCoilGlow.forEach(line => {
      if (isCoilActive) {
        if (line.classList.contains('hidden')) line.classList.remove('hidden');
        if (line.style.animationDuration !== '1.5s') line.style.animationDuration = '1.5s';
      } else {
        if (!line.classList.contains('hidden')) line.classList.add('hidden');
      }
    });

    // Update relay switch graphic in circuit diagram
    const relaySwitchNC = document.getElementById('circuit-relay-switch');
    if (relaySwitchNC) {
      const targetY2 = isCoilActive ? '20' : '0';
      if (relaySwitchNC.getAttribute('y2') !== targetY2) {
        relaySwitchNC.setAttribute('y2', targetY2);
      }
    }

    // Update sensor contact graphic in circuit diagram
    const sensorSwitchGraphic = document.getElementById('circuit-sensor-switch');
    if (sensorSwitchGraphic) {
      const targetY2 = isCoilActive ? '0' : '-15';
      if (sensorSwitchGraphic.getAttribute('y2') !== targetY2) {
        sensorSwitchGraphic.setAttribute('y2', targetY2);
      }
    }
  }
}
window.HidroHelixSimulation = HidroHelixSimulation;
