const STORAGE_KEY = "base-home-training-v1";

const workouts = [
  {
    id: "A",
    name: "Base completa",
    focus: "Piernas · pecho · espalda · cadena posterior",
    summary: "Una sesión equilibrada para practicar los movimientos principales.",
    exercises: [
      { id:"goblet-squat", name:"Sentadilla goblet", category:"Piernas", reps:"8–12", rest:90, setsAfter:3, how:"Sujeta una mancuerna frente al pecho. Separa los pies al ancho de hombros, baja con control y vuelve empujando el suelo.", cue:"Mantén el abdomen firme y las plantas de los pies apoyadas." },
      { id:"floor-press", name:"Press de pecho en el suelo", category:"Pecho · tríceps", reps:"8–12", rest:90, setsAfter:3, how:"Túmbate boca arriba con las rodillas flexionadas. Empuja las mancuernas desde los lados del pecho y baja hasta apoyar suavemente los brazos en el suelo.", cue:"Muñecas rectas; no rebotes los codos contra el suelo." },
      { id:"one-row", name:"Remo a una mano", category:"Espalda · bíceps", reps:"10–15 por lado", rest:75, setsAfter:3, how:"Inclina el torso desde la cadera, apoya la mano libre sobre tu muslo y lleva la mancuerna hacia la cadera. Repite ambos lados.", cue:"Evita girar el tronco; mueve el codo hacia atrás." },
      { id:"rdl", name:"Peso muerto rumano", category:"Glúteos · isquiotibiales", reps:"10–15", rest:90, setsAfter:3, how:"Con una mancuerna en cada mano, flexiona ligeramente las rodillas y lleva la cadera hacia atrás. Baja las pesas cerca de las piernas y vuelve apretando glúteos.", cue:"Espalda neutra; el movimiento nace en la cadera, no en la cintura." },
      { id:"curl", name:"Curl de bíceps", category:"Bíceps", reps:"10–15", rest:60, setsAfter:2, how:"De pie, brazos junto al cuerpo. Flexiona los codos para subir las mancuernas y baja despacio.", cue:"No balancees el cuerpo ni adelantes los codos." },
      { id:"dead-bug", name:"Dead bug", category:"Abdomen", reps:"8–10 por lado", rest:45, setsAfter:2, how:"Boca arriba, brazos hacia el techo y rodillas a 90 grados. Extiende lentamente brazo y pierna contrarios sin despegar la zona lumbar.", cue:"Prioriza el control; acorta el recorrido si se arquea la espalda." }
    ]
  },
  {
    id: "B",
    name: "Fuerza y estabilidad",
    focus: "Piernas · glúteos · hombros · espalda",
    summary: "Trabajo unilateral y estabilidad, con empuje y tirón para el tren superior.",
    exercises: [
      { id:"reverse-lunge", name:"Zancada hacia atrás", category:"Piernas · glúteos", reps:"8–12 por pierna", rest:90, setsAfter:3, how:"De pie, da un paso hacia atrás y flexiona ambas rodillas hasta donde controles. Empuja con el pie delantero para volver. Empieza sin peso si lo necesitas.", cue:"Mantén el torso estable y usa un apoyo cercano si pierdes el equilibrio." },
      { id:"glute-bridge", name:"Puente de glúteos", category:"Glúteos", reps:"12–15", rest:60, setsAfter:3, how:"Boca arriba con rodillas flexionadas. Eleva la cadera hasta alinear hombros, cadera y rodillas. Puedes apoyar una mancuerna acolchada sobre la pelvis.", cue:"No arquees la zona lumbar al llegar arriba." },
      { id:"shoulder-press", name:"Press de hombros", category:"Hombros · tríceps", reps:"8–12", rest:90, setsAfter:3, how:"De pie o sentado, comienza con las mancuernas a la altura de los hombros y empuja hacia arriba sin bloquear bruscamente los codos.", cue:"Aprieta abdomen y glúteos; evita inclinarte hacia atrás." },
      { id:"bent-row", name:"Remo inclinado", category:"Espalda · bíceps", reps:"10–15", rest:75, setsAfter:3, how:"Inclina el torso desde la cadera, mantén la espalda neutra y lleva ambas mancuernas hacia las costillas. Baja despacio.", cue:"No encorves la espalda ni uses impulso." },
      { id:"triceps", name:"Extensión de tríceps", category:"Tríceps", reps:"10–15", rest:60, setsAfter:2, how:"Sujeta una mancuerna con ambas manos por encima de la cabeza. Flexiona los codos para bajarla detrás de la cabeza y vuelve a extender.", cue:"Mantén los codos apuntando al frente y usa poco peso al principio." },
      { id:"plank", name:"Plancha", category:"Abdomen", reps:"20–40 segundos", rest:45, setsAfter:2, how:"Apoya antebrazos y puntas de pies. Forma una línea entre cabeza, cadera y talones mientras respiras con normalidad.", cue:"Si la cadera cae o duele la espalda, termina la serie." }
    ]
  },
  {
    id: "C",
    name: "Volumen y control",
    focus: "Piernas · pecho · espalda · hombros",
    summary: "Repite patrones clave con énfasis en técnica y control del movimiento.",
    exercises: [
      { id:"sumo-squat", name:"Sentadilla sumo", category:"Piernas · glúteos", reps:"10–15", rest:90, setsAfter:3, how:"Coloca los pies algo más abiertos y las puntas ligeramente hacia fuera. Sostén una mancuerna y baja manteniendo las rodillas alineadas con los pies.", cue:"Baja solo hasta donde mantengas control y comodidad." },
      { id:"floor-press", name:"Press de pecho en el suelo", category:"Pecho · tríceps", reps:"8–12", rest:90, setsAfter:3, how:"Túmbate boca arriba con las rodillas flexionadas. Empuja las mancuernas desde los lados del pecho y baja hasta apoyar suavemente los brazos en el suelo.", cue:"Muñecas rectas; no rebotes los codos contra el suelo." },
      { id:"one-row", name:"Remo a una mano", category:"Espalda · bíceps", reps:"10–15 por lado", rest:75, setsAfter:3, how:"Inclina el torso desde la cadera, apoya la mano libre sobre tu muslo y lleva la mancuerna hacia la cadera. Repite ambos lados.", cue:"Evita girar el tronco; mueve el codo hacia atrás." },
      { id:"rdl", name:"Peso muerto rumano", category:"Glúteos · isquiotibiales", reps:"10–15", rest:90, setsAfter:3, how:"Con una mancuerna en cada mano, flexiona ligeramente las rodillas y lleva la cadera hacia atrás. Baja las pesas cerca de las piernas y vuelve apretando glúteos.", cue:"Espalda neutra; el movimiento nace en la cadera, no en la cintura." },
      { id:"lateral-raise", name:"Elevación lateral", category:"Hombros", reps:"12–15", rest:60, setsAfter:2, how:"Con cargas ligeras, eleva los brazos hacia los lados hasta aproximadamente la altura de los hombros. Baja lentamente.", cue:"No te impulses; si el set no permite un peso ligero, hazlo sin carga." },
      { id:"calf-raise", name:"Elevación de talones", category:"Pantorrillas", reps:"12–20", rest:45, setsAfter:3, how:"De pie, eleva los talones y haz una pausa breve arriba. Baja despacio. Puedes sostener una mancuerna para aumentar la dificultad.", cue:"Usa un apoyo cercano para mantener el equilibrio." }
    ]
  }
];

