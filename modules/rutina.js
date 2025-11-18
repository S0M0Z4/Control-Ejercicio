// Variables globales
let rutinaActual = {};
let ejercicioActual = 0;
let serieActual = 0;
let timerInterval;
let tiempoRestante = 0;
let modoRutina = false;
let ejercicioActivo = false;
let enDescanso = false;

// Mensajes motivacionales para descanso
const mensajesMotivacionales = [
    "¡Tú puedes!",
    "Sigue fuerte 💪", 
    "Respira y prepárate",
    "Cada repetición te acerca a tu meta",
    "No te rindas, estás haciendo un gran trabajo",
    "La consistencia es la clave del éxito",
    "Tu esfuerzo de hoy es tu resultado de mañana",
    "Eres más fuerte de lo que piensas"
];

// Inicializar la pantalla de rutina
document.addEventListener('DOMContentLoaded', function() {
    // Obtener el día de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const dia = urlParams.get('dia');
    
    if (dia && rutinasData[dia]) {
        rutinaActual = rutinasData[dia];
        cargarRutina();
    } else {
        window.location.href = '../index.html';
    }
    
    // Configurar eventos
    document.getElementById('backButton').addEventListener('click', volverAInicio);
    document.getElementById('startRoutineBtn').addEventListener('click', iniciarRutina);
    document.getElementById('completeExerciseBtn').addEventListener('click', completarEjercicio);
    document.getElementById('skipRestBtn').addEventListener('click', saltarDescanso);
    document.getElementById('backToHomeBtn').addEventListener('click', volverAInicio);
});

// Cargar la rutina del día
function cargarRutina() {
    document.getElementById('diaNombre').textContent = rutinaActual.nombre;
    document.getElementById('musculosTrabajados').textContent = rutinaActual.musculos;
    
    const exerciseList = document.getElementById('exerciseList');
    exerciseList.innerHTML = '';
    
    rutinaActual.ejercicios.forEach((ejercicio, index) => {
        const exerciseItem = document.createElement('div');
        exerciseItem.className = 'exercise-item fade-in';
        exerciseItem.dataset.index = index;
        
        const esCalentamiento = ejercicio.tipo === 'calentamiento';
        
        exerciseItem.innerHTML = `
            <div class="exercise-header">
                <div class="exercise-name">
                    <i class="${ejercicio.icono}"></i>
                    ${ejercicio.nombre}
                </div>
                <div class="exercise-specs">
                    <span><i class='bx bx-repeat'></i> ${ejercicio.series}</span>
                    <span><i class='bx bx-target-lock'></i> ${ejercicio.repeticiones}</span>
                </div>
            </div>
            ${!esCalentamiento ? `
            <div class="exercise-actions">
                <button class="btn btn-secondary details-exercise-btn">
                    <i class='bx bx-info-circle'></i> Detalles
                </button>
                <button class="btn btn-secondary edit-exercise-btn">
                    <i class='bx bx-edit'></i> Editar
                </button>
                <button class="btn btn-danger delete-exercise-btn">
                    <i class='bx bx-trash'></i> Eliminar
                </button>
            </div>
            ` : ''}
        `;
        
        // Agregar eventos para los botones (solo en ejercicios normales)
        if (!esCalentamiento) {
            const detailsBtn = exerciseItem.querySelector('.details-exercise-btn');
            const editBtn = exerciseItem.querySelector('.edit-exercise-btn');
            const deleteBtn = exerciseItem.querySelector('.delete-exercise-btn');
            
            detailsBtn.addEventListener('click', () => verDetallesEjercicio(ejercicio.nombre));
            editBtn.addEventListener('click', () => editarEjercicio(index));
            deleteBtn.addEventListener('click', () => eliminarEjercicio(index));
        }
        
        exerciseList.appendChild(exerciseItem);
    });
    
    // Agregar botón para añadir ejercicio
    const addExerciseBtn = document.createElement('button');
    addExerciseBtn.className = 'btn btn-primary';
    addExerciseBtn.innerHTML = '<i class="bx bx-plus"></i> Agregar Ejercicio';
    addExerciseBtn.style.marginTop = '20px';
    addExerciseBtn.addEventListener('click', agregarEjercicio);
    exerciseList.appendChild(addExerciseBtn);
}

// Iniciar la rutina con cuenta regresiva
function iniciarRutina() {
    iniciarCuentaRegresiva(() => {
        modoRutina = true;
        ejercicioActual = 0;
        serieActual = 0;
        
        document.getElementById('exerciseList').style.display = 'none';
        document.getElementById('startRoutineBtn').style.display = 'none';
        document.getElementById('exerciseActive').style.display = 'flex';
        
        iniciarEjercicioActual();
    });
}

