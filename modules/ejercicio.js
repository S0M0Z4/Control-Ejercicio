// Datos de detalles de ejercicios - TODOS los ejercicios incluidos
const ejerciciosDetalle = {
  "Calentamiento": {
    "icono": "bx bx-run",
    "descripcion": "El calentamiento es esencial para preparar tu cuerpo para el ejercicio. Aumenta el flujo sanguíneo, eleva la temperatura corporal y prepara tus músculos y articulaciones para el trabajo intenso.",
    "recomendaciones": "Realiza movimientos dinámicos como círculos con brazos, rotaciones de cadera, sentadillas sin peso y saltos suaves. Concéntrate en las áreas que vas a trabajar específicamente en tu rutina. Nunca saltes el calentamiento para prevenir lesiones.",
    "musculos": "Todo el cuerpo (énfasis en articulaciones y músculos principales)",
    "funcion": "Activar cuerpo y articulaciones"
  },
  "Lagartijas clásicas": {
    "icono": "bx bx-body",
    "descripcion": "Ejercicio fundamental de peso corporal que trabaja principalmente el pecho, tríceps y hombros. También fortalece el core como estabilizador. Es ideal para desarrollar fuerza funcional y resistencia muscular.",
    "recomendaciones": "Mantén el cuerpo en línea recta desde los hombros hasta los tobillos. Baja el pecho controladamente hasta casi tocar el suelo, manteniendo los codos cerca del cuerpo. Exhala al empujar hacia arriba. Para principiantes, puedes hacerlas con las rodillas apoyadas.",
    "musculos": "Pectoral mayor, deltoides anterior, tríceps braquial, core (abdominales y lumbar)",
    "funcion": "Pecho, tríceps, core"
  },
  "Lagartijas inclinadas": {
    "icono": "bx bx-trending-up",
    "descripcion": "Variación de lagartijas con los pies elevados que enfatiza el trabajo en la parte superior del pecho y aumenta la dificultad del ejercicio. Perfecta para progresar hacia lagartijas más avanzadas.",
    "recomendaciones": "Coloca los pies sobre una superficie elevada (silla, banco o step). Mantén las manos ligeramente más separadas que el ancho de los hombros. Baja controladamente y asegúrate de mantener la espalda recta. La elevación aumenta la carga en la parte superior del pecho.",
    "musculos": "Pectoral superior, deltoides anterior, tríceps, serrato anterior",
    "funcion": "Pecho inferior + resistencia"
  },
  "Dips entre sillas": {
    "icono": "bx bx-chair",
    "descripcion": "Ejercicio efectivo para desarrollar tríceps y pecho utilizando solo dos sillas. Excelente para trabajar la fuerza de empuje y mejorar la definición de los brazos.",
    "recomendaciones": "Usa dos sillas resistentes colocadas a la altura de los hombros. Agárrate del borde frontal con las palmas hacia abajo. Baja el cuerpo flexionando los codos hasta formar 90 grados. Mantén los codos apuntando hacia atrás, no hacia los lados. Evita bajar demasiado para no lesionar los hombros.",
    "musculos": "Tríceps braquial, pectoral inferior, deltoides anterior",
    "funcion": "Tríceps y pecho"
  },
  "Plank": {
    "icono": "bx bx-time-five",
    "descripcion": "Ejercicio isométrico fundamental para fortalecer todo el core, incluyendo abdominales, lumbares, oblicuos y glúteos. Mejora la estabilidad y postura corporal.",
    "recomendaciones": "Mantén el cuerpo en línea recta desde la cabeza hasta los talones. Contrae el abdomen y los glúteos. Los codos deben estar directamente debajo de los hombros. Respira profundamente y mantén la posición sin arquear la espalda. Para mayor intensidad, añade variaciones como plank con elevación de piernas.",
    "musculos": "Recto abdominal, transverso abdominal, oblicuos, erectores espinales, glúteos",
    "funcion": "Core profundo"
  },
  "Crunch abdominal": {
    "icono": "bx bx-cycling",
    "descripcion": "Ejercicio clásico para aislar y fortalecer los músculos abdominales superiores. Es más seguro para la espalda que los sit-ups completos.",
    "recomendaciones": "Acuéstate boca arriba con las rodillas flexionadas y pies apoyados en el suelo. Coloca las manos detrás de la cabeza sin tirar del cuello. Eleva solo los hombros del suelo, contrayendo los abdominales. Exhala al subir e inhala al bajar. Mantén un movimiento controlado, sin impulso.",
    "musculos": "Recto abdominal (porción superior), oblicuos",
    "funcion": "Abdomen superior"
  },
  "Remo invertido": {
    "icono": "bx bx-transfer-alt",
    "descripcion": "Ejercicio de tracción que fortalece la espalda y bíceps. Perfecto para contrarrestar la postura encorvada de estar sentado.",
    "recomendaciones": "Usa una mesa resistente o barra baja. Acuéstate boca arriba y agárrate del borde con las manos. Mantén el cuerpo recto y eleva el pecho hacia la mesa/barra. Contrae los omóplatos al subir. Baja controladamente. Para mayor dificultad, eleva los pies.",
    "musculos": "Dorsal ancho, romboides, trapecio medio, bíceps braquial",
    "funcion": "Espalda + bíceps"
  },
  "Superman": {
    "icono": "bx bx-up-arrow-alt",
    "descripcion": "Ejercicio para fortalecer la zona lumbar, glúteos y toda la cadena posterior. Excelente para prevenir dolores de espalda.",
    "recomendaciones": "Acuéstate boca abajo con los brazos extendidos hacia adelante. Eleva simultáneamente brazos y piernas del suelo, como si volaras. Mantén la posición 1-2 segundos en la parte alta. Baja controladamente. Respira normalmente durante el ejercicio.",
    "musculos": "Erectores espinales, glúteos, deltoides posterior",
    "funcion": "Zona lumbar y glúteo"
  },
  "Curl con mochila": {
    "icono": "bx bx-dumbbell",
    "descripcion": "Ejercicio de aislamiento para bíceps usando una mochila con peso como resistencia. Ideal para desarrollar fuerza y tamaño en los brazos.",
    "recomendaciones": "De pie con pies separados al ancho de hombros. Sujeta la mochila con ambas manos. Mantén los codos pegados al cuerpo y flexiona solo el antebrazo. Contrae el bíceps en la parte alta. Baja controladamente. Evita balancear el cuerpo para generar impulso.",
    "musculos": "Bíceps braquial, braquial anterior",
    "funcion": "Bíceps"
  },
  "Hollow hold": {
    "icono": "bx bx-time-five",
    "descripcion": "Ejercicio avanzado de core que desarrolla fuerza isométrica en toda la zona media. Esencial para progresar en calistenia.",
    "recomendaciones": "Acuéstate boca arriba y eleva piernas y torso simultáneamente, formando un 'plátano' con tu cuerpo. Mantén la parte baja de la espalda presionada contra el suelo. Los brazos deben estar extendidos junto a la cabeza. Respira profundamente y mantén la posición.",
    "musculos": "Recto abdominal, transverso abdominal, oblicuos, flexores de cadera",
    "funcion": "Core avanzado"
  },
  "Sentadillas": {
    "icono": "bx bx-down-arrow-alt",
    "descripcion": "Ejercicio compuesto fundamental para desarrollar fuerza y masa muscular en piernas y glúteos. Considerado el rey de los ejercicios de lower body.",
    "recomendaciones": "Pies separados al ancho de hombros, punta de pies ligeramente hacia afuera. Baja como si te sentaras en una silla, manteniendo el pecho arriba y la espalda recta. Las rodillas deben seguir la dirección de los pies. Baja hasta que los muslos estén paralelos al suelo o un poco más. Exhala al subir.",
    "musculos": "Cuádriceps, glúteos, isquiotibiales, aductores, gemelos",
    "funcion": "Fuerza y resistencia"
  },
  "Zancadas": {
    "icono": "bx bx-walk",
    "descripcion": "Ejercicio unilateral excelente para desarrollar fuerza, equilibrio y coordinación en piernas y glúteos.",
    "recomendaciones": "Da un paso hacia adelante manteniendo el torso erguido. Baja hasta que ambas rodillas formen 90 grados. La rodilla trasera no debe tocar el suelo. La rodilla delantera no debe pasar la punta del pie. Empuja con el pie delantero para volver a la posición inicial.",
    "musculos": "Cuádriceps, glúteos, isquiotibiales, gemelos",
    "funcion": "Glúteos y cuadríceps"
  },
  "Sentadilla isométrica": {
    "icono": "bx bx-timer",
    "descripcion": "Ejercicio de resistencia estática que desarrolla fuerza y endurance en piernas. También conocido como 'wall sit'.",
    "recomendaciones": "Apoya la espalda contra una pared y desliza hacia abajo hasta que las rodillas formen 90 grados. Mantén los muslos paralelos al suelo. Los pies deben estar separados al ancho de hombros. Respira profundamente y mantén la posición el tiempo indicado.",
    "musculos": "Cuádriceps, glúteos, isquiotibiales",
    "imagen": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "funcion": "Resistencia de piernas"
  },
  "Elevación de talones": {
    "icono": "bx bx-up-arrow-circle",
    "descripcion": "Ejercicio de aislamiento para desarrollar y fortalecer los músculos gemelos. Puede hacerse en escalones para mayor rango de movimiento.",
    "recomendaciones": "De pie con los pies separados al ancho de hombros. Eleva los talones lo más alto posible, contrayendo los gemelos. Mantén la posición 1-2 segundos en la parte alta. Baja controladamente hasta estirar completamente. Para mayor intensidad, hazlo en un escalón.",
    "musculos": "Gastrocnemio (gemelos), sóleo",
    "funcion": "Gemelos"
  },
  "Puente de glúteo": {
    "icono": "bx bx-transfer",
    "descripcion": "Ejercicio excelente para activar y fortalecer glúteos y parte posterior de piernas. También ayuda a mejorar la postura pélvica.",
    "recomendaciones": "Acuéstate boca arriba con rodillas flexionadas y pies apoyados. Eleva las caderas hacia el techo, contrayendo glúteos y abdomen. Mantén la posición 1-2 segundos en la parte alta. Baja controladamente sin tocar el suelo completamente.",
    "musculos": "Glúteos, isquiotibiales, erectores espinales",
    "funcion": "Glúteos y abdomen"
  },
  "Lagartijas declinadas": {
    "icono": "bx bx-trending-down",
    "descripcion": "Variación avanzada de lagartijas con pies elevados que enfatiza el trabajo en hombros y parte superior del pecho.",
    "recomendaciones": "Coloca los pies sobre una superficie elevada (40-60 cm). Mantén el cuerpo recto y las manos ligeramente más separadas que los hombros. Baja controladamente hasta que el pecho casi toque el suelo. Los hombros trabajan más intensamente en esta variación.",
    "musculos": "Pectoral superior, deltoides anterior, tríceps, serrato anterior",
    "funcion": "Pecho superior + hombros"
  },
  "Lagartijas diamante asistidas": {
    "icono": "bx bx-diamond",
    "descripcion": "Variación de lagartijas que enfatiza el trabajo de tríceps. Las manos forman un diamante en el centro, aumentando la dificultad. Versión asistida para principiantes.",
    "recomendaciones": "Coloca las manos juntas formando un diamante con los dedos índices y pulgares. Mantén los codos pegados al cuerpo durante todo el movimiento. Si es muy difícil, hazlo con las rodillas apoyadas. Baja hasta que el pecho toque las manos.",
    "musculos": "Tríceps braquial, pectoral mayor (porción esternal), deltoides anterior",
    "funcion": "Tríceps y control"
  },
  "Pike push-ups": {
    "icono": "bx bx-up-arrow-alt",
    "descripcion": "Ejercicio de empuje vertical que prepara para el handstand push-up. Excelente para desarrollar fuerza de hombros.",
    "recomendaciones": "Forma una V invertida con tu cuerpo, caderas altas. Baja la cabeza hacia el suelo flexionando los codos. Mantén las piernas rectas y el core activo. Los codos deben apuntar hacia atrás, no hacia los lados. Empuja hacia arriba hasta la posición inicial.",
    "musculos": "Deltoides anterior y medio, tríceps, trapecio superior",
    "funcion": "Fuerza de hombro"
  },
  "Fondos en sillas": {
    "icono": "bx bx-chair",
    "descripcion": "Ejercicio compuesto para tríceps y pecho que utiliza el peso corporal. Similar a los dips pero con soporte de sillas.",
    "recomendaciones": "Siéntate en el borde de una silla y coloca las manos a los lados de las caderas. Desliza el cuerpo hacia adelante hasta que los glúteos queden fuera de la silla. Baja flexionando los codos hasta 90 grados. Mantén los codos apuntando hacia atrás. Empuja hacia arriba hasta extender completamente los brazos.",
    "musculos": "Tríceps braquial, pectoral inferior, deltoides anterior",
    "funcion": "Tríceps y pecho"
  },
  "Remo invertido amplio": {
    "icono": "bx bx-resize-horizontal",
    "descripcion": "Variación de remo invertido con agarre amplio que enfatiza el trabajo en la espalda alta y romboides.",
    "recomendaciones": "Agarre más amplio que los hombros. Al elevar el cuerpo, enfócate en juntar los omóplatos. Mantén el cuerpo recto durante todo el movimiento. La amplitud del agarre aumenta el trabajo de la espalda alta.",
    "musculos": "Trapecio medio, romboides, dorsal ancho, deltoides posterior",
    "funcion": "Espalda alta"
  },
  "Dominada negativa": {
    "icono": "bx bx-down-arrow-circle",
    "descripcion": "Ejercicio excéntrico que desarrolla la fuerza necesaria para hacer dominadas completas. Enfocado en la fase de bajada controlada.",
    "recomendaciones": "Usa un banco o salta para llegar a la posición superior de la dominada. Baja lo más lentamente posible (3-5 segundos). Controla el descenso contrayendo la espalda. Repite el salto para cada repetición. Es excelente para progresar hacia dominadas completas.",
    "musculos": "Dorsal ancho, bíceps braquial, trapecio, romboides",
    "funcion": "Construye fuerza para dominadas"
  },
  "Plank con levantamiento de piernas": {
    "icono": "bx bx-leg",
    "descripcion": "Variación avanzada de plank que añade inestabilidad y aumenta el trabajo de core y glúteos.",
    "recomendaciones": "Comienza en posición de plank tradicional. Eleva alternativamente cada pierna, manteniéndola recta. Contrae glúteos al elevar la pierna. Mantén la cadera estable sin rotar. Respira profundamente y alterna piernas cada 2-3 segundos.",
    "musculos": "Recto abdominal, oblicuos, transverso abdominal, glúteos, erectores espinales",
    "funcion": "Core y glúteos"
  },
  "Russian twists": {
    "icono": "bx bx-transfer",
    "descripcion": "Ejercicio dinámico para oblicuos y core rotatorio. Mejora la fuerza rotational y la estabilidad del torso.",
    "recomendaciones": "Siéntate con las rodillas flexionadas y levanta los pies del suelo para mayor intensidad. Gira el torso de lado a lado, manteniendo el core contraído. Las manos pueden ir juntas o con peso. Controla el movimiento, no uses impulso. Exhala al girar.",
    "musculos": "Oblicuos internos y externos, recto abdominal, transverso abdominal",
    "funcion": "Core oblicuos"
  }
};

