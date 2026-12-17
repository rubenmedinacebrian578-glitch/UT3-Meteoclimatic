const Database = require('better-sqlite3');
const fs = require('node:fs');
const path = require('node:path');
class MeteoRepository {
 constructor(archivo='meteo.db') {
  this.db = new Database(archivo);
  this.db.exec(fs.readFileSync(path.join(__dirname,'../schema.sql'),'utf8'));
 }
 guardar(d) {
  return this.db.prepare(`INSERT INTO lecturas (estacion_id,ubicacion,fecha_publicacion,temp_actual,temp_max,temp_min,humedad_actual,humedad_max,humedad_min,presion_actual,presion_max,presion_min,viento_actual,viento_max,viento_azimut,lluvia_total) VALUES (@estacion_id,@ubicacion,@fecha_publicacion,@temp_actual,@temp_max,@temp_min,@humedad_actual,@humedad_max,@humedad_min,@presion_actual,@presion_max,@presion_min,@viento_actual,@viento_max,@viento_azimut,@lluvia_total) ON CONFLICT(estacion_id,fecha_publicacion) DO NOTHING`).run(d).changes > 0;
 }
 historial(codigo) { return this.db.prepare('SELECT * FROM lecturas WHERE estacion_id = ? ORDER BY id DESC LIMIT 20').all(codigo); }
 acumulados(codigo) { return this.db.prepare('SELECT AVG(temp_actual) AS temperatura_media, MAX(temp_max) AS temperatura_maxima, MIN(temp_min) AS temperatura_minima, MAX(lluvia_total) AS lluvia_maxima, COUNT(*) AS total FROM lecturas WHERE estacion_id = ?').get(codigo); }
 cerrar() {this.db.close();}
}
module.exports = MeteoRepository;
