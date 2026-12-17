const MeteoRepository=require('./src/repositories/meteoRepository');
const MeteoService=require('./src/services/meteoService');
const proveedor=require('./src/providers/meteoclimaticProvider');
const crearApp=require('./src/app');
const codigo=process.env.ESTACION || 'ESCLM1300000013001A';
const servicio=new MeteoService(new MeteoRepository(),proveedor,codigo);
const puerto=process.env.PORT || 3000;
crearApp(servicio).listen(puerto,()=>console.log(`Aplicación disponible en http://localhost:${puerto}`));
