import { init } from "./offline-caching.js";
init();

const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('sw.js', { scope: '/day-2/' });
      console.log(registration);
    } catch (error) {
      console.log(error);
    }
  }
};
registerServiceWorker();