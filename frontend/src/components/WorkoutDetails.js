//here we can destrucutre from the props the props that we pass through the workout
const WorkoutDetails = ({workout}) => {
    return (
        <div className="workout-details">
            <h4>{workout.title}</h4>
            <p><strong>Load in (kg): </strong>{workout.load}</p>
            <p><strong>Reps: </strong>{workout.reps}</p>
            <p><strong>Workout created at: </strong>{workout.createdAt}</p>
        </div>
    )
}

export default WorkoutDetails;