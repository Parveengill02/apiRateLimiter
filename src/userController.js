const data=async(req,res)=>{
    try{
      const{name,email,message}=req.body;
      if(!name || !email || !message){
        return res.status(400).json({message:"all fields  required"});
      }
       return res.status(200).json({
        success:true,
        message:"Message sent"
    });
    }
    catch(err){
        return res.status(401).json({
        success:false,
        message:"Error occured",
        error:err.message
    })
}
}

const api=async(req,res)=>{
    try{
      const{name,email,message}=req.body;
      if(!name || !email || !message){
        return res.status(400).json({message:"all fields  required"});
      }
       return res.status(200).json({
        success:true,
        message:"Message sent"
    });
    }
    catch(err){
        return res.status(401).json({
        success:false,
        message:"Error occured",
        error:err.message
    })
}
}

module.exports={
    data,
    api
}