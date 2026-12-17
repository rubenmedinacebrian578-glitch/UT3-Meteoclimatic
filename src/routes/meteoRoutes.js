const express=require('express');
module.exports=function(controller){const router=express.Router(); router.get('/actual',controller.actual); router.post('/actualizar',controller.actualizar); router.get('/acumulados',controller.acumulados); return router;};
