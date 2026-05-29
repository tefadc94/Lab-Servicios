const express = require('express');
const app = express();
const port =3000;

app.get('/',(req, res) =>{
	res.send ('Funciona auto pull??');
});

app.listen(port,() => {
	console.log(`app escuchando en http://localhost:${port}`);

});