function readStore() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { history:Array.isArray(value.history) ? value.history : [], draft:value.draft || null };
  } catch {
    return { history:[], draft:null };
  }
}
let store = readStore();
let currentTab = "hoy";
let selectedDay = "A";
let activeSession = store.draft;
let timerInterval = null;
let timerRemaining = 0;
let toastTimeout = null;
let deferredInstallPrompt = null;

const view = document.getElementById("view");
const toast = document.getElementById("toast");
const installButton = document.getElementById("installButton");

function saveStore() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); }
  catch { showToast("No se pudo guardar. Revisa el espacio disponible del navegador."); }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function(){ toast.classList.remove("show"); }, 2600);
}
function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function(char) {
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char];
  });
}
function getDay(id) { return workouts.find(function(day){ return day.id === id; }) || workouts[0]; }
function totalSetsDone() {
  if (!activeSession) return 0;
  return activeSession.entries.reduce(function(total, entry){ return total + entry.sets.filter(function(set){ return set.done; }).length; },0);
}
function totalSets() {
  if (!activeSession) return 0;
  return activeSession.entries.reduce(function(total, entry){ return total + entry.sets.length; },0);
}
function newSession(dayId) {
  const day = getDay(dayId);
  const earlyStage = store.history.length < 6;
  const entries = day.exercises.map(function(exercise){
    const setCount = earlyStage ? 2 : (exercise.setsAfter || 3);
    return { exerciseId:exercise.id, name:exercise.name, repsTarget:exercise.reps, sets:Array.from({length:setCount},function(){return {kg:"",reps:"",done:false};}) };
  });
  return { dayId:day.id, startedAt:Date.now(), entries:entries, notes:"" };
}
function startSession(dayId) {
  if (activeSession) {
    currentTab = "entreno";
    render();
    return;
  }
  selectedDay = dayId || selectedDay;
  activeSession = newSession(selectedDay);
  store.draft = activeSession;
  saveStore();
  currentTab = "entreno";
  render();
  window.scrollTo({top:0,behavior:"smooth"});
}
function currentProgress() {
  const now = new Date();
  const start = new Date(now);
  start.setHours(0,0,0,0);
  const weekday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - weekday);
  const count = store.history.filter(function(item){ return new Date(item.date) >= start; }).length;
  return Math.min(count,3);
}
function nextDay() {
  if (!store.history.length) return "A";
  const last = store.history[0];
  const index = workouts.findIndex(function(day){ return day.id === last.dayId; });
  return workouts[(index + 1 + workouts.length) % workouts.length].id;
}
function dateLabel(dateValue) {
  return new Intl.DateTimeFormat("es-CL",{weekday:"short",day:"numeric",month:"short"}).format(new Date(dateValue));
}
function renderHome() {
  const recommended = getDay(activeSession ? activeSession.dayId : nextDay());
  const completed = currentProgress();
  const days = ["LUN","MIÉ","VIE"];
  return '<div class="section-heading"><div><h2>Tu siguiente sesión</h2><p>Entrena en días no consecutivos y rota A, B y C.</p></div><span class="pill">SEMANA</span></div>' +
    '<article class="day-card"><div class="day-top"><span class="day-kicker">DÍA ' + recommended.id + ' · CUERPO COMPLETO</span><span class="pill">35–50 MIN</span></div><h3>' + recommended.name + '</h3><p>' + recommended.summary + '</p><div class="day-meta"><span><i class="meta-dot"></i> 6 ejercicios</span><span><i class="meta-dot"></i> Descansos guiados</span></div><button class="primary-button full" data-action="start" data-day="' + recommended.id + '">' + (activeSession ? "Continuar entrenamiento" : "Comenzar entrenamiento") + ' <span>→</span></button></article>' +
    '<div class="section-heading" style="margin-top:24px"><div><h2>Tu semana</h2><p>Objetivo: completar 3 sesiones.</p></div><span class="pill">' + completed + '/3</span></div>' +
    '<div class="week-strip">' + days.map(function(day,index){return '<div class="week-item ' + (index < completed ? "done" : "") + '"><strong>' + day + '</strong><span>' + (index < completed ? "Sesión registrada" : "Día de entrenamiento") + '</span></div>';}).join("") + '</div>' +
    '<div class="section-heading"><div><h2>Elige una sesión</h2><p>Si cambias el día, mantén el orden A → B → C.</p></div></div>' +
    '<div class="day-list">' + workouts.map(function(day){return '<button class="day-row" data-action="select-day" data-day="' + day.id + '"><span class="day-code">' + day.id + '</span><span style="flex:1"><strong>' + day.name + '</strong><small>' + day.focus + '</small></span><span class="arrow">›</span></button>';}).join("") + '</div>' +
    '<div class="tip-card"><span class="tip-icon">✳</span><div><strong>Empieza con margen</strong><p>Durante las primeras sesiones deja unas 2–3 repeticiones posibles al terminar cada serie. La técnica vale más que levantar pesado.</p></div></div>';
}
function renderRoutine() {
  const day = getDay(selectedDay);
  return '<div class="section-heading"><div><h2>Mi rutina</h2><p>Tres sesiones de cuerpo completo, con descanso entre ellas.</p></div><span class="pill">A / B / C</span></div>' +
    '<div class="day-list">' + workouts.map(function(item){return '<button class="day-row" data-action="choose-routine" data-day="' + item.id + '" style="' + (item.id === selectedDay ? "border-color:var(--accent)" : "") + '"><span class="day-code">' + item.id + '</span><span style="flex:1"><strong>' + item.name + '</strong><small>' + item.focus + '</small></span><span class="arrow">›</span></button>';}).join("") + '</div>' +
    '<article class="panel day-detail"><div class="panel-title"><h3>Día ' + day.id + ' · ' + day.name + '</h3><span class="pill">6 ejercicios</span></div><p class="small muted">' + day.summary + '</p>' +
    day.exercises.map(function(ex,index){return '<div class="exercise-preview"><span class="exercise-number">' + String(index+1).padStart(2,"0") + '</span><div><strong>' + ex.name + '</strong><small>' + ex.category + ' · ' + ex.reps + ' repeticiones · descanso ' + ex.rest + ' s</small></div></div>';}).join("") +
    '<button class="primary-button full" style="margin-top:16px" data-action="start" data-day="' + day.id + '">Iniciar día ' + day.id + ' →</button></article>' +
    '<div class="warning">Las primeras 6 sesiones usan 2 series por ejercicio. Después, la app sube a 3 series en los movimientos principales y mantiene 2 en accesorios. No aumentes el peso si todavía pierdes la técnica.</div>';
}
function renderWorkout() {
  if (!activeSession) { currentTab = "hoy"; return renderHome(); }
  const day = getDay(activeSession.dayId);
  const done = totalSetsDone();
  const total = totalSets();
  const percent = total ? Math.round(done / total * 100) : 0;
  const cards = day.exercises.map(function(ex,index){
    const entry = activeSession.entries[index];
    return '<article class="exercise-card"><div class="exercise-head"><span class="exercise-index">' + String(index+1).padStart(2,"0") + '</span><div><h3>' + ex.name + '</h3><p>' + ex.category + ' · objetivo: ' + ex.reps + ' reps</p></div></div><p class="exercise-description">' + ex.how + '</p><p class="cue">CLAVE · ' + ex.cue + '</p><div class="set-head"><span>SERIE</span><span>PESO (KG)*</span><span>REPS</span><span>OK</span></div>' +
      entry.sets.map(function(set,setIndex){return '<div class="set-row"><span class="set-no">' + (setIndex+1) + '</span><input class="set-input" type="number" min="0" max="200" step="0.5" inputmode="decimal" placeholder="—" aria-label="Peso en kg, serie ' + (setIndex+1) + '" data-field="kg" data-exercise="' + index + '" data-set="' + setIndex + '" value="' + escapeHTML(set.kg) + '"><input class="set-input" type="number" min="0" max="100" step="1" inputmode="numeric" placeholder="' + ex.reps.split("–")[0].split(" ")[0] + '" aria-label="Repeticiones, serie ' + (setIndex+1) + '" data-field="reps" data-exercise="' + index + '" data-set="' + setIndex + '" value="' + escapeHTML(set.reps) + '"><button type="button" class="check-set ' + (set.done ? "done" : "") + '" data-action="toggle-set" data-exercise="' + index + '" data-set="' + setIndex + '" aria-label="' + (set.done ? "Marcar serie pendiente" : "Marcar serie completada") + '">' + (set.done ? "✓" : "○") + '</button></div>';}).join("") +
      '<div class="exercise-actions"><button type="button" class="ghost-button" data-action="rest" data-seconds="' + ex.rest + '">Descansar · ' + ex.rest + ' s</button></div></article>';
  }).join("");
  return '<div class="workout-top"><div><div class="day-kicker">SESIÓN EN CURSO · DÍA ' + day.id + '</div><h2>' + day.name + '</h2><p>Registra el peso y las repeticiones de cada serie.</p></div><button class="ghost-button" data-action="cancel">Salir</button></div>' +
    '<div class="panel"><div class="progress-caption"><span>Series completadas</span><b>' + done + ' / ' + total + '</b></div><div class="progress-track"><div class="progress-fill" style="width:' + percent + '%"></div></div><div class="progress-caption"><span>' + percent + '% completado</span><span>Guarda automáticamente</span></div></div>' +
    '<div class="timer-box"><div><small>DESCANSO</small><strong id="timerDisplay">' + formatTimer(timerRemaining) + '</strong><small id="timerHint">Usa el temporizador entre series</small></div><div class="timer-actions"><button data-action="rest" data-seconds="60">60s</button><button data-action="rest" data-seconds="90">90s</button><button data-action="rest" data-seconds="120">120s</button><button data-action="stop-timer">×</button></div></div>' +
    cards +
    '<div class="panel"><div class="panel-title"><h3>Notas de la sesión</h3><span class="pill">OPCIONAL</span></div><textarea class="note-input" id="sessionNotes" placeholder="¿Cómo te sentiste? ¿Qué quieres ajustar?">' + escapeHTML(activeSession.notes) + '</textarea><p class="small muted" style="margin:8px 0 0">*Registra el peso por mancuerna. En ejercicios con una sola mancuerna, registra el peso de esa mancuerna.</p></div>' +
    '<button class="primary-button full" data-action="finish">Finalizar y guardar sesión ✓</button><p class="small muted" style="text-align:center;margin-top:10px">Puedes terminar aunque no completes todas las series.</p>';
}
function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return String(mins).padStart(2,"0") + ":" + String(secs).padStart(2,"0");
}
function renderProgress() {
  const week = currentProgress();
  const monthStart = new Date();
  monthStart.setDate(1); monthStart.setHours(0,0,0,0);
  const monthCount = store.history.filter(function(item){return new Date(item.date) >= monthStart;}).length;
  const latest = store.history.slice(0,8);
  return '<div class="section-heading"><div><h2>Tu progreso</h2><p>La constancia se construye sesión a sesión.</p></div><span class="pill">REGISTRO LOCAL</span></div>' +
    '<div class="stats-grid"><div class="stat-card"><strong>' + store.history.length + '</strong><span>Sesiones totales</span></div><div class="stat-card"><strong>' + week + '/3</strong><span>Esta semana</span></div><div class="stat-card"><strong>' + monthCount + '</strong><span>Este mes</span></div><div class="stat-card"><strong>' + (store.history.length ? "✓" : "—") + '</strong><span>Primer paso</span></div></div>' +
    '<article class="panel"><div class="panel-title"><h3>Historial reciente</h3><span class="pill">' + latest.length + ' últimas</span></div>' +
    (latest.length ? latest.map(function(item){return '<div class="history-item"><div><strong>Día ' + escapeHTML(item.dayId) + ' · ' + escapeHTML(item.dayName) + '</strong><small>' + dateLabel(item.date) + ' · ' + item.completedSets + '/' + item.totalSets + ' series · ' + item.duration + ' min</small></div><span class="history-badge">Guardado ✓</span></div>';}).join("") : '<div class="empty-state"><b>Tu progreso comienza aquí.</b>Cuando completes tu primera sesión, aparecerá en este historial.</div>') +
    '</article><div class="tip-card"><span class="tip-icon">↗</span><div><strong>Cómo progresar</strong><p>Cuando completes el máximo de repeticiones en todas las series con buena técnica y todavía te queden 1–2 repeticiones posibles, aumenta un poco la carga en la próxima sesión. Si no puedes subir el peso, suma repeticiones o haz la bajada más lenta.</p></div></div>' +
    '<div class="tip-card"><span class="tip-icon">⌁</span><div><strong>Tu registro es privado en este dispositivo</strong><p>Los entrenamientos se guardan en el almacenamiento del navegador. No se envían a un servidor ni se sincronizan automáticamente entre dispositivos.</p></div></div>' +
    '<button class="ghost-button full" style="margin-top:14px" data-action="export">Exportar mi historial (JSON)</button>';
}
function render() {
  document.querySelectorAll(".tab").forEach(function(button){
    const active = button.dataset.tab === currentTab;
    button.classList.toggle("active",active);
    button.setAttribute("aria-current",active ? "page" : "false");
  });
  if (currentTab === "hoy") view.innerHTML = renderHome();
  else if (currentTab === "rutina") view.innerHTML = renderRoutine();
  else if (currentTab === "entreno") view.innerHTML = renderWorkout();
  else view.innerHTML = renderProgress();
}
function setTab(tab) {
  currentTab = tab;
  if (tab === "rutina" && !selectedDay) selectedDay = "A";
  render();
  window.scrollTo({top:0,behavior:"smooth"});
}
function startRest(seconds) {
  clearInterval(timerInterval);
  timerRemaining = seconds;
  updateTimerDisplay();
  timerInterval = setInterval(function(){
    timerRemaining = Math.max(0,timerRemaining - 1);
    updateTimerDisplay();
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      showToast("Descanso terminado. ¡Vamos con la siguiente serie!");
      if ("vibrate" in navigator) navigator.vibrate([150,80,150]);
    }
  },1000);
}
function updateTimerDisplay() {
  const display = document.getElementById("timerDisplay");
  const hint = document.getElementById("timerHint");
  if (display) display.textContent = formatTimer(timerRemaining);
  if (hint && timerRemaining > 0) hint.textContent = "Respira y prepárate para la siguiente serie";
  if (hint && timerRemaining === 0) hint.textContent = "Usa el temporizador entre series";
}
function finishSession() {
  if (!activeSession) return;
  const completed = totalSetsDone();
  if (!completed) {
    const proceed = window.confirm("Todavía no has marcado ninguna serie. ¿Quieres guardar la sesión igualmente?");
    if (!proceed) return;
  }
  const day = getDay(activeSession.dayId);
  const duration = Math.max(1,Math.round((Date.now() - activeSession.startedAt) / 60000));
  const record = {
    date:new Date().toISOString(), dayId:day.id, dayName:day.name, duration:duration,
    completedSets:completed,totalSets:totalSets(),
    entries:activeSession.entries.map(function(entry){return {exerciseId:entry.exerciseId,name:entry.name,sets:entry.sets};}),
    notes:activeSession.notes || ""
  };
  store.history.unshift(record);
  store.draft = null;
  activeSession = null;
  clearInterval(timerInterval); timerInterval = null; timerRemaining = 0;
  saveStore();
  currentTab = "progreso";
  render();
  window.scrollTo({top:0,behavior:"smooth"});
  showToast("Sesión guardada. Buen trabajo.");
}
function exportHistory() {
  const blob = new Blob([JSON.stringify({app:"BASE",exportedAt:new Date().toISOString(),history:store.history},null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "base-historial-entrenamiento.json";
  document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
  showToast("Historial exportado.");
}
document.addEventListener("click",function(event){
  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) { setTab(tabButton.dataset.tab); return; }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "start") startSession(button.dataset.day);
  if (action === "select-day" || action === "choose-routine") {
    selectedDay = button.dataset.day;
    if (action === "select-day") setTab("rutina"); else render();
  }
  if (action === "toggle-set" && activeSession) {
    const entry = activeSession.entries[Number(button.dataset.exercise)];
    const set = entry && entry.sets[Number(button.dataset.set)];
    if (set) {
      set.done = !set.done;
      if (set.done) startRest(90);
      store.draft = activeSession; saveStore(); render();
    }
  }
  if (action === "rest") startRest(Number(button.dataset.seconds) || 90);
  if (action === "stop-timer") { clearInterval(timerInterval); timerInterval = null; timerRemaining = 0; updateTimerDisplay(); }
  if (action === "finish") finishSession();
  if (action === "cancel") {
    const confirmExit = window.confirm("¿Salir del entrenamiento? Tu avance quedará guardado para continuar después.");
    if (confirmExit) { currentTab = "hoy"; saveStore(); render(); }
  }
  if (action === "export") exportHistory();
});
document.addEventListener("input",function(event){
  if (!activeSession) return;
  const target = event.target;
  if (target.matches("[data-field]")) {
    const entry = activeSession.entries[Number(target.dataset.exercise)];
    const set = entry && entry.sets[Number(target.dataset.set)];
    if (set) {
      set[target.dataset.field] = target.value;
      store.draft = activeSession; saveStore();
    }
  }
  if (target.id === "sessionNotes") {
    activeSession.notes = target.value;
    store.draft = activeSession; saveStore();
  }
});
installButton.addEventListener("click",async function(){
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  } else {
    showToast("En Chrome: menú ⋮ → Instalar aplicación o Añadir a pantalla de inicio.");
  }
});
window.addEventListener("beforeinstallprompt",function(event){
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.title = "Instalar BASE en el celular";
});
window.addEventListener("appinstalled",function(){showToast("BASE quedó instalada en tu dispositivo."); deferredInstallPrompt = null;});
if ("serviceWorker" in navigator) {
  window.addEventListener("load",function(){
    navigator.serviceWorker.register("./sw.js").catch(function(){});
  });
}
if (activeSession) currentTab = "entreno";
render();
