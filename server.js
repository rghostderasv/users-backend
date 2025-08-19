
require('dotenv').config();
const express = require('express');
const cors = require('cors');


const userRoutes = require('./src/interfaces/routes/userRoutes');
const authRoutes = require('./src/interfaces/routes/authRoutes'); // ✅ importar rutas de login
const errorHandler = require('./src/shared/errorHandler');

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Usar las rutas
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes); // ✅ habilita POST /login

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