// Inicializar la pantalla de detalles
document.addEventListener('DOMContentLoaded', function() {
    // Obtener el ejercicio de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const nombreEjercicio = urlParams.get('ejercicio');
    
    console.log('Ejercicio buscado:', nombreEjercicio);
    console.log('Ejercicios disponibles:', Object.keys(ejerciciosDetalle));
    
    if (nombreEjercicio && ejerciciosDetalle[nombreEjercicio]) {
        console.log('Ejercicio encontrado, cargando detalles...');
        cargarDetallesEjercicio(nombreEjercicio);
    } else {
        console.log('Ejercicio no encontrado:', nombreEjercicio);
        // Mostrar mensaje de error
        document.getElementById('exerciseDetail').innerHTML = `
            <div class="error-message">
                <h2>Ejercicio no encontrado</h2>
                <p>El ejercicio "${nombreEjercicio}" no está disponible en la base de datos.</p>
                <button class="btn btn-primary" onclick="volverARutina()">
                    <i class='bx bx-arrow-back'></i> Volver a la Rutina
                </button>
            </div>
        `;
    }
    
    // Configurar eventos
    document.getElementById('backButton').addEventListener('click', volverARutina);
    document.getElementById('editDetailsBtn').addEventListener('click', mostrarFormularioEdicion);
    document.getElementById('cancelEditBtn').addEventListener('click', ocultarFormularioEdicion);
    document.getElementById('saveEditBtn').addEventListener('click', guardarCambios);
});

