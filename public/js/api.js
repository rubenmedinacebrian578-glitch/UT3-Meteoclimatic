async function consultar(ruta, metodo='GET') {const r=await fetch('/api/meteo/'+ruta,{method:metodo});const datos=await r.json();if(!r.ok)throw new Error(datos.error || 'Error de consulta');return datos;}
export const actual=()=>consultar('actual');
export const actualizar=()=>consultar('actualizar','POST');
export const acumulados=()=>consultar('acumulados');
