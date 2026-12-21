// Marvel Champions · Administración — creada por Virutas
// Solo sirve para que el navegador reconozca la app como instalable. No guarda nada en caché,
// así siempre se carga la última versión; si no hay conexión muestra un aviso.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate")return;
  e.respondWith(fetch(e.request).catch(()=>new Response(
    '<meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#15171c;color:#fff;text-align:center;padding:60px 20px"><h2>Sin conexión</h2><p>La administración necesita internet. Vuelve a abrirla cuando tengas conexión.</p>',
    {headers:{"Content-Type":"text/html;charset=utf-8"}})))});