// Cargar detalles del ejercicio
function cargarDetallesEjercicio(nombreEjercicio) {
    const detalle = ejerciciosDetalle[nombreEjercicio];
    
    if (!detalle) {
        console.error('Detalles no encontrados para:', nombreEjercicio);
        return;
    }
    
    document.getElementById('exerciseDetailName').textContent = nombreEjercicio;
    document.getElementById('exerciseDetailIcon').innerHTML = `<i class="${detalle.icono}"></i>`;
    document.getElementById('exerciseDescription').textContent = detalle.descripcion;
    document.getElementById('exerciseRecommendations').textContent = detalle.recomendaciones;
    document.getElementById('exerciseMuscles').textContent = detalle.musculos;
    
    // Agregar sección de función si existe
    if (detalle.funcion) {
        const funcionSection = document.createElement('div');
        funcionSection.className = 'exercise-detail-section';
        funcionSection.innerHTML = `
            <h3><i class='bx bx-target-lock'></i> Función Principal</h3>
            <p>${detalle.funcion}</p>
        `;
        document.getElementById('exerciseDetailContent').appendChild(funcionSection);
    }
    

    
    // Guardar el nombre actual para edición
    document.getElementById('editForm').dataset.ejercicio = nombreEjercicio;
}

// Volver a la pantalla de rutina
function volverARutina() {
    window.history.back();
}

