module.exports = (userRepository) => async (id) => {
  const existing = await userRepository.getById(id);
  if (!existing) throw new Error('Usuario no encontrado');
  await userRepository.remove(id);
  return { ok: true };
};
