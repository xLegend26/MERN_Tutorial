//imports
import { useWorkoutContext } from '../hooks/useWorkoutsContext'
//date fns
import {formatDistanceToNow} from 'date-fns/formatDistanceToNow'

//here we can destrucutre from the props the props that we pass through the workout
const WorkoutDetails = ({workout}) => {
//grab dispatch function
const {dispatch} = useWorkoutContext()
//This handleClick function will communicate with the API
const handleClick = async () => {
    const response = await fetch('/api/workouts/' + workout._id, {
        method:'DELETE'
    })
    //when we get a response it comes back in json data. And that json data in the case of the delete request is gonna be the document that was just deleted.
    const json = await response.json()

    if(response.ok){
        //dispatch an action.The type in this case will be DELETE_WORKOUT and the payload will be the workout we want to delete from the state. In thiscase it will be json.
        dispatch({type:"DELETE_WORKOUT",payload:json})
    }
}

    return (
        <div className="workout-details">
            <h4>{workout.title}</h4>
            <p><strong>Load in (kg): </strong>{workout.load}</p>
            <p><strong>Reps: </strong>{workout.reps}</p>
            <p><strong>{formatDistanceToNow(new Date(workout.createdAt),{ addSuffix: true })}</strong></p>
            <span onClick={handleClick} className='material-symbols-outlined'>delete</span>
        </div>
    )
}

export default WorkoutDetails;