//require the dotenv package. envoke the config method. This is the method that is going to attach those envioment variables to the process object.
require('dotenv').config()

const express = require("express");

//express app
const app = express();
const workoutRoutes = require('./routes/workouts')

//Middleware
//express.json, Looks at any request coming in and looks for some kind of body or data that we are sending to the server, if it does it parses it. And attaches it to the request object.
app.use(express.json())
app.use((req,res,next)=> {
    console.log(req.path, req.method)
    next()
})

//Routes. Here we have to routes within the workouteRoutes. So to use the route in this app we use 'app.use(workoutRoutes)'. This grabs all of the different routes that we attached to the router, and basically uses it on the app.
//We also want to only fire these routes when we come to a specific path. So for example we can place in another argument before the workoutRoutes, to speciffy a path. What this means is that when we fire a request to '/api/workouts', then we are going to use the routes within workoutRoutes. Then they become realtive.
app.use('/api/workouts',workoutRoutes)


//listen for requests
app.listen(process.env.PORT,() => {
    console.log("Server listening on port 4000")
})


//We have the portnumber hard encoded. But we could make any constant like this an enviorment variable. The benifit of doing this, is when you eventually push this project to repos like github. The enviorment variables can remain hidden, they're not visible in the code.
//Not a bit deal with port # but, this is a big deal when it comes to database connection strings or authentication secret we do not want these things to be visible
//.env will hold the envioment variables but to access these varaibles we need help from a node package called, dotenv. To install we need to use npm.

