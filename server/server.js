//require the dotenv package. envoke the config method. This is the method that is going to attach those envioment variables to the process object.
require('dotenv').config()

const express = require("express");

//express app
const app = express();

//middleware. 
//Inside the .use method it'll take in a function with three parameters, "req (obj),res(obj),next(fucntion)". We have to run next at the end of this middleware in order to move onto the next piece of middleware. 
//If we dont use the next function it would never move to the next piece of middleware, "app.get". 
//With this piece of middleware we want to set up some kind of logger. So that each time we get a request in the console we can log out the path and the request method.

app.use((req,res,next)=> {
    console.log(req.path, req.method)
    next()
})

//route handler. '/' is the root. req has information about the request. res which we use to send response back to the browser or client.
//Routes
app.get('/',(req,res)=>{
    //.json sends back a json string for us. Inside there is an object that holds properties. 
    res.json({mssg: "Welcome to the app"})
})


//listen for requests
app.listen(process.env.PORT,() => {
    console.log("Server listening on port 4000")
})


//We have the portnumber hard encoded. But we could make any constant like this an enviorment variable. The benifit of doing this, is when you eventually push this project to repos like github. The enviorment variables can remain hidden, they're not visible in the code.
//Not a bit deal with port # but, this is a big deal when it comes to database connection strings or authentication secret we do not want these things to be visible
//.env will hold the envioment variables but to access these varaibles we need help from a node package called, dotenv. To install we need to use npm.

