exports.getAdminUser = async (req, res) => {
  try {
    // Busca el usuario admin por rol
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      return res.status(404).json({ error: 'Admin no encontrado' });
    }
    res.json(admin);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};