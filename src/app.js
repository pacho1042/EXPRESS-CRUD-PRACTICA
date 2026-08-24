import express from "express";
import productoRoutes from "./routes/productoRoutes.js";
import logger from "./middleware/logger.js";

const app = express();
const PORT = 3000;

/*Middleware*/
app.use(express.json());

app.use(logger);

/*registro de rutas*/
app.get("/", (req, res) => {

    res.json({
        mensaje: "API funcionando correctamente"
    });

});

app.use("/api/productos", productoRoutes);

/*Iniciar el servidor*/

app.listen(PORT, () => {

    console.log(
        `Servidor ejecutándose en http://localhost:${PORT}`
    );

});


