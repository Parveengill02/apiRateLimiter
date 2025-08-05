const router = require('express').Router();
const userController=require("../src/userController")
const limiter=require("../src/middleware/apiRateLimiter");
const rateLimiter = require('./middleware/customRateMiddleware');
 router.post("/message",limiter,userController.data);
 router.post("/api-rate",rateLimiter,userController.api);
module.exports=router;