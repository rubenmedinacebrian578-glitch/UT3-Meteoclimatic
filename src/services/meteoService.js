class MeteoService {
 constructor(repositorio, proveedor, codigo) { this.repositorio=repositorio; this.proveedor=proveedor; this.codigo=codigo; }
 async actualizar() {
  const lectura=await this.proveedor.obtenerDatosEstacion(this.codigo);
  const nueva=this.repositorio.guardar(lectura);
  return {lectura,nueva};
 }
 async actual() {return this.actualizar();}
 acumulados() {return {...this.repositorio.acumulados(this.codigo), historial:this.repositorio.historial(this.codigo)};}
}
module.exports=MeteoService;
