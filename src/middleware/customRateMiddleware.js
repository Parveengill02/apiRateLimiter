const rateLimitData={};
const rateLimiter=(req,res,next)=>{
    const ip=req.ip;
    const now=Date.now();
    const WINDOW = 60*1000;
    const LIMIT=5;

    if(!rateLimitData[ip]){
        rateLimitData[ip]={count:1,start:now};
        return next();
    }
     const user=rateLimitData[ip];
     if(now-user.start<WINDOW){
        if(user.count<LIMIT){
            user.count++;
            return next();
        }
        else{
            return res.status(429).json({message:"Too many request .Please try after some time."})
        }
    }
        else{
            rateLimitData[ip]={count:1 , start:now};
            return next();
        }
}

module.exports=rateLimiter;