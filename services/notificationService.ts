import { NotificationPayload } from '../types.ts';

export const checkPermission = (): NotificationPermission => {
  if (!('Notification' in window)) {
    console.error("This browser does not support desktop notification");
    return 'denied';
  }
  return Notification.permission;
};

export const requestPermission = async (): Promise<NotificationPermission> => {
  if (!('Notification' in window)) {
    return 'denied';
  }
  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (error) {
    console.error("Error requesting permission", error);
    return 'denied';
  }
};

export const sendNotification = async (payload: NotificationPayload) => {
  if (Notification.permission !== 'granted') {
    console.warn('Notification permission not granted');
    return;
  }

  const title = payload.title;
  // Using 'any' type because 'vibrate' is not always present in NotificationOptions definition in some environments
  const options: any = {
    body: payload.body,
    icon: payload.icon || 'https://cdn-icons-png.flaticon.com/512/3209/3209994.png',
    badge: 'https://cdn-icons-png.flaticon.com/512/3209/3209994.png',
    data: { url: payload.url },
    requireInteraction: true, // Keeps notification on screen until user interacts
    vibrate: [200, 100, 200], // Vibration pattern for mobile devices
    tag: 'push-notify-pro', // Replaces older notifications with same tag
    renotify: true, // Alerts the user again even if a notification with the same tag is replaced
  };

  try {
    // 1. Try to use Service Worker (Best for PWA/Mobile)
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration && 'showNotification' in registration) {
      await registration.showNotification(title, options);
      return;
    }
  } catch (e) {
    console.debug("Service Worker notification failed or unavailable, falling back to main thread.", e);
  }

  // 2. Fallback to Main Thread Notification API (Works for simple web apps)
  try {
    const notification = new Notification(title, options);
    notification.onclick = (event) => {
      event.preventDefault();
      if (payload.url) {
        window.open(payload.url, '_blank');
      }
      notification.close();
    };
  } catch (e) {
    console.error("Notification failed", e);
  }
};