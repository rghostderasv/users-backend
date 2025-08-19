module.exports = (userRepository) => async (id) => {
  return id ? userRepository.getById(id) : userRepository.getAll();
};
