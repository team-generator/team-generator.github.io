// Bridges the service worker registration (src/index.js) and the UI that
// offers the update (App.js). The update can be detected before React mounts,
// so the pending registration is kept until someone subscribes.

let pending = null;
const listeners = new Set();

export function notifyUpdate(registration) {
    pending = registration;
    listeners.forEach(listener => listener(registration));
}

export function onUpdateAvailable(listener) {
    listeners.add(listener);
    if (pending) listener(pending);
    return () => listeners.delete(listener);
}

// Activates the waiting service worker and reloads once it takes control,
// so the page runs the new version.
export function applyUpdate(registration) {
    const waiting = registration && registration.waiting;
    if (!waiting) {
        window.location.reload();
        return;
    }
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloaded) return;
        reloaded = true;
        window.location.reload();
    });
    waiting.postMessage({type: 'SKIP_WAITING'});
}
