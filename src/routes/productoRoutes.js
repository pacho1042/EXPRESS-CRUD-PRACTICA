import express from "express";
import {obtenerProducto,
        obtenerProductos,
        crearProducto,
        actualizarProducto,
        eliminarProducto } from "../contollers/productoController.js";

/*se crea el router*/        
const router = express.Router();

/*se crea cada ruta*/
router.get("/",obtenerProductos);

router.get("/:id",obtenerProducto);

router.post("/",crearProducto);

router.put("/:id", actualizarProducto);

router.delete("/:id", eliminarProducto);

export default router;


