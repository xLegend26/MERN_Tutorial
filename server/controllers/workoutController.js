const Workout = require('../models/workoutModel')
const mongoose = require('mongoose')

//get all workouts

const getWorkouts = async (req,res) => {
    //the .find({}) needs to have an empty pair of curly braces as an argument. This method returns all workouts withing the collection. If we wanted to specify one or a subset of documents we would pass in something withing the curly braces .find({reps:20}). Returns the workouts within the an array of objects.
    const workouts = await Workout.find({}).sort({createdAt: -1})
    //sends back a JSON response where we send the worksouts. 
    res.status(200).json(workouts)
}

//get a single workout

const getWorkout = async (req,res) => {
    //this grabs the '/:id' route parameter using some destrcuturing. All the route parameters are stored on a params property
    const {id} = req.params
    //validate whether the id is a valid type
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"No such workout!"})
    }

    const workout = await Workout.findById(id)
    if(!workout){
        return res.status(404).json({error:"no such workout"})
    }

    res.status(200).json(workout)
}


//create a new workout

const createWorkout = async (req,res) => {
    //Grabbing the properties from the request body 
     const {title,load,reps} = req.body

    let emptyFields = []

    if(!title){
        emptyFields.push('title')
    }
    if(!load){
        emptyFields.push('load')
    }
    if(!reps){
        emptyFields.push('reps')
    }
    if(emptyFields.length > 0){
        //json is an object with a field called error
        return res.status(400).json({error:"please fill in all the fields", emptyFields})
    }

    //creating a new workout document  to the dB 
     try {
         const workout = await Workout.create({title,load,reps})
         //status code and returning that workout as JSON
         res.status(200).json(workout)
     }catch (error){
         res.status(400).json({error:error.message})
     }
}

//delete a workout

const deleteWorkout = async (req,res) => {
    const {id} = req.params

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"no such workout!"})
    }

        //in mongodb "_id" is the property for id
    const workout = await Workout.findOneAndDelete({_id: id})
    if(!workout){
        return res.status(400).json({error:"no such workout!"})
    }
    res.status(200).json(workout)
}

//update a workout

const updateWorkout = async (req,res) => {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"no such workout!"})
    }

    //The /findOneAndUpdate() has two arguments: the find criteria in this case id, the second is the an object which represents the updates we want to make.
    const workout = await Workout.findOneAndUpdate({_id:id},{
        //req is a object so we need to spread the properties of that object in this object using "...req.body"
        ...req.body
    })
    if(!workout){
        return res.status(400).json({error:"no such workout!"})
    }
    res.status(200).json(workout)
}



//Here we are exporting an object which has properties which are the different functions
module.exports = {
    getWorkout,
    getWorkouts,
    deleteWorkout,
    createWorkout,
    updateWorkout
}