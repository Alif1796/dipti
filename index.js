const express = require('express');
const app = express();

const cors = require('cors');
app.use(cors({
    origin:"*",
    methods:['GET','PUT','POST','PATCH','DELETE'],
    allowedHeaders:['Content-Type','Authorization']
}));

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded());
require('dotenv').config();

const apiRouter = require("./router/api");
app.use(`/${process.env.VERSION}/api`, apiRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`)
})

