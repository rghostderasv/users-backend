const repo = require('../../infrastructure/repositories/userRepository');
const createUser = require('../../application/user/createUser')(repo);
const getUser = require('../../application/user/getUser')(repo);
const updateUser = require('../../application/user/updateUser')(repo);
const deleteUser = require('../../application/user/deleteUser')(repo);


exports.getAll = async (req, res) => {
  try {
    const data = await getUser();
    res.json(data);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.getById = async (req, res) => {
  try {
    const data = await getUser(req.params.id);
    if (!data) return res.status(404).json({ error: 'No encontrado' });
    res.json(data);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.create = async (req, res) => {
  try {
    const usuario_creacion = req.user?.usuario || 'system';
    const data = { ...req.body, usuario_creacion: usuario_creacion };

    const created = await createUser(data);

    res.status(201).json(created);
  } catch (e) { res.status(400).json({ error: e.message }); }
};

exports.update = async (req, res) => {
  try {
    const updated = await updateUser(parseInt(req.params.id,10), req.body);
    res.json(updated);
  } catch (e) { res.status(400).json({ error: e.message }); }
};

exports.remove = async (req, res) => {
  try {
    await deleteUser(parseInt(req.params.id,10));
    res.json({ ok: true });
  } catch (e) { res.status(400).json({ error: e.message }); }
};
