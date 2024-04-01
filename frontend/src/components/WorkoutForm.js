import { useState } from "react"
import { useWorkoutContext } from '../hooks/useWorkoutsContext'



const WorkoutForm = () => {
const {dispatch} = useWorkoutContext()
const [title , setTitle] = useState('')
const [reps , setReps] = useState('')
const [load , setLoad] = useState('')
const [err , setError] = useState(null)

//handleSubmut is async because we are reaching out the to the API. we take in the event object. The first thing we want to do is prevent the default action which is just refreshing the page. 
const handleSubmit = async (e) => {
    e.preventDefault()

    //here we create some kin of dummy workout object that we're going to send as the body of the request
    const workout = {title,load,reps}

    //To do a post request it just a route to '/' the second arg is an object with some options which is where we can specify some options such as the method which is POST. We want a body prop to send the workout, but we can't just send the workout as an object -
    //we have to send it as JSON we do that with JSON.stringify(workout), this changes workout to a JSON string and sends that as the body. Finally we needs the headers property to specify the content type is going to be JSON.
    const response = await fetch('/api/workouts', {
        method: 'POST',
        body: JSON.stringify(workout),
        headers: {
            "Content-Type":'application/json'
        }
    })
    const json = await response.json()

    if(!response.ok){
        setError(json.error)
    }
    if(response.ok){
        setTitle('')
        setLoad('')
        setReps('')
        setError(null)
        console.log('new workout added',json)
        dispatch({type:"CREATE_WORKOUT", payload: json})
    }
}

    return (
        <form className="create" onSubmit={handleSubmit}>
            <h3>Add a new workout</h3>
            
            <label>Exercise Title: </label>
            {/* the value attribute sets up two way data binding. This makes it so that if this changes from outside of the form, from some outside function for example if we reset the form and we change it back to an emptry string
                then that change will be relfected in this input as well.
            */}
            <input type = "text" value={title} onChange={(e) => setTitle(e.target.value)}></input>

            <label>Load (in kg) </label>
            <input type="number" value={load} onChange={(e) => setLoad(e.target.value)}></input>

            
            <label>Reps: </label>
            <input type="number" value={reps} onChange={(e) => setReps(e.target.value)}></input>

            <button>Add Workout</button>
            {err && <div className="error">{err}</div>}
        </form>
    )
}

export default WorkoutForm;