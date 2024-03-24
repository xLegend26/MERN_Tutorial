//We dont have access to the app variable within this file. So to create the routes handlers we have to use the express router.

const express = require('express');
const router = express.Router()


//route handler. This route is equivalent to '/api/workouts/'
router.get('/',(req,res)=>{
    //THis will send json back and the json will have message on it to reply with some dummy data. TO see a response. 
    res.json({mssg:"GET all workouts!!"})
})

router.get('/:id',(req,res) =>{
    res.json({mssg:"GET a single workout"})
})

//post a new workout. We can access the data within the request object. But we can only access that using middleware, specifically app.use(express.json()). What this does is 
router.post('/',(req,res) =>{
    
    res.json({mssg:"POST a new workout"})
})

//DELETE a workout
router.delete('/:id',(req,res) =>{
    res.json({mssg:"DELETE a workout"})
})

//UPDATE a workout
router.patch('/:id',(req,res) =>{
    res.json({mssg:"UPDATE a new workout"})
})

module.exports = router;