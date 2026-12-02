
import express from "express";

const app = express();

//middleware para recibir body 
//codigo  que se utiliza antes que se ejecute la particion 

app.use(express.json());

app.get("/", (req, res) => {
    res.send("<h1>Hola, Mundo!</h1>");
});

const usuarios = [
    { id: 1, nombre: "juan" },
    { id: 2, nombre: "ana" },
];

// GET TODOS LOS USUARIOS
app.get("/usuarios", (req, res) => {
    res.json(usuarios);
});

// GET USUARIO POR ID
app.get("/usuarios/:id", (req, res) => {
    const usuarioId = parseInt(req.params.id);

    const usuario = usuarios.find((u) => u.id === usuarioId);

    if (!usuario) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    console.log(usuario);

    res.json(usuario);
});

// POST CREAR UN NUEVO USUARIO
app.post("/usuarios", (req, res) => {
    const nuevoUsuario = {
        id: usuarios.length + 1,
        ...req.body,
    };

    usuarios.push(nuevoUsuario);

    res.json(nuevoUsuario);
});

// PUT actualizar un usuario 
app.put('/usuarios/:id', (req, res) => {
    const usuarioId = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex((u) => u.id === usuarioId);

    console.log({usuarioIndex});
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`servidores escuchando en: http://localhost:${PORT}`);
});

