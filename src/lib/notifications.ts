import { toast } from "sonner";

export const registerServiceWorker = async () => {
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js");
      console.log("Syndicate PWA Service Worker Registered:", reg.scope);
    } catch (err) {
      console.log("Service Worker Notice:", err);
    }
  }
};

export const requestNotificationPermission = async () => {
  if (typeof window === "undefined" || !("Notification" in window)) {
    toast.error("NOTIFICATIONS UNSUPPORTED", {
      description: "Your browser does not support Web Push Notifications."
    });
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      toast.success("PUSH NOTIFICATIONS ACTIVE", {
        description: "You will receive real-time Syndicate alerts and daily drops."
      });
      return true;
    } else {
      toast("NOTIFICATIONS BLOCKED", {
        description: "Enable notifications in browser settings for daily drop alerts."
      });
      return false;
    }
  } catch (error) {
    console.error("Notification permission error:", error);
    return false;
  }
};

export const triggerLocalNotification = (title: string, body: string, url: string = "/") => {
  if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: "/favicon.ico",
      data: { url }
    });
  }
};
