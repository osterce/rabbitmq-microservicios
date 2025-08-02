import express from "express";
const app = express();
const PORT = process.env.PORT || 3001;

app.get('/serviceA', ( req, res ) => {
  res.json({ msg: `Service A on port ${PORT}`})
});

app.listen( PORT, () => {
  console.log( `Service A esta corriendo en el puerto: ${PORT}`);
});