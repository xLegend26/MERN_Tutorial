//The useEffect hooks fires a function when the component is rendered.And we only need it to fire once when its firs rendered.
import {useEffect, useState} from 'react'

//components
import WorkoutDetails from '../components/WorkoutDetails'
import WorkoutForm from '../components/WorkoutForm';
const Home = () => {

    const [workouts,setWorkouts] = useState(null);

    useEffect(() => {
    const fetchWorkouts = async () => {
    //the response constant is using fetch api which needs the URI which is the link to the back end server
    const response = await fetch('/api/workouts') 
    //Now we need to parse the json from the response object into something we can work with. This parses the json and now the const json will contain an array of workout objects
    const json = await response.json()

    //next we want to check if the response is OK!. We only want to do this if the repsonse is okay because if there is some kind of error and we dont get the data back then we dont want to do what were going to do in here. Which is updating states
    if (response.ok){
        setWorkouts(json)
    }
    }

    fetchWorkouts()
    },[])
    //The dependency array with it being empty it will only fire once. 
    return (
        <div className="home">
        <div className='workouts'>
            
            {workouts && workouts.map((workout) =>(
                //we use () because we are returning template and not a function. This conditional render {workouts && workouts.map(workout)} will check if there is a value for workouts which is an array of workout objects.
                //we can output each individual workout by referencing it's id using the key attribute within the <p>. This will not work without the back end running.
                //Here we are imputting the workout components into the Home page we need the key prop and we also want to pass in as a prop the actual workout.
                <WorkoutDetails key={workout._id} workout = {workout}/>
            ))} 
        </div>  
        <WorkoutForm/> 
        </div>
    )
}

export default Home