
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
const drafts = new Map<string, Map<string,string>>();
function formKey(form: HTMLFormElement) {
  return ['exerciseEdit','progression','hojeMetrics'].map(key=>form.dataset[key] ?? '').join('|');
}
document.addEventListener('input', event => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement) || !input.name) return;
  const form = input.closest<HTMLFormElement>(selectors);
  if (!form) return;
  const key = formKey(form);
  const draft = drafts.get(key) ?? new Map<string,string>();
  draft.set(input.name,input.value);
  drafts.set(key,draft);
});
document.addEventListener('submit', event => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches(selectors)) return;
  const key = formKey(form), draft = drafts.get(key);
  if (draft && form.checkValidity()) queueMicrotask(() => { if (drafts.get(key) === draft) drafts.delete(key); });
});
export function restoreWorkoutDrafts(root: HTMLElement) {
  root.querySelectorAll<HTMLFormElement>(selectors).forEach(form => {
    const draft = drafts.get(formKey(form));
    for (const [name,value] of draft ?? []) {
      const field = form.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.value = value;
    }
  });
}
