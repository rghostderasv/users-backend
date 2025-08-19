const { poolPromise, sql } = require('../../config/db');
const User = require('../../domain/User');

const userRepository = {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM usuarios ORDER BY id DESC');
    return result.recordset.map(r => new User(r));
  },

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM usuarios WHERE id=@id');
    return result.recordset[0] ? new User(result.recordset[0]) : null;
  },

  async findByUsername(usuario) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('usuario', sql.NVarChar, usuario)
      .query('SELECT * FROM usuarios WHERE usuario=@usuario');
    return result.recordset[0] || null;
  },

  async findByEmail(email) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('email', sql.NVarChar, email)
      .query('SELECT * FROM usuarios WHERE email=@email');
    return result.recordset[0] || null;
  },

  async create(data) {
    const pool = await poolPromise;
    const q = `
      INSERT INTO usuarios (nombre, usuario, password, email, fecha_creacion, usuario_creacion)
      OUTPUT inserted.*
      VALUES (@nombre, @usuario, @password, @email, GETDATE(), @usuario_creacion)
    `;
    const result = await pool.request()
      .input('nombre', sql.NVarChar, data.nombre)
      .input('usuario', sql.NVarChar, data.usuario)
      .input('password', sql.NVarChar, data.password)
      .input('email', sql.NVarChar, data.email)
      .input('usuario_creacion', sql.NVarChar, data.usuario_creacion || data.usuario)
      .query(q);
    return new User(result.recordset[0]);
  },

  async update(id, data) {
    const pool = await poolPromise;
    const q = `
      UPDATE usuarios
      SET nombre=@nombre,
          email=@email,
          fecha_modificacion=GETDATE(),
          usuario_modificacion=@usuario_modificacion
      OUTPUT inserted.*
      WHERE id=@id
    `;
    const result = await pool.request()
      .input('id', sql.Int, id)
      .input('nombre', sql.NVarChar, data.nombre)
      .input('email', sql.NVarChar, data.email)
      .input('usuario_modificacion', sql.NVarChar, data.usuario_modificacion || data.usuario)
      .query(q);
    return result.recordset[0] ? new User(result.recordset[0]) : null;
  },

  async remove(id) {
    const pool = await poolPromise;
    await pool.request().input('id', sql.Int, id).query('DELETE FROM usuarios WHERE id=@id');
  }
};

module.exports = userRepository;
