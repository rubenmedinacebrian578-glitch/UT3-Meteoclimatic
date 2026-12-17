const express=require('express');
const path=require('node:path');
const crearController=require('./controllers/meteoController');
const crearRoutes=require('./routes/meteoRoutes');
module.exports=function(servicio){const app=express(); app.use(express.json()); app.use('/api/meteo',crearRoutes(crearController(servicio))); app.use(express.static(path.join(__dirname,'../public'))); return app;};
