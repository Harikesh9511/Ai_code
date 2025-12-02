const express = require('express');
require('dotenv').config()
const cors = require('cors');


const aiRoutes = require('./src/routes/ai.routes')

const app = express();
app.use(cors())

const PORT = process.env.PORT || 3001

app.use(express.json());

app.get('/', (req,res) => {
    res.send("index api")

})
app.use("/ai", aiRoutes);

app.listen(PORT,() => {
    console.log(`Server is running on ${PORT} Port`);
})