// Iniciar el ejercicio actual
function iniciarEjercicioActual() {
    if (ejercicioActual < rutinaActual.ejercicios.length) {
        const ejercicio = rutinaActual.ejercicios[ejercicioActual];
        ejercicioActivo = true;
        enDescanso = false;
        
        // Ocultar overlay de descanso si está visible
        document.getElementById('restOverlay').style.display = 'none';
        
        // Actualizar la interfaz
        document.getElementById('exerciseActiveIcon').innerHTML = `<i class="${ejercicio.icono}"></i>`;
        document.getElementById('exerciseActiveName').textContent = ejercicio.nombre;
        
        // Configurar información de series/repeticiones
        if (ejercicio.tipo === 'calentamiento') {
            document.getElementById('exerciseActiveSpecs').textContent = ejercicio.repeticiones;
            document.getElementById('exerciseTimer').textContent = '';
            document.getElementById('completeExerciseBtn').innerHTML = '<i class="bx bx-check"></i> Finalizar Calentamiento';
        } else {
            document.getElementById('exerciseActiveSpecs').textContent = 
                `Serie ${serieActual + 1} de ${ejercicio.series} | ${ejercicio.repeticiones}`;
            document.getElementById('exerciseTimer').textContent = '';
            document.getElementById('completeExerciseBtn').innerHTML = '<i class="bx bx-check"></i> Completar Serie';
        }
    } else {
        mostrarMensajeCompletado();
    }
}

// Completar ejercicio/serie actual
function completarEjercicio() {
    const ejercicio = rutinaActual.ejercicios[ejercicioActual];
    
    if (ejercicio.tipo === 'calentamiento') {
        // Calentamiento: pasar directamente al primer ejercicio
        ejercicioActual++;
        serieActual = 0;
        iniciarEjercicioActual();
    } else {
        // Ejercicio normal: incrementar serie
        serieActual++;
        
        // Verificar si completamos todas las series
        if (serieActual >= ejercicio.series) {
            // Ejercicio completado
            ejercicioActual++;
            serieActual = 0;
            
            // Si hay más ejercicios, iniciar descanso antes del siguiente
            if (ejercicioActual < rutinaActual.ejercicios.length) {
                iniciarDescanso();
            } else {
                // Rutina completada
                mostrarMensajeCompletado();
            }
        } else {
            // Más series del mismo ejercicio: iniciar descanso
            iniciarDescanso();
        }
    }
}

// Iniciar descanso entre series/ejercicios
function iniciarDescanso() {
    enDescanso = true;
    tiempoRestante = 60; // 1 minuto de descanso
    
    // Ocultar ejercicio activo y mostrar overlay de descanso
    document.getElementById('exerciseActive').style.display = 'none';
    document.getElementById('restOverlay').style.display = 'flex';
    
    // Actualizar timer y mensaje
    document.getElementById('restTimer').textContent = tiempoRestante;
    document.getElementById('restTimer').className = 'timer-display';
    
    // Mensaje motivacional aleatorio
    const mensajeAleatorio = mensajesMotivacionales[Math.floor(Math.random() * mensajesMotivacionales.length)];
    document.getElementById('restMessage').textContent = mensajeAleatorio;
    document.getElementById('restMessage').className = 'timer-message';
    
    // Iniciar temporizador
    clearInterval(timerInterval);
    timerInterval = setInterval(actualizarDescanso, 1000);
}

// Actualizar el temporizador de descanso
function actualizarDescanso() {
    tiempoRestante--;
    document.getElementById('restTimer').textContent = tiempoRestante;
    
    // Últimos 10 segundos en rojo
    if (tiempoRestante <= 10) {
        document.getElementById('restTimer').className = 'timer-display timer-warning';
    }
    
    // Últimos 5 segundos: mensaje especial
    if (tiempoRestante <= 5) {
        document.getElementById('restMessage').textContent = "¡Listo? Vamos allá!";
        document.getElementById('restMessage').className = 'timer-message timer-motivation';
    }
    
    // Finalizar descanso
    if (tiempoRestante <= 0) {
        clearInterval(timerInterval);
        document.getElementById('restOverlay').style.display = 'none';
        document.getElementById('exerciseActive').style.display = 'flex';
        iniciarEjercicioActual();
    }
}

// Saltar descanso
function saltarDescanso() {
    clearInterval(timerInterval);
    document.getElementById('restOverlay').style.display = 'none';
    document.getElementById('exerciseActive').style.display = 'flex';
    iniciarEjercicioActual();
}

// Mostrar mensaje de rutina completada
function mostrarMensajeCompletado() {
    document.getElementById('exerciseActive').style.display = 'none';
    document.getElementById('completionMessage').style.display = 'block';
    
    if (window.soundManager) {
        window.soundManager.playComplete();
    }
}

// Volver a la pantalla principal
function volverAInicio() {
    window.location.href = '../index.html';
}

// Ver detalles del ejercicio
function verDetallesEjercicio(nombreEjercicio) {
    window.location.href = `ejercicio.html?ejercicio=${encodeURIComponent(nombreEjercicio)}`;
}

