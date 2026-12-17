import * as api from './api.js';
import * as ui from './ui.js';
const boton=document.getElementById('actualizar');
async function cargar(forzar=false){boton.disabled=true;ui.estado('Consultando estación...');let error='';try{const d=await (forzar?api.actualizar():api.actual());ui.mostrarActual(d.lectura);ui.estado(d.nueva?'Lectura guardada correctamente.':'La lectura ya estaba guardada.');}catch(e){error=e.message;ui.estado(error,true);}try{const d=await api.acumulados();ui.mostrarAcumulados(d);if(error&&d.historial.length){ui.mostrarActual(d.historial[0]);ui.estado(error+' — mostrando última lectura guardada.',true);}}catch(e){ui.estado(error || e.message,true);}finally{boton.disabled=false;}}
boton.addEventListener('click',()=>cargar(true));cargar();
