import express from "express";
const app = express();
const PORT = process.env.PORT || 3003;

app.get('/serviceC', ( req, res ) => {
  res.json({ msg: `Service C on port ${PORT}`})
});

app.listen( PORT, () => {
  console.log( `Service C esta corriendo en el puerto: ${PORT}`);
});