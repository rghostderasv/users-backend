const bcrypt = require('bcrypt');

module.exports = (userRepository) => async (data) => {
  if (await userRepository.findByUsername(data.usuario))
    throw new Error(`El usuario "${data.usuario}" ya existe.`);
  if (await userRepository.findByEmail(data.email))
    throw new Error(`El email "${data.email}" ya está registrado.`);

  const hashed = await bcrypt.hash(data.password, 10);
  return userRepository.create({ ...data, password: hashed });
};
