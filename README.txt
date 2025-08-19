# Backend API - Node.js + SQL Server + JWT

Este proyecto expone una API RESTful para autenticación de usuarios usando Node.js, Express, JWT y SQL Server.

========================

▶️ Cómo iniciar el backend

1. Instala las dependencias:

   npm install

🛠️ Dependencias principales

- express
- mssql
- dotenv
- bcrypt
- jsonwebtoken

2. Crea un archivo `.env` en la raíz del proyecto con este contenido:

   PORT=3000  
   DB_HOST=localhost  
   DB_USER=sa  
   DB_PASSWORD=tu_contraseña  
   DB_NAME=api_usuarios  
   DB_PORT=1433  
   JWT_SECRET=miclaveultrasecreta  
   JWT_EXPIRES_IN=1d  

3. Inicia el servidor:

   npm start

========================

🔐 Endpoints disponibles

Método: POST  
Ruta: /api/auth/login  
Descripción: Iniciar sesión con email y contraseña

Método: POST  
Ruta: /api/users  
Descripción: Registrar nuevo usuario

Método: GET  
Ruta: /api/users  
Descripción: Obtener usuarios (requiere JWT)

========================


