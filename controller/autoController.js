const bcrypt = require('bcrypt');

const hashPass = async(req, res) => {
    const {pass} = req.params;
    const hashed = await bcrypt.hash(pass , 10);
    res.json({hashed})
};

module.exports={hashPass};