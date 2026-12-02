/* Solo códigos editoriales declarados en el enlace de origen. */
const GWAOrigen = (() => {
  const canales = {ig:'instagram', instagram:'instagram', fb:'facebook', facebook:'facebook', meta:'meta', tiktok:'tiktok', youtube:'youtube', youtube_shorts:'youtube', telegram:'telegram', linkedin:'linkedin', whatsapp:'whatsapp', whatsapp_estado:'whatsapp', google_maps:'google_maps', email:'correo', correo:'correo', web:'web'};
  const formatos = ['reel','short','video','carrusel','historia','estado','publicacion','perfil','formulario','mapa','boletin'];
  const campanas = ['talento-latino','ferias-gwa','campus-gwa','ofertas-gwa'];
  function leer(query) {
    const p = new URLSearchParams(query);
    const codigo = (p.get('utm_source') || '').toLowerCase();
    if (!Object.hasOwn(canales,codigo)) return null;
    const origen = {canal:canales[codigo]};
    const formato = (p.get('utm_content') || '').toLowerCase();
    const campana = (p.get('utm_campaign') || '').toLowerCase();
    if (formatos.includes(formato)) origen.formato=formato;
    if (campanas.includes(campana)) origen.campana=campana;
    return origen;
  }
  function enlace(destino, origen) {
    const url = new URL(destino,location.href);
    if (origen) {
      url.searchParams.set('utm_source',origen.canal);
      if (origen.formato) url.searchParams.set('utm_content',origen.formato);
      if (origen.campana) url.searchParams.set('utm_campaign',origen.campana);
    }
    return url.href;
  }
  return {leer,enlace};
})();