// Funciones para administrar ejercicios
function editarEjercicio(index) {
    const ejercicio = rutinaActual.ejercicios[index];
    
    const exerciseItem = document.querySelector(`.exercise-item[data-index="${index}"]`);
    const existingForm = exerciseItem.querySelector('.edit-form');
    
    if (existingForm) {
        existingForm.remove();
        return;
    }
    
    const editForm = document.createElement('div');
    editForm.className = 'edit-form';
    editForm.innerHTML = `
        <div class="form-group">
            <label for="exerciseName">Nombre del ejercicio</label>
            <input type="text" id="exerciseName" value="${ejercicio.nombre}">
        </div>
        <div class="form-group">
            <label for="exerciseSeries">Series</label>
            <input type="number" id="exerciseSeries" value="${ejercicio.series}">
        </div>
        <div class="form-group">
            <label for="exerciseReps">Repeticiones/Tiempo</label>
            <input type="text" id="exerciseReps" value="${ejercicio.repeticiones}">
        </div>
        <div class="form-actions">
            <button class="btn btn-secondary cancel-edit-btn">Cancelar</button>
            <button class="btn btn-primary save-edit-btn">Guardar</button>
        </div>
    `;
    
    editForm.querySelector('.cancel-edit-btn').addEventListener('click', () => {
        editForm.remove();
    });
    
    editForm.querySelector('.save-edit-btn').addEventListener('click', () => {
        guardarEjercicioEditado(index, editForm);
    });
    
    exerciseItem.appendChild(editForm);
}

function guardarEjercicioEditado(index, form) {
    const nombre = form.querySelector('#exerciseName').value;
    const series = form.querySelector('#exerciseSeries').value;
    const repeticiones = form.querySelector('#exerciseReps').value;
    
    if (!nombre || !series || !repeticiones) {
        alert('Por favor, completa todos los campos');
        return;
    }
    
    rutinaActual.ejercicios[index].nombre = nombre;
    rutinaActual.ejercicios[index].series = parseInt(series);
    rutinaActual.ejercicios[index].repeticiones = repeticiones;
    
    cargarRutina();
}

function eliminarEjercicio(index) {
    if (confirm('¿Estás seguro de que quieres eliminar este ejercicio?')) {
        rutinaActual.ejercicios.splice(index, 1);
        cargarRutina();
    }
}

function agregarEjercicio() {
    const exerciseList = document.getElementById('exerciseList');
    const existingForm = exerciseList.querySelector('.add-exercise-form');
    
    if (existingForm) {
        existingForm.remove();
        return;
    }
    
    const addExerciseForm = document.createElement('div');
    addExerciseForm.className = 'exercise-item edit-form add-exercise-form';
    addExerciseForm.innerHTML = `
        <h3>Agregar Nuevo Ejercicio</h3>
        <div class="form-group">
            <label for="newExerciseName">Nombre del ejercicio</label>
            <input type="text" id="newExerciseName" placeholder="Nombre del ejercicio">
        </div>
        <div class="form-group">
            <label for="newExerciseSeries">Series</label>
            <input type="number" id="newExerciseSeries" placeholder="Número de series">
        </div>
        <div class="form-group">
            <label for="newExerciseReps">Repeticiones/Tiempo</label>
            <input type="text" id="newExerciseReps" placeholder="Ej: 12-15 o 45-60 s">
        </div>
        <div class="form-group">
            <label for="newExerciseIcon">Icono</label>
            <select id="newExerciseIcon">
                <option value="bx bx-body">Cuerpo</option>
                <option value="bx bx-dumbbell">Pesas</option>
                <option value="bx bx-target-lock">Objetivo</option>
                <option value="bx bx-time-five">Tiempo</option>
                <option value="bx bx-run">Correr</option>
                <option value="bx bx-walk">Caminar</option>
                <option value="bx bx-cycling">Bicicleta</option>
                <option value="bx bx-up-arrow-alt">Arriba</option>
                <option value="bx bx-down-arrow-alt">Abajo</option>
            </select>
        </div>
        <div class="form-actions">
            <button class="btn btn-secondary cancel-add-btn">Cancelar</button>
            <button class="btn btn-primary save-new-exercise-btn">Agregar</button>
        </div>
    `;
    
    addExerciseForm.querySelector('.cancel-add-btn').addEventListener('click', () => {
        addExerciseForm.remove();
    });
    
    addExerciseForm.querySelector('.save-new-exercise-btn').addEventListener('click', guardarNuevoEjercicio);
    
    exerciseList.appendChild(addExerciseForm);
}

function guardarNuevoEjercicio() {
    const form = document.querySelector('.add-exercise-form');
    const nombre = form.querySelector('#newExerciseName').value;
    const series = form.querySelector('#newExerciseSeries').value;
    const repeticiones = form.querySelector('#newExerciseReps').value;
    const icono = form.querySelector('#newExerciseIcon').value;
    
    if (!nombre || !series || !repeticiones) {
        alert('Por favor, completa todos los campos obligatorios');
        return;
    }
    
    // Agregar nuevo ejercicio (después del calentamiento)
    const nuevoEjercicio = {
        nombre: nombre,
        series: parseInt(series),
        repeticiones: repeticiones,
        tipo: 'ejercicio',
        icono: icono
    };
    
    // Insertar después del calentamiento (posición 1)
    rutinaActual.ejercicios.splice(1, 0, nuevoEjercicio);
    
    // Recargar la rutina
    cargarRutina();
}