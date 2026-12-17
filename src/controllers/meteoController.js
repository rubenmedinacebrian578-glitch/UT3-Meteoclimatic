function crearController(servicio) {
 return {
  actual: async (req,res) => {try {res.json(await servicio.actual());} catch(e){res.status(502).json({error:e.message});}},
  actualizar: async (req,res) => {try {res.json(await servicio.actualizar());} catch(e){res.status(502).json({error:e.message});}},
  acumulados: (req,res) => {try {res.json(servicio.acumulados());} catch(e){res.status(500).json({error:e.message});}}
 };
}
module.exports=crearController;
