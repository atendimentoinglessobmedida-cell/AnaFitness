declare const __ANA_RELEASE__: string;

if ('serviceWorker' in navigator && window.isSecureContext && import.meta.env.PROD) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register(new URL(`${import.meta.env.BASE_URL}sw.js`, document.baseURI), {updateViaCache:'none'});
      const controls = document.createElement('footer');
      const check = document.createElement('button');
      const status = document.createElement('span');
      check.className = 'button';
      check.type = 'button';
      check.textContent = 'Verificar atualizações';
      status.setAttribute('role', 'status');
      controls.append('Versão ' + __ANA_RELEASE__ + ' ', check, ' ', status);
      document.body.append(controls);

      const announce = () => {
        const worker = registration.waiting;
        if (!worker || !navigator.serviceWorker.controller || document.getElementById('pwa-update')) return;
        const button = document.createElement('button');
        button.id = 'pwa-update';
        button.className = 'button';
        button.textContent = 'Atualização disponível. Salve o treino e clique para atualizar';
        button.onclick = () => {
          navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), {once:true});
          worker.postMessage('ACTIVATE_UPDATE');
        };
        document.body.prepend(button);
      };
      registration.addEventListener('updatefound', () => registration.installing?.addEventListener('statechange', announce));
      announce();
      check.onclick = async () => {
        check.disabled = true;
        status.textContent = 'Verificando atualizações…';
        try {
          await registration.update();
          const installing = registration.installing;
          if (installing && !['installed', 'redundant', 'activated'].includes(installing.state)) {
            await new Promise<void>(resolve => {
              const onChange = () => {
                if (!['installed', 'redundant', 'activated'].includes(installing.state)) return;
                installing.removeEventListener('statechange', onChange);
                resolve();
              };
              installing.addEventListener('statechange', onChange);
              onChange();
            });
          }
          announce();
          status.textContent = registration.waiting ? 'Nova versão disponível.' : 'Você está usando a versão disponível.';
        } catch {
          status.textContent = 'Não foi possível verificar. Confira a conexão.';
        } finally {
          check.disabled = false;
        }
      };
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) void registration.update().catch(() => {});
      });
    } catch {
      // A primeira visita pode ocorrer sem acesso à rede.
    }
  }, {once:true});
}
