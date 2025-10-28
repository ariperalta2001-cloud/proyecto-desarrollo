// Importamos los modelos que ya tenemos (de Sequelize y Mongoose)
const User = require('../models/UserSQL');     // Modelo principal de usuarios (MySQL)
const Product = require('../models/Product');   // Modelo de productos (MySQL)
const UserMongo = require('../models/UserMongo'); // Modelo de respaldo (MongoDB)

// Creamos un objeto donde cada clave coincide EXACTAMENTE con una operación del Schema
module.exports = {
    // === RESOLVERS PARA RootQuery ===

    // users(): Se ejecuta cuando se pide la consulta 'users' del schema
    users: async () => {
        console.log("GraphQL Resolvers: Ejecutando 'users'"); // Log para saber que se llamó
        try {
            // Usa Sequelize para buscar todos los usuarios en MySQL, excluyendo la contraseña
            const usersList = await User.findAll({ attributes: { exclude: ['password'] } });
            console.log(`GraphQL Resolvers: Encontrados ${usersList.length} usuarios.`);
            return usersList; // Devuelve la lista que coincide con el tipo [User!]! del schema
        } catch (err) {
            console.error("GraphQL Resolvers: Error en 'users':", err);
            // Si hay un error en la BD, lanzamos un error que GraphQL capturará y enviará al cliente
            throw new Error('Ocurrió un error al consultar los usuarios.');
        }
    },
    // products(): Se ejecuta para la consulta 'products'
    products: async () => {
        console.log("GraphQL Resolvers: Ejecutando 'products'");
        try {
            const productsList = await Product.findAll(); // Busca todos los productos en MySQL
            console.log(`GraphQL Resolvers: Encontrados ${productsList.length} productos.`);
            return productsList; // Devuelve la lista que coincide con [Product!]!
        } catch (err) {
            console.error("GraphQL Resolvers: Error en 'products':", err);
            throw new Error('Ocurrió un error al consultar los productos.');
        }
    },

    // === RESOLVERS PARA RootMutation ===

    // createUser(): Se ejecuta cuando se llama a la mutación 'createUser'
    // Recibe un objeto 'args' que contiene los argumentos definidos en el schema ({userInput})
    createUser: async ({ userInput }) => {
        console.log("GraphQL Resolvers: Ejecutando 'createUser' para:", userInput.correo);
        try {
            // 1. Verificar si ya existe en MySQL (nuestra fuente principal)
            const existingUser = await User.findOne({ where: { correo: userInput.correo } });
            if (existingUser) {
                // Si ya existe, lanzamos un error específico
                throw new Error('El correo electrónico ya está registrado.');
            }

            // 2. Crear en MySQL usando Sequelize (el hook en UserSQL encripta la contraseña)
            const newUser = await User.create(userInput);
            console.log("GraphQL Resolvers: Usuario creado en MySQL, ID:", newUser.id);

            // 3. Crear respaldo en MongoDB usando Mongoose (el hook en UserMongo encripta la contraseña)
            await UserMongo.create(userInput);
            console.log("GraphQL Resolvers: Respaldo de usuario creado en MongoDB.");

            // 4. Devolver el usuario recién creado (como pide el schema: User!)
            // Sequelize no devuelve la contraseña por defecto después de crear
            return newUser;
        } catch (err) {
            console.error("GraphQL Resolvers: Error en 'createUser':", err);
            if (err.message.includes('ya está registrado')) throw err; // Reenviar error específico
            throw new Error('Ocurrió un error al crear el usuario.'); // Error genérico
        }
    },
    // updateUser(): Se ejecuta para la mutación 'updateUser'
    // Recibe los argumentos {id, userUpdateInput}
    updateUser: async ({ id, userUpdateInput }) => {
        console.log("GraphQL Resolvers: Ejecutando 'updateUser' para ID:", id);
        try {
            const user = await User.findByPk(id); // Buscar en MySQL por ID
            if (!user) {
                // Si no se encuentra, lanzar error
                throw new Error('Usuario no encontrado.');
            }
            await user.update(userUpdateInput); // Aplicar cambios
            console.log("GraphQL Resolvers: Usuario actualizado, ID:", id);
            return user; // Devolver usuario actualizado (como pide el schema: User)
        } catch (err) {
            console.error("GraphQL Resolvers: Error en 'updateUser':", err);
            if (err.message.includes('no encontrado')) throw err;
            throw new Error('Ocurrió un error al actualizar el usuario.');
        }
    },
    // deleteUser(): Se ejecuta para la mutación 'deleteUser'
    // Recibe el argumento {id}
    deleteUser: async ({ id }) => {
        console.log("GraphQL Resolvers: Ejecutando 'deleteUser' para ID:", id);
        try {
            const userFound = await User.findByPk(id); // Buscar en MySQL
            if (!userFound) {
                throw new Error('Usuario no encontrado.');
            }
            await userFound.destroy(); // Eliminar
            console.log("GraphQL Resolvers: Usuario eliminado, ID:", id);
            // Devolver mensaje de confirmación (como pide el schema: String!)
            return `Usuario con ID ${id} eliminado exitosamente.`;
        } catch (err) {
            console.error("GraphQL Resolvers: Error en 'deleteUser':", err);
            if (err.message.includes('no encontrado')) throw err;
            throw new Error('Ocurrió un error al eliminar el usuario.');
        }
    }
};

