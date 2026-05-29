const express = require('express');
const app = express();
const port =3000;

app.get('/',(req, res) =>{
	res.send ('Hello WOrld node y express');
});

app.listen(port,() => {
	console.log(`app escuchando en http://localhost:${port}`);

});
