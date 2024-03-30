//We dont have access to the app variable within this file. So to create the routes handlers we have to use the express router.

const express = require('express');
const { createWorkout,deleteWorkout,updateWorkout,getWorkout,getWorkouts } = require('../controllers/workoutController')
const router = express.Router()


//route handler. This route is equivalent to '/api/workouts/'
router.get('/',getWorkouts)

router.get('/:id',getWorkout)

//post a new workout. We can access the data within the request object. But we can only access that using middleware, specifically app.use(express.json()). What this does is 
router.post('/',createWorkout)

//DELETE a workout
router.delete('/:id',deleteWorkout)

//UPDATE a workout
router.patch('/:id',updateWorkout)

module.exports = router;