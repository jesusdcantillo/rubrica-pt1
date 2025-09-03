import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Servidor funcionando.");
});

/*
    Tabla de rutas:
    GET /convert/celsius-to-fahrenheit/:value
    GET /convert/fahrenheit-to-celsius/:value
    GET /convert/km-to-miles/:value
*/

// Ruta #1 /convert/celsius-to-fahrenheit/:value. Para convertir Celsius a Fahrenheit.
app.get("/convert/celsius-to-fahrenheit/:value", (req, res) => {
    const celsius = parseFloat(req.params.value);
    if (isNaN(celsius)) return res.status(400).send("Valor inválido");
    const fahrenheit = (celsius * 9/5) + 32;
    res.json({celsius, fahrenheit});
});

// Ruta #2 /convert/fahrenheit-to-celsius/:value. Para convertir Fahrenheit a Celsius.
app.get("/convert/fahrenheit-to-celsius/:value", (req, res) => {
    const fahrenheit = parseFloat(req.params.value);
    if (isNaN(fahrenheit)) return res.status(400).send("Valor inválido");
    const celsius = (fahrenheit - 32) * 5/9;
    res.json({fahrenheit, celsius});
});

// Ruta #3 /convert/km-to-miles/:value. Para convertir kilómetros a millas.
app.get("/convert/km-to-miles/:value", (req, res) => {
    const km = parseFloat(req.params.value);
    if (isNaN(km)) return res.status(400).send("Valor inválido");
    const miles = km * 0.621371;
    res.json({km, miles});
});

app.listen(PORT, () => {
  console.log(`El servidor corriendo en http://localhost:${PORT}.`);
});