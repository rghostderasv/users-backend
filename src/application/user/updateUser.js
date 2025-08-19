module.exports = (userRepository) => async (id, data) => {
  const existing = await userRepository.getById(id);
  if (!existing) throw new Error('Usuario no encontrado');
  return userRepository.update(id, data);
};
