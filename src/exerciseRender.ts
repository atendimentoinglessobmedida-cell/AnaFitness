import { renderPlano } from './views/plano';

const forms = (root: ParentNode) => Array.from(root.querySelectorAll<HTMLFormElement>('form[data-exercise-edit], form[data-progression]'));
const key = (form: HTMLFormElement) => form.dataset.exerciseEdit !== undefined ? 'edit:'+form.dataset.exerciseEdit : 'progress:'+form.dataset.progression;
export function refreshExercise(form: HTMLFormElement) {
 const view = document.getElementById('view');
 if (!view) return;
 const article = form.closest<HTMLElement>('.plan-exercise');
 if (!article) return;
 const oldKey = key(form);
 const editKey = article.querySelector<HTMLFormElement>('form[data-exercise-edit]')?.dataset.exerciseEdit;
 const scrollX = window.scrollX;
 const top = article.getBoundingClientRect().top;
 const active = document.activeElement;
 const focused = active instanceof HTMLElement && article.contains(active) ? active : null;
 const field = focused instanceof HTMLInputElement || focused instanceof HTMLTextAreaElement ? focused.name : null;
 const selection = focused instanceof HTMLInputElement || focused instanceof HTMLTextAreaElement ? [focused.selectionStart, focused.selectionEnd] : null;
 const open = Array.from(article.querySelectorAll<HTMLDetailsElement>('details')).map(d=>({label:d.querySelector('summary')?.textContent,open:d.open}));
 const fresh = document.createElement('div');
 renderPlano(fresh);
 const replacement = forms(fresh).find(f=>f.dataset.exerciseEdit===editKey && f.dataset.exerciseEdit!==undefined)?.closest<HTMLElement>('.plan-exercise');
 if (!replacement) return;
 for(const d of replacement.querySelectorAll<HTMLDetailsElement>('details')) {
   d.open = open.find(o=>o.label===d.querySelector('summary')?.textContent)?.open ?? d.open;
 }
 article.replaceWith(replacement);
 const targetForm = forms(replacement).find(f=>key(f)===oldKey) ?? forms(replacement).find(f=>f.dataset.exerciseEdit===editKey);
 const target = field ? Array.from(targetForm?.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>('input,textarea') ?? []).find(f=>f.name===field) : focused instanceof HTMLButtonElement ? targetForm?.querySelector<HTMLButtonElement>('button[type=submit]') : null;
 if(target) {
   target.closest('details')?.setAttribute('open','');
   target.focus({preventScroll:true});
   if(selection && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) && selection[0]!==null && selection[1]!==null) {
     try {target.setSelectionRange(selection[0],selection[1]);} catch { /* numeric inputs do not support text selection */ }
   }
 }
 window.scrollTo({left:scrollX,top:window.scrollY+replacement.getBoundingClientRect().top-top,behavior:'instant'});
}

export function refreshProgress(){const view=document.getElementById('view');if(!view)return;const fresh=document.createElement('div');renderPlano(fresh);for(const selector of ['.plan-progress','.plan-count']){const old=view.querySelector(selector),next=fresh.querySelector(selector);if(old&&next)old.replaceWith(next);}}
