const mongoose = require('mongoose');
//this is a function to create a new schema
const Schema = mongoose.Schema;

//Here we define what a workout is
const workoutSchema = new Schema({
  title: {
    type:String,
    required:true
  },
  reps:{
    type:Number,
    required:true
  },
  load:{
    type:Number,
    required:true
  }
},{timestamps:true})
//timestamp create a timestamp on when it was created

//A model applies the schema to a particular model, then we use the model to interact with a collection of that name. In the model function we pass in the name (usually singular because mongo is going to pluralize it to create a workout collection for us, second arg is the schema for the model)

module.exports = mongoose.model('Workout', workoutSchema)


//Workout.find(), retrieves all the workouts within the workout collection