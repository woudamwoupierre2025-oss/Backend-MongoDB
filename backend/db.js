 const mongoose = require('mongoose');

// Connexion à la base de données
const connectDB = async () => {
    try {
        mongoose.set('strictQuery', false);

        await mongoose.connect(process.env.MONGO_URL);
        console.log("✅ MongoDB connecté avec succès !");
    } catch (error) {
        console.error("❌ Erreur de connexion MongoDB :", error.message);
        process.exit();
    }
};

module.exports = connectDB;