// Mostrar formulario de edición
function mostrarFormularioEdicion() {
    const nombreEjercicio = document.getElementById('editForm').dataset.ejercicio;
    const detalle = ejerciciosDetalle[nombreEjercicio];
    
    if (!detalle) return;
    
    // Llenar el formulario con los datos actuales
    document.getElementById('editName').value = nombreEjercicio;
    document.getElementById('editDescription').value = detalle.descripcion;
    document.getElementById('editRecommendations').value = detalle.recomendaciones;
    document.getElementById('editMuscles').value = detalle.musculos;
    document.getElementById('editImage').value = detalle.imagen || '';
    document.getElementById('editFuncion').value = detalle.funcion || '';
    
    // Mostrar formulario y ocultar detalles
    document.getElementById('exerciseDetail').style.display = 'none';
    document.getElementById('editForm').style.display = 'block';
}

// Ocultar formulario de edición
function ocultarFormularioEdicion() {
    document.getElementById('exerciseDetail').style.display = 'block';
    document.getElementById('editForm').style.display = 'none';
}

// Guardar cambios en el ejercicio
function guardarCambios() {
    const nombreOriginal = document.getElementById('editForm').dataset.ejercicio;
    const nuevoNombre = document.getElementById('editName').value;
    
    if (!nuevoNombre) {
        alert('El nombre del ejercicio es obligatorio');
        return;
    }
    
    // Actualizar los datos del ejercicio
    ejerciciosDetalle[nuevoNombre] = {
        icono: ejerciciosDetalle[nombreOriginal].icono,
        descripcion: document.getElementById('editDescription').value,
        recomendaciones: document.getElementById('editRecommendations').value,
        musculos: document.getElementById('editMuscles').value,
        imagen: document.getElementById('editImage').value,
        funcion: document.getElementById('editFuncion').value
    };
    
    // Si cambió el nombre, eliminar la entrada anterior
    if (nombreOriginal !== nuevoNombre) {
        delete ejerciciosDetalle[nombreOriginal];
    }
    
    // Recargar los detalles con el nuevo nombre
    document.getElementById('editForm').dataset.ejercicio = nuevoNombre;
    cargarDetallesEjercicio(nuevoNombre);
    ocultarFormularioEdicion();
    
    // Mostrar mensaje de éxito
    alert('Cambios guardados correctamente');
}