// Minimal service worker registration for create-react-app style builds
export function register() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
      navigator.serviceWorker.register('/service-worker.js').catch(function(err) {
        console.warn('Service worker registration failed:', err);
      });
    });
  }
}
