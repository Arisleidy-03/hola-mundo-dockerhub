const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;

const pagina = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hola mundo</title>
    <style>
        body {
            max-width: 560px;
            margin: 80px auto;
            padding: 0 20px;
            font-family: Georgia, "Times New Roman", serif;
            color: #222;
            background: #faf8f5;
        }
        h1 {
            font-size: 40px;
            font-weight: normal;
            margin-bottom: 8px;
        }
        p {
            font-family: "Segoe UI", Arial, sans-serif;
            color: #555;
        }
        footer {
            margin-top: 48px;
            padding-top: 12px;
            border-top: 1px solid #e4ded6;
            font-family: Consolas, monospace;
            font-size: 13px;
            color: #8a7f72;
        }
    </style>
</head>
<body>
    <h1>Hola mundo</h1>
    <p>Aplicación web en Node.js ejecutándose dentro de un contenedor de Docker.</p>
    <footer>
        Contenedor: ${os.hostname()} &middot; Node ${process.version}<br>
        Versión: ${(process.env.VERSION || 'local').slice(0, 7)}<br>
        Arisleidy Melo &middot; 2025-1044
    </footer>
</body>
</html>`;

const servidor = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(pagina);
});

servidor.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
