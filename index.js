const express = require('express')
const api = express()
const port = 3000

api.get('/hello', (req, res) => {
  res.send('Hello World!')
})

api.listen(port, () => {
  console.log(`API está ouvindo a porta ${port}`)
})