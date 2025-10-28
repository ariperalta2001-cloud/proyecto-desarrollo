const { buildSchema } = require('graphql');

// Definimos la estructura completa de nuestra API GraphQL
module.exports = buildSchema(`
    # --- TIPOS DE DATOS ---
    type User {
        id: ID!
        nombre: String!
        apellidos: String!
        correo: String!
        numeroDeTelefono: String!
    }
    type Product {
        id: ID!
        nombre: String!
        precio: Float!
        stock: Int!
    }

    # --- TIPOS DE ENTRADA ---
    input UserInput {
        nombre: String!
        apellidos: String!
        correo: String!
        numeroDeTelefono: String!
        password: String!
    }
    input UserUpdateInput {
        nombre: String
        apellidos: String
        correo: String
        numeroDeTelefono: String
    }

    # --- QUERIES (Leer) ---
    type RootQuery {
        users: [User!]!
        products: [Product!]!
    }

    # --- MUTATIONS (Escribir) ---
    type RootMutation {
        createUser(userInput: UserInput!): User!
        updateUser(id: ID!, userUpdateInput: UserUpdateInput!): User
        deleteUser(id: ID!): String!
    }

    # --- ESQUEMA RAÍZ ---
    schema {
        query: RootQuery
        mutation: RootMutation
    }
`);

