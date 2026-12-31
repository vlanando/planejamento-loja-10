
const CACHE_NAME = "loja10-pet-v2";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {
      title: "Pet da Loja 10",
      body: event.data ? event.data.text() : "Você tem um novo aviso."
    };
  }

  const title = data.title || "Pet da Loja 10";

  const options = {
    body: data.body || "Confira suas tarefas!",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: data.tag || "loja10-aviso",
    data: {
      url: data.url || "/"
    },
    renotify: false
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  const url = new URL(
    event.notification.data?.url || "/",
    self.location.origin
  ).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(clients => {
      for (const client of clients) {
        if (client.url.startsWith(self.location.origin) && "focus" in client) {
          return client.focus();
        }
      }

      return self.clients.openWindow(url);
    })
  );
});
