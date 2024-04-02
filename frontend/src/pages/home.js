//The useEffect hooks fires a function when the component is rendered.And we only need it to fire once when its firs rendered.
import {useEffect} from 'react'
import { useWorkoutContext } from '../hooks/useWorkoutsContext'
//components
import WorkoutDetails from '../components/WorkoutDetails'
import WorkoutForm from '../components/WorkoutForm';

const Home = () => {

    const {workouts, dispatch } = useWorkoutContext()

    useEffect(() => {
    const fetchWorkouts = async () => {
    const response = await fetch('/api/workouts') 
    const json = await response.json()

    //next we want to check if the response is OK!. We only want to do this if the repsonse is okay because if there is some kind of error and we dont get the data back then we dont want to do what were going to do in here. Which is updating states
    if (response.ok){
        dispatch({type:'SET_WORKOUTS', payload: json})
    }
    }

    fetchWorkouts()
    //Since inside this useEffect hook we use the dispatch function. It is kind of an external function thats not defined anywhere inside useEffect(). So when we use external fucntion or dependancies then we have to declare it within the dependancy array.
    },[dispatch])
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