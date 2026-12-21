# Sistema de Gestión de Tickets

Aplicación web para administrar tickets de soporte, permitiendo registrar, consultar, actualizar y dar seguimiento a incidencias y solicitudes mediante un sistema de autenticación y control de acceso por roles.

## 1. Cómo abordé el problema

El proyecto se desarrolló separando el frontend y el backend para mantener una arquitectura organizada y facilitar el mantenimiento.

Primero se implementó una API REST para gestionar los tickets y almacenar la información en MongoDB. Posteriormente, se desarrolló la interfaz web para consumir estos servicios y permitir la administración de los tickets de manera visual.

Finalmente, se incorporó un sistema de autenticación con usuarios y contraseñas, sesiones mediante JWT y permisos diferenciados según el rol del usuario.

Las principales funcionalidades son:

- Registro e inicio de sesión.
- Autenticación mediante tokens JWT.
- Dashboard con estadísticas de tickets.
- Creación, consulta y edición de tickets.
- Actualización del estado de los tickets.
- Filtros por estado y tipo.
- Notificaciones y ventanas modales.
- Control de acceso mediante roles de administrador y usuario.
- Eliminación de tickets exclusiva para administradores.

## 2. Decisiones técnicas

### Frontend
- React: construcción de la interfaz mediante componentes.
- Vite: configuración y servidor de desarrollo.
- Tailwind CSS: diseño y estilos.
- React Router DOM: navegación entre páginas y protección de rutas.
- Axios: comunicación con la API REST.
- Lucide React: iconografía.

### Backend
- Node.js: entorno de ejecución.
- Express: creación de la API REST.
- MongoDB Atlas: almacenamiento de información.
- Mongoose: modelado y validación de datos.
- bcryptjs: cifrado de contraseñas mediante hashes.
- JSON Web Token (JWT): autenticación y control de sesiones.

### Arquitectura y seguridad

- Separación del frontend y backend.
- Organización del backend mediante modelos, controladores, rutas y middleware.
- Validación de los datos de los tickets.
- Contraseñas almacenadas mediante hashes, nunca en texto plano.
- Rutas protegidas mediante JWT.
- Los usuarios registrados públicamente reciben automáticamente el rol `user`.
- La cuenta administradora inicial se crea mediante un script independiente.
- Las operaciones de eliminación están restringidas al rol `admin`.

## 3. ¿Qué mejoraría con más tiempo?

- Implementar búsqueda avanzada de tickets.
- Incorporar paginación para grandes cantidades de registros.
- Desarrollar un módulo de administración de usuarios.
- Agregar recuperación y cambio de contraseña.
- Mejorar las pruebas automatizadas del frontend y backend.
- Incorporar limitación de intentos de inicio de sesión y otras medidas de seguridad.
- Implementar un sistema de auditoría para registrar los cambios realizados en los tickets.
- administrar los tipo de roles para usuarios que solo puedan crear ticket.
- Preparar el despliegue en un entorno de producción.

## 4. Requisitos previos

Antes de ejecutar el proyecto se necesita:

- Node.js y npm.
- Una base de datos MongoDB, local o mediante MongoDB Atlas.
- Git.

## 5. Instalación y ejecución

El repositorio contiene dos carpetas principales: `frontend` y `backend`.

### Backend

1. Entrar en la carpeta:

```bash
cd backend
```

2. Instalar las dependencias:

```bash
npm install
```

3. Crear el archivo `.env` y configurar las variables de entorno indicadas en la siguiente sección.

4. Crear la cuenta administradora inicial:

```bash
node src/scripts/createAdmin.js
```

5. Iniciar el servidor:

```bash
npm run dev
```

El backend estará disponible en:

`http://localhost:3000`

### Frontend

1. Abrir otra terminal y entrar en la carpeta:

```bash
cd frontend
```

2. Instalar las dependencias:

```bash
npm install
```

3. Crear el archivo `.env` y configurar la URL de la API.

4. Iniciar el servidor:

```bash
npm run dev
```

El frontend estará disponible en:

`http://localhost:5173`

## 6. Variables de entorno

### Backend

Crear un archivo `backend/.env` con las siguientes variables:

```env
PORT=3000
MONGO_URI=tu_cadena_de_conexion_mongodb
JWT_SECRET=tu_clave_secreta_aleatoria
JWT_EXPIRES_IN=1h
ADMIN_USERNAME=admin
ADMIN_PASSWORD=tu_contrasena_segura
```

Descripción:

- `PORT`: puerto del servidor backend.
- `MONGO_URI`: cadena de conexión a MongoDB.
- `JWT_SECRET`: clave secreta para firmar y verificar los tokens JWT.
- `JWT_EXPIRES_IN`: tiempo de expiración de los tokens.
- `ADMIN_USERNAME`: nombre de usuario de la cuenta administradora inicial.
- `ADMIN_PASSWORD`: contraseña de la cuenta administradora inicial.

### Frontend

Crear un archivo `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Esta variable define la dirección base de la API que consume el frontend.

## 7. Autenticación y roles

El sistema contempla dos roles:

**Administrador (`admin`)**
- Consultar tickets.
- Crear tickets.
- Editar tickets.
- Cambiar estados.
- Eliminar tickets.

**Usuario (`user`)**
- Consultar tickets.
- Crear tickets.
- Editar tickets.
- Cambiar estados.

El registro público siempre asigna el rol `user`. La cuenta administradora inicial se genera mediante el script de configuración del backend.

## 8. Autor

Proyecto desarrollado como sistema de gestión de tickets utilizando React, Node.js, Express y MongoDB.