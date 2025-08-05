const ratelimit=require('express-rate-limit');
const limiter=ratelimit({
    max:3,
    WindowMS:60 * 1000,
    message: "Too many requests.Pkease try after some time."
})

module.exports=limiter;