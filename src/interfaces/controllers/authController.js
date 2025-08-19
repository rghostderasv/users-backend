const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const repo = require('../../infrastructure/repositories/userRepository');

exports.login = async (req, res) => {
  try {
    const { usuario, password } = req.body;
    const user = await repo.findByUsername(usuario);
    if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Credenciales inválidas' });

    const token = jwt.sign({ usuario: user.usuario, id: user.id },
      process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || '1d' });

    res.json({ token });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
