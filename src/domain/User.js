
class User {
  constructor(row) {
    this.id = row.id;
    this.nombre = row.nombre;
    this.usuario = row.usuario;
    this.password = row.password;
    this.email = row.email;
    this.fecha_creacion = row.fecha_creacion;
    this.usuario_creacion = row.usuario_creacion;
    this.fecha_modificacion = row.fecha_modificacion;
    this.usuario_modificacion = row.usuario_modificacion;
  }
}
module.exports = User;
