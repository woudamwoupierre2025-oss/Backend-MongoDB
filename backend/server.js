const express = require('express');
const connectDB = require('./db');
require('dotenv').config();
const port = process.env.PORT || 5000;
const host = process.env.HOST || '0.0.0.0';


// Importation de la connexion à la base de données
const startServer = async () => {
    await connectDB();
    

    const app = express();

    // Simple CORS headers so Postman / VSCode REST clients can connect
    app.use((req, res, next) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
        if (req.method === 'OPTIONS') return res.sendStatus(200);
        next();
    });

    // Middleware pour traiter les donnees de la requete
    app.use(express.json());
    app.use(express.urlencoded({ extended : false }));


    app.use('/post', require('./routes/post.routes'));




    // Pour lancer le server
    app.listen(port, host, () => 
        console.log(`Server is running on ${host}:${port}`));
};

startServer();
