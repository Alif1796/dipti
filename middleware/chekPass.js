const chekPass = (req,res,next)=> {
 const {pass} = req.params;
 if(pass.length < 6){
  return res.status(400).json({error:'gdsvdasxbasyhxgbasuyh'})
 }

 next();
}

module.exports = chekPass;