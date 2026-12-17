const { XMLParser } = require('fast-xml-parser');
const parser = new XMLParser({ignoreAttributes:false, parseTagValue:true});
function parsearXML(xml) {
 const s = parser.parse(xml)?.meteodata?.stations?.station;
 if (!s || !s.stationdata || !s.pubDate || !(s.id ?? s['@_id'])) throw new Error('XML de estación no válido');
 const d = s.stationdata;
 const numero = v => v == null || v === '' || !Number.isFinite(Number(v)) ? null : Number(v);
 return { estacion_id:String(s.id ?? s['@_id']), ubicacion:String(s.location ?? ''), fecha_publicacion:String(s.pubDate),
 temp_actual:numero(d.temperature?.now), temp_max:numero(d.temperature?.max), temp_min:numero(d.temperature?.min),
 humedad_actual:numero(d.humidity?.now), humedad_max:numero(d.humidity?.max), humedad_min:numero(d.humidity?.min),
 presion_actual:numero(d.barometre?.now), presion_max:numero(d.barometre?.max), presion_min:numero(d.barometre?.min),
 viento_actual:numero(d.wind?.now), viento_max:numero(d.wind?.max), viento_azimut:numero(d.wind?.azimuth), lluvia_total:numero(d.rain?.total) };
}
async function obtenerDatosEstacion(codigo) {
 const respuesta = await fetch(`https://www.meteoclimatic.net/feed/xml/${encodeURIComponent(codigo)}`, {signal:AbortSignal.timeout(15000)});
 if (!respuesta.ok) throw new Error(`Meteoclimatic: HTTP ${respuesta.status}`);
 return parsearXML(new TextDecoder('iso-8859-15').decode(await respuesta.arrayBuffer()));
}
module.exports = {obtenerDatosEstacion, parsearXML};
