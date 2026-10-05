/**
 * TELEMETRY WEB WORKER
 * Dra. Norelkis Maribel Jaimes Farfán - Biomedical Telemetry Engine
 * Offloads background physiological simulations, waveform calculations, and clinical telemetry.
 */

self.onmessage = function (e) {
  const data = e.data;
  if (!data) return;

  switch (data.type) {
    case "CALCULATE_BEAT": {
      const progress = data.progress || 0;
      let offset = 0;

      // Mathematical P-Q-R-S-T cardiac waveform algorithm
      if (progress < 0.15) {
        // P wave (Atrial Depolarization)
        offset = -Math.sin((progress / 0.15) * Math.PI) * 9;
      } else if (progress < 0.25) {
        // PR segment
        offset = 0;
      } else if (progress < 0.32) {
        // Q dip
        offset = Math.sin(((progress - 0.25) / 0.07) * Math.PI) * 7;
      } else if (progress < 0.44) {
        // R spike (Ventricular Depolarization)
        const rProg = (progress - 0.32) / 0.12;
        offset = -Math.sin(rProg * Math.PI) * 44;
      } else if (progress < 0.54) {
        // S wave (negative deflection)
        const sProg = (progress - 0.44) / 0.1;
        offset = Math.sin(sProg * Math.PI) * 14;
      } else if (progress < 0.68) {
        // ST segment
        offset = 0;
      } else if (progress < 0.88) {
        // T wave (Ventricular Repolarization)
        const tProg = (progress - 0.68) / 0.2;
        offset = -Math.sin(tProg * Math.PI) * 15;
      }

      self.postMessage({
        type: "BEAT_RESULT",
        id: data.id,
        offset: offset
      });
      break;
    }

    case "GENERATE_VITALS": {
      // Background computation of intensive care clinical metrics
      const now = Date.now();
      const bpm = Math.round(72 + Math.sin(now / 5000) * 4 + (Math.random() * 2 - 1));
      const spo2 = Math.round(98 + (Math.random() > 0.85 ? 1 : 0));
      const map = Math.round(93 + Math.sin(now / 7000) * 3);
      const respRate = Math.round(16 + Math.sin(now / 6000) * 2);

      self.postMessage({
        type: "VITALS_UPDATE",
        vitals: {
          bpm: bpm,
          spo2: spo2,
          map: map,
          respRate: respRate,
          status: "ESTABLE - UCI ADULTOS",
          timestamp: now
        }
      });
      break;
    }

    case "PING": {
      self.postMessage({ type: "PONG", timestamp: Date.now() });
      break;
    }

    default:
      break;
  }
};
