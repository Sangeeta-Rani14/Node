const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

app.get('/data', (req, res) => {
// res.send('Hello sangeeta');
res.json({name: 'sangeeta', age: 24});

})
app.post('/header', (req, res) => {
    console.log(req.body)
res.send('Post request received');
})

app.get('/home', (req, res) => {
res.send('Hello World!');
})

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})

