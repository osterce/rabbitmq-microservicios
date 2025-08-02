import express from "express";
const app = express();
const PORT = process.env.PORT || 3002;

app.get('/serviceB', ( req, res ) => {
  res.json({ msg: `Service B on port ${PORT}`})
});

app.listen( PORT, () => {
  console.log( `Service B esta corriendo en el puerto: ${PORT}`);
});