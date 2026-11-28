import {backup, saveStoredState} from './backup';
import {notify} from './feedback';
import {state, saveListeners} from './state';
import {emptyProduct,type ProductData} from './productWeek';

export const productData = () => state.productV2 ?? emptyProduct();
export function commitProduct(next:ProductData) {
 try {
  if (state.productV2 && state.productV2.version !== 1) throw new Error('Versão de planejamento desconhecida.');
  if(!state.productV2)backup('migration');
  saveStoredState({...state,productV2:next});
 } catch(error) {
  notify(error instanceof Error ? 'Não foi possível salvar. '+error.message : 'Não foi possível salvar. Seus registros foram preservados.');
  return false;
 }
 state.productV2=next;
 for(const listener of saveListeners){try{listener();}catch{/* o estado já foi salvo */}}
 return true;
}
