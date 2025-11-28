const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

function validarCedula(cedula) {
    cedula = cedula.trim().replace(/[-\s]/g, "");

    if (cedula.length < 2 || isNaN(cedula)) {
        return { valido: false, mensaje: "Formato inválido" };
    }

    let digitos = cedula.split("").map(Number);
    let verificador = digitos.pop();

    let suma = 0;
    let alternar = true;

    for (let i = digitos.length - 1; i >= 0; i--) {
        let n = digitos[i];
        if (alternar) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        suma += n;
        alternar = !alternar;
    }

    let digitoCalculado = (10 - (suma % 10)) % 10;

    const valido = digitoCalculado === verificador;

    return {
        valido,
        mensaje: valido ? "LA CÉDULA ES CORRECTA" : "LA CÉDULA ES INCORRECTA"
    };
}

app.get("/validar/:cedula", (req, res) => {
    const cedula = req.params.cedula;
    const resultado = validarCedula(cedula);
    res.json(resultado);
});

app.listen(3000, () => {
    console.log("Servicio Web funcionando en http://localhost:3000");
});
