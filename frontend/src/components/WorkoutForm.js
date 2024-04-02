import { useState } from "react"
import { useWorkoutContext } from '../hooks/useWorkoutsContext'



const WorkoutForm = () => {
const {dispatch} = useWorkoutContext()

const [title , setTitle] = useState('')
const [reps , setReps] = useState('')
const [load , setLoad] = useState('')
const [error , setError] = useState(null)
const [emptyFields,setEmptyFields] = useState([])

//handleSubmut is async because we are reaching out the to the API. we take in the event object. The first thing we want to do is prevent the default action which is just refreshing the page. 
const handleSubmit = async (e) => {
    e.preventDefault()

    //here we create some kin of dummy workout object that we're going to send as the body of the request
    const workout = {title,load,reps}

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
        setEmptyFields(json.emptyFields)
    }
    if(response.ok){
        setEmptyFields([])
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
            <input type = "text" value={title} onChange={(e) => setTitle(e.target.value)} 
            //? is a terinary operator. We're going to evaluate soemthing "if it includes the title" and if it does apply a class to it (error) if it does just apply a class of an empty string. Now we're only getting this error class if it is true if not it returns empty
            className={emptyFields.includes('title') ? 'error': ''}
            ></input>

            <label>Load (in kg) </label>
            <input type="number" value={load} onChange={(e) => setLoad(e.target.value)} className={emptyFields.includes('load') ? 'error': ''}
            ></input>

            
            <label>Reps: </label>
            <input type="number" value={reps} onChange={(e) => setReps(e.target.value)}  className={emptyFields.includes('reps') ? 'error': ''}
            ></input>

            <button>Add Workout</button>
            {error && <div className="error">{error}</div>}
        </form>
    )
}

export default WorkoutForm;