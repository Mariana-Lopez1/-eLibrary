require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database')

const port = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(port, () => console.log(`API en http://localhost:${port}`));
    })
    .catch((error) => {
        console.error(`No se pudo conectar a MOngoDB: `, error.message);
        process.exit(1);
    }); 
