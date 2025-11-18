const rutinasData = {
  "lunes": {
      "nombre": "Lunes",
      "musculos": "Pecho + Tríceps + Core",
      "ejercicios": [
          {
              "nombre": "Calentamiento",
              "series": "-",
              "repeticiones": "5 min",
              "tipo": "calentamiento",
              "icono": "bx bx-run"
          },
          {
              "nombre": "Lagartijas clásicas",
              "series": 4,
              "repeticiones": "12-15",
              "tipo": "ejercicio",
              "icono": "bx bx-body"
          },
          {
              "nombre": "Lagartijas inclinadas",
              "series": 3,
              "repeticiones": "10-12",
              "tipo": "ejercicio",
              "icono": "bx bx-trending-up"
          },
          {
              "nombre": "Dips entre sillas",
              "series": 3,
              "repeticiones": "8-10",
              "tipo": "ejercicio",
              "icono": "bx bx-chair"
          },
          {
              "nombre": "Plank",
              "series": 3,
              "repeticiones": "45-60 s",
              "tipo": "ejercicio",
              "icono": "bx bx-time-five"
          },
          {
              "nombre": "Crunch abdominal",
              "series": 3,
              "repeticiones": "20",
              "tipo": "ejercicio",
              "icono": "bx bx-cycling"
          }
      ]
  },
  "martes": {
      "nombre": "Martes",
      "musculos": "Espalda + Bíceps + Core",
      "ejercicios": [
          {
              "nombre": "Calentamiento",
              "series": "-",
              "repeticiones": "5 min",
              "tipo": "calentamiento",
              "icono": "bx bx-run"
          },
          {
              "nombre": "Remo invertido",
              "series": 4,
              "repeticiones": "8-12",
              "tipo": "ejercicio",
              "icono": "bx bx-transfer-alt"
          },
          {
              "nombre": "Superman",
              "series": 3,
              "repeticiones": "15",
              "tipo": "ejercicio",
              "icono": "bx bx-up-arrow-alt"
          },
          {
              "nombre": "Curl con mochila",
              "series": 3,
              "repeticiones": "12-15",
              "tipo": "ejercicio",
              "icono": "bx bx-dumbbell"
          },
          {
              "nombre": "Hollow hold",
              "series": 3,
              "repeticiones": "20-30 s",
              "tipo": "ejercicio",
              "icono": "bx bx-time-five"
          }
      ]
  },
  "miercoles": {
      "nombre": "Miércoles",
      "musculos": "Pierna completa",
      "ejercicios": [
          {
              "nombre": "Calentamiento",
              "series": "-",
              "repeticiones": "5 min",
              "tipo": "calentamiento",
              "icono": "bx bx-run"
          },
          {
              "nombre": "Sentadillas",
              "series": 4,
              "repeticiones": "15-20",
              "tipo": "ejercicio",
              "icono": "bx bx-down-arrow-alt"
          },
          {
              "nombre": "Zancadas",
              "series": 3,
              "repeticiones": "12 por pierna",
              "tipo": "ejercicio",
              "icono": "bx bx-walk"
          },
          {
              "nombre": "Sentadilla isométrica",
              "series": 3,
              "repeticiones": "45-60 s",
              "tipo": "ejercicio",
              "icono": "bx bx-timer"
          },
          {
              "nombre": "Elevación de talones",
              "series": 3,
              "repeticiones": "20",
              "tipo": "ejercicio",
              "icono": "bx bx-up-arrow-circle"
          },
          {
              "nombre": "Puente de glúteo",
              "series": 3,
              "repeticiones": "15",
              "tipo": "ejercicio",
              "icono": "bx bx-transfer"
          }
      ]
  },
  "jueves": {
      "nombre": "Jueves",
      "musculos": "Pecho + Tríceps + Hombro",
      "ejercicios": [
          {
              "nombre": "Calentamiento",
              "series": "-",
              "repeticiones": "5 min",
              "tipo": "calentamiento",
              "icono": "bx bx-run"
          },
          {
              "nombre": "Lagartijas declinadas",
              "series": 4,
              "repeticiones": "8-12",
              "tipo": "ejercicio",
              "icono": "bx bx-trending-down"
          },
          {
              "nombre": "Lagartijas diamante",
              "series": 3,
              "repeticiones": "6-10",
              "tipo": "ejercicio",
              "icono": "bx bx-diamond"
          },
          {
              "nombre": "Pike push-ups",
              "series": 3,
              "repeticiones": "8",
              "tipo": "ejercicio",
              "icono": "bx bx-up-arrow-alt"
          },
          {
              "nombre": "Fondos en sillas",
              "series": 3,
              "repeticiones": "10",
              "tipo": "ejercicio",
              "icono": "bx bx-chair"
          }
      ]
  },
  "viernes": {
      "nombre": "Viernes",
      "musculos": "Espalda + Bíceps + Core",
      "ejercicios": [
          {
              "nombre": "Calentamiento",
              "series": "-",
              "repeticiones": "5 min",
              "tipo": "calentamiento",
              "icono": "bx bx-run"
          },
          {
              "nombre": "Remo invertido amplio",
              "series": 4,
              "repeticiones": "8-10",
              "tipo": "ejercicio",
              "icono": "bx bx-resize-horizontal"
          },
          {
              "nombre": "Dominada negativa",
              "series": 3,
              "repeticiones": "5 (lentas)",
              "tipo": "ejercicio",
              "icono": "bx bx-down-arrow-circle"
          },
          {
              "nombre": "Plank con piernas",
              "series": 3,
              "repeticiones": "30-45 s",
              "tipo": "ejercicio",
              "icono": "bx bx-leg"
          },
          {
              "nombre": "Russian twists",
              "series": 3,
              "repeticiones": "20",
              "tipo": "ejercicio",
              "icono": "bx bx-transfer"
          }
      ]
  }
};

// Inicializar la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
  // Configurar eventos para las cards de días
  document.querySelectorAll('.day-card').forEach(card => {
      card.addEventListener('click', function() {
          const dia = this.dataset.dia;
          window.location.href = `modules/rutina.html?dia=${dia}`;
      });
  });
  
  // Configurar efectos de sonido si están disponibles
  if (window.soundManager) {
      window.soundManager.preloadSounds();
  }
});

// Función para iniciar cuenta regresiva
function iniciarCuentaRegresiva(callback) {
  const overlay = document.getElementById('countdownOverlay');
  const number = document.getElementById('countdownNumber');
  
  overlay.classList.add('active');
  
  let count = 3;
  number.textContent = count;
  
  // Reproducir sonido de cuenta regresiva si está disponible
  if (window.soundManager) {
      window.soundManager.playCountdown();
  }
  
  const countdownInterval = setInterval(() => {
      count--;
      
      if (count > 0) {
          number.textContent = count;
          
          // Reproducir sonido de cuenta regresiva
          if (window.soundManager) {
              window.soundManager.playCountdown();
          }
      } else {
          number.textContent = '¡YA!';
          
          // Reproducir sonido de inicio
          if (window.soundManager) {
              window.soundManager.playStart();
          }
          
          clearInterval(countdownInterval);
          
          // Esperar un momento y luego ejecutar el callback
          setTimeout(() => {
              overlay.classList.remove('active');
              if (callback) callback();
          }, 1000);
      }
  }, 1000);
}