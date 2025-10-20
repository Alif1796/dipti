const express = require('express');
const router= express.Router();
const bcrypt = require('express')


router.get("/", (req, res) => {
    res.json({massege:'Alif Khan Siam'});
});

//params

router.get("/student/:name/:roll/:gender", (req, res) => {
    const{name,roll,gender}= req.params;
    res.send(`Api is running on Name:${name},Roll:${roll},Gender:${gender}`)
})

router.get("/teacher{/:name}", (req, res) => {
    const name = req.params.name  ?? "Name Not Found";
    res.send(`Api is running on Name:${name}`)
})

//QUERY

router.get("/siam", (req, res) => {
    const {name,city} = req.query;
    res.send(`Api is running on Name:${name},City:${city}`)
})

//body

router.post("/kamal", (req, res) => {
    const {email,pass} = req.body;
    res.send(`Api is running on Email:${email},Pass:${pass}`)
})

//bcrypt

router.get("/hash/:pass", async (req, res) => {
    const { pass } = req.params;
    const hashed = await bcrypt.hash(pass, 10);
    res.json({ hashed });
});

module.exports = router;