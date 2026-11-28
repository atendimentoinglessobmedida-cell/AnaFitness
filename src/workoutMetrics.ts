import {editKey,getSelectedDay} from './planState';


// Clear editable workout metrics on focus, restoring untouched values on blur.
 const metricOriginals = new WeakMap<HTMLInputElement,string>();
 document.addEventListener('focusin',event=>{
  const input=event.target;
  if(!(input instanceof HTMLInputElement)||!input.matches('input[name="sets"],input[name="reps"],input[name="load"]')||input.readOnly||input.disabled)return;
  if(!input.closest('form[data-exercise-edit],form[data-progression],form[data-hoje-metrics]'))return;
  metricOriginals.set(input,input.value);
  input.value='';
 });
 document.addEventListener('focusout',event=>{
  const input=event.target;
  if(!(input instanceof HTMLInputElement)||!metricOriginals.has(input))return;
  if(input.value.trim()==='')input.value=metricOriginals.get(input)||'';
  metricOriginals.delete(input);
 });
 // Restore blank focused metrics before keyboard submission as well.
 document.addEventListener('submit',event=>{
  const form=event.target;
  if(!(form instanceof HTMLFormElement))return;
  form.querySelectorAll<HTMLInputElement>('input[name="sets"],input[name="reps"],input[name="load"]').forEach(input=>{
   if(metricOriginals.has(input)&&input.value.trim()==='')input.value=metricOriginals.get(input)||'';
  });
 },true);

const selectors = '[data-exercise-edit],[data-progression],[data-hoje-metrics]';
const draftStorageKey = 'fitness46-ana-metric-drafts-v1';
const drafts = new Map<string,Record<string,string>>();
try {
  const stored: unknown = JSON.parse(sessionStorage.getItem(draftStorageKey) ?? '[]');
  if (Array.isArray(stored)) for (const entry of stored) {
    if (Array.isArray(entry) && typeof entry[0] === 'string' && entry[1] &&
        typeof entry[1] === 'object' && Object.values(entry[1]).every(value=>typeof value==='string')) {
      drafts.set(entry[0],entry[1]);
    }
  }
} catch { /* A sessão continua disponível na memória. */ }

function persistDrafts() {
  try { sessionStorage.setItem(draftStorageKey,JSON.stringify([...drafts])); } catch { /* A sessão continua disponível na memória. */ }
}

function formKey(form: HTMLFormElement) {
  if (form.dataset.hojeMetrics !== undefined) {
    return 'hoje:' + editKey(getSelectedDay(),Number(form.dataset.hojeMetrics));
  }
  if (form.dataset.progression !== undefined) return 'progressao:' + form.dataset.progression;
  return 'semana:' + form.dataset.exerciseEdit;
}

document.addEventListener('input', event => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement) || !input.name) return;
  const form = input.closest<HTMLFormElement>(selectors);
  if (!form) return;
  const key = formKey(form);
  drafts.set(key,{...drafts.get(key),[input.name]:input.value});
  persistDrafts();
});

export function clearSavedWorkoutDraft(form: HTMLFormElement) {
  drafts.delete(formKey(form));
  persistDrafts();
}

export function restoreWorkoutDrafts(root: HTMLElement) {
  root.querySelectorAll<HTMLFormElement>(selectors).forEach(form => {
    const draft = drafts.get(formKey(form));
    for (const [name,value] of Object.entries(draft ?? {})) {
      const field = form.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.value = value;
    }
  });
}
