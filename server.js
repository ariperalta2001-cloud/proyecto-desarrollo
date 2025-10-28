const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// --- Importaciones DB ---
const connectDB = require('./config/db');
const { connectSQL } = require('./config/db_sql');

// --- 1. Importaciones GraphQL (NUEVO) ---
const { graphqlHTTP } = require('express-graphql'); // El middleware
const graphqlSchema = require('./graphql/schema');   // Nuestro Schema ("menú")
const graphqlResolvers = require('./graphql/resolvers'); // Nuestros Resolvers ("cocina")

// --- Importar Modelos (necesarios para la conexión inicial y resolvers) ---
require('./models/Product');
require('./models/UserSQL');
require('./models/UserMongo'); // Asegura que Mongoose conozca este modelo

dotenv.config();
connectDB();
connectSQL();

const app = express();
app.use(cors());
app.use(express.json()); // Para la API REST

// --- 2. Endpoint GraphQL (NUEVO) ---
// Le decimos a Express: cualquier petición a "/graphql"...
// ...pásala al middleware graphqlHTTP, configurado con nuestro schema y resolvers.
app.use('/graphql', graphqlHTTP({
  schema: graphqlSchema,
  rootValue: graphqlResolvers,
  graphiql: true, // ¡IMPORTANTE! Activa la interfaz GraphiQL para pruebas
}));

// --- 3. Rutas API REST (Se mantienen intactas y funcionales) ---
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

app.get('/', (req, res) => res.send('API funcionando con REST y GraphQL...')); // Mensaje actualizado

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));

