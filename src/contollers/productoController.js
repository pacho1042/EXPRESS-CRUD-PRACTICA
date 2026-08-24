import productos from "../data/productos.js";

export const obtenerProductos = (req,res)=>{

    res.json(productos);
};

export const obtenerProducto = (req,res)=>{
   
    const id = Number(req.params.id);

    const producto = productos.find(
        producto => producto.id === id
    );

    if(!producto){
        return res.status(404).json({

            mensaje:"Producto no encontrado"
        });
    }
    res.json(producto);
};

export const crearProducto = (req,res)=>{
    
    /**desestructuración del body extrae valores especificos
     *  y los guarda en variables individuales, las que se colocan entre llaves */
    const {nombre, precio} = req.body;
    const nuevoProducto = {
         id: productos.length+1,
         nombre,
         precio
    };
    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
};

export const actualizarProducto = (req,res)=>{

    console.log("hola actualizar")
    const id = Number(req.params.id);
    const producto = productos.find(
        producto=>producto.id===id
    );

    if(!producto){
        return res.status(404).json({
            mensaje: "producto para actualizar no encontrado"
        });
    }

    producto.nombre=req.body.nombre;
    producto.precio= req.body.precio;

    res.json(producto);

};
export const eliminarProducto = (req, res)=>{

    const id = Number(req.params.id);

    const indice = productos.findIndex(
          producto => producto.id===id
    );

    if(!indice){

        return res.status(404).json({
           mensaje: "Producto no encontrado"
        });
    }

    const productoEliminado = productos.splice(indice,1);

    res.status(301).json({
        mensaje : "Producto Eliminado",
        producto : productoEliminado[0]
    });


};
