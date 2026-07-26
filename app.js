const express = require("express");

const cors = require("cors");

const multer = require("multer");

const path = require("path");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/imagenes", express.static("imagenes"));


let farmacia = [];

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "imagenes");

    },

    filename: (req, file, cb) => {

        const nombre = Date.now() + path.extname(file.originalname);

        cb(null, nombre);


    }

})

const upload = multer({ storage });

app.post(

    "/farmacia",
    upload.single("imagen"),
    (req, res) => {

        const NuevoFarmaco = {

            id: Date.now(),
            medicamento: req.body.medicamento,
            enfermedad: req.body.enfermedad,
            precio: req.body.precio,
            imagen: req.file.filename


        }

        const existe = farmacia.some(rep=> rep.medicamento === NuevoFarmaco.medicamento);

        if(existe){

            return res.status(409).json({mensaje: "Este producto ya estaba almacenado"});

        }

        farmacia.push(NuevoFarmaco);

        res.json(NuevoFarmaco);


    }
);


app.get("/farmacia/:medicamento", (req, res) => {

    const medicamento = req.params.medicamento.toLowerCase();

    const producto = farmacia.find(enc=> enc.medicamento.toLowerCase() === medicamento);

    if(!producto){

        return res.status(404).json({mensaje: "Producto no disponible"});
    }

    res.json(producto);


})


app.put("/farmacia/:id", (req, res) => {

    const id = Number(req.params.id);

    const identificar = farmacia.find(bus=> bus.id === id);

    const NuevoPrecio = Number(req.body.precio);

    identificar.precio = NuevoPrecio;

    res.json(identificar);


})


app.delete("/farmacia/:identificador", (req, res) => {


    const identificador = Number(req.params.identificador);

    
     const existe = farmacia.some(rep=> rep.id === identificador);

    if(!existe){

        return res.status(404).json({mensaje: "No existe este elemento"});

    }

    farmacia = farmacia.filter(quedate=> quedate.id !== identificador);

   res.json(farmacia);


})


app.get("/farmacia", (req, res) => {

    res.json(farmacia);


})











app.listen(3000, () => {
    console.log("Server Running... / 3000");
})