// Rutinas por día
let routines = {
  lunes: [
    { name: "Calentamiento", series: 1, reps:"5 min", editable:false },
    { name: "Lagartijas clásicas", series: 4, reps: 12, editable:true },
    { name: "Lagartijas inclinadas", series: 3, reps: 10, editable:true },
    { name: "Dips entre sillas", series:3,reps:8,editable:true },
    { name: "Plank", series:3,reps:45,editable:true },
    { name: "Crunch abdominal", series:3,reps:20,editable:true }
  ],
  martes: [ /* similar */ ],
  miercoles: [ /* similar */ ],
  jueves: [ /* similar */ ],
  viernes: [ /* similar */ ]
};

let currentDay = localStorage.getItem('currentDay');
document.getElementById('dayTitle').textContent = `Rutina de ${currentDay.charAt(0).toUpperCase()+currentDay.slice(1)}`;

const container = document.getElementById('routineContainer');
let currentExercise = 0;
let currentSeries = 1;
let timerInterval;

function renderRoutine(){
  container.innerHTML = '';
  const ex = routines[currentDay][currentExercise];

  const div = document.createElement('div');
  div.className='exercise';
  let controls = '';
  if(ex.editable){
    controls = `<div class="controls">
      <button onclick="prevExercise()">Anterior</button>
      <button onclick="nextSeries()">Finalizar Serie</button>
      <button onclick="editExercise()">Editar</button>
    </div>`;
  } else {
    controls = `<div class="controls">
      <button onclick="nextSeries()">Iniciar Serie</button>
    </div>`;
  }

  div.innerHTML = `<h2>${ex.name}</h2>
                   <p>Series: ${ex.series} | Reps: ${ex.reps}</p>
                   ${controls}`;
  container.appendChild(div);
}

function nextSeries(){
  startTimer(60);
}

function startTimer(seconds){
  const timerContainer = document.getElementById('timerContainer');
  const timerEl = document.getElementById('timer');
  timerContainer.style.display='flex';
  let remaining = seconds;
  const messages = ["¡Tú puedes!","Sigue fuerte 💪","Respira y prepárate"];
  timerInterval = setInterval(()=>{
    if(remaining<=3) timerEl.textContent = "¡Listo? Vamos allá!";
    else if(remaining<=10) timerEl.textContent = messages[Math.floor(Math.random()*messages.length)], timerEl.classList.add('red');
    else timerEl.textContent = remaining, timerEl.classList.remove('red');

    remaining--;
    if(remaining<0){
      clearInterval(timerInterval);
      timerContainer.style.display='none';
      currentSeries++;
      if(currentSeries>routines[currentDay][currentExercise].series){
        currentExercise++;
        currentSeries=1;
        if(currentExercise>=routines[currentDay].length){
          alert("¡Rutina completada!");
          return;
        }
      }
      renderRoutine();
    }
  },1000);
}

function prevExercise(){
  if(currentExercise>0) currentExercise--;
  renderRoutine();
}

function editExercise(){
  const ex = routines[currentDay][currentExercise];
  const newSeries = parseInt(prompt("Series:",ex.series));
  const newReps = prompt("Repeticiones:",ex.reps);
  if(newSeries && newReps){ ex.series=newSeries; ex.reps=newReps; }
  renderRoutine();
}

renderRoutine();
