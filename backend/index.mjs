import express from 'express'
const app = express()
app.use(express.json())
const port = 3200
import concertsRoutes from './routes/concerts.mjs';
import artistesRoutes from './routes/artistes.mjs';

// Config des CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

// 'Activation' des routes des concerts et artites
app.use('/concerts', concertsRoutes)
app.use('/artistes', artistesRoutes)

app.get('/', (req, res) => {
  res.json('API pour notre app Vue-js 2')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
