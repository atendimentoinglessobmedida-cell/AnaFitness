export function exerciseRest(name: string, savedInterval?: string) {
  if (savedInterval?.trim()) return savedInterval;
  if (/leg press|hip thrust|agachamento/i.test(name)) return '90–120 s';
  if (/abdominal|prancha/i.test(name)) return '45–60 s';
  return '60–90 s';
}


let deadline = 0;
let intervalId: ReturnType<typeof setInterval> | undefined;
let workoutKey = '';

function renderRestTimer() {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  for (const output of document.querySelectorAll<HTMLOutputElement>('output[data-rest-clock]')) {
    const active = output.dataset.restClock === workoutKey;
    output.textContent = active && seconds
      ? Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
      : '';
  }
  for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-exercise-rest]')) {
    button.textContent = seconds && button.dataset.restKey === workoutKey ? 'Encerrar descanso' : 'Iniciar descanso';
  }
  if (!seconds && intervalId !== undefined) {
    clearInterval(intervalId);
    intervalId = undefined;
  }
}

export function bindExerciseRest() {
  document.addEventListener('click', event => {
    const button = event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>('button[data-exercise-rest]')
      : null;
    if (!button) return;
    const key = button.dataset.restKey || '';
    const stop = workoutKey === key && Date.now() < deadline;
    workoutKey = key;
    deadline = stop ? 0 : Date.now() + Number(button.dataset.exerciseRest) * 1000;
    if (!stop && intervalId === undefined) intervalId = setInterval(renderRestTimer, 250);
    renderRestTimer();
  });
}
