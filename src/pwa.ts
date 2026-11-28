if ('serviceWorker' in navigator && window.isSecureContext && import.meta.env.PROD) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {updateViaCache:'none'});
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
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) void registration.update().catch(() => {});
      });
    } catch {
      // A primeira visita pode ocorrer sem acesso à rede.
    }
  }, {once:true});
}
