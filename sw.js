
// Leitor de Livros — guardado no aparelho. Gerado por
// export/build-export.ts; não edite à mão.
const APP_CACHE = "leitor-app-maincnvcjsgxjs";
const RUNTIME_CACHE = "leitor-runtime-v2";
const PRECACHE = ["./","./index.html","./main-cnvcjsgx.js","./main-reb54ppq.css"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter(
            (name) =>
              (name.startsWith("leitor-app-") && name !== APP_CACHE) ||
              // Runtime antigo guardava o modelo em dobro (~96 MB):
              // apaga pra liberar o disco da voz guardada de verdade.
              (name.startsWith("leitor-runtime-") && name !== RUNTIME_CACHE),
          )
          .map((name) => caches.delete(name)),
      ),
    ).then(() => self.clients.claim()),
  );
});

function withIsolation(response) {
  if (!response || response.status === 0 || response.type === "opaque") return response;
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "credentialless");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// Só o motor da voz e as fontes. O modelo (Hugging Face) fica no
// cache do app, uma cópia só — ver o comentário no topo do gerador.
const RUNTIME_HOSTS = new Set([
  "cdn.jsdelivr.net",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
]);

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.pathname.includes("/api/")) return;
  if (request.mode === "navigate") {
    // Página: rede primeiro (publicação nova entra), guardada se
    // estiver sem internet.
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          event.waitUntil(
            caches.open(APP_CACHE).then((cache) => cache.put("./index.html", copy)),
          );
          return withIsolation(response);
        })
        .catch(async () => {
          const cache = await caches.open(APP_CACHE);
          const saved = await cache.match("./index.html");
          return saved ? withIsolation(saved) : Response.error();
        }),
    );
    return;
  }
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !RUNTIME_HOSTS.has(url.hostname)) {
    return;
  }
  // Arquivo com hash e motor da voz: guardado primeiro, rede só na
  // primeira vez. (O modelo quem guarda é o app, uma cópia só.)
  event.respondWith(
    caches.open(sameOrigin ? APP_CACHE : RUNTIME_CACHE).then(async (cache) => {
      const saved = await cache.match(request, { ignoreSearch: false });
      if (saved) return withIsolation(saved);
      const response = await fetch(request);
      if (response.ok || response.type === "opaque") {
        event.waitUntil(cache.put(request, response.clone()).catch(() => undefined));
      }
      return withIsolation(response);
    }),
  );
});
