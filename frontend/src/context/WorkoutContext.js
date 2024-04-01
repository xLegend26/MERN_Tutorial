import {createContext, useReducer} from 'react'

export const WorkoutContext  = createContext()

export const workoutsReducer = (state, action) => {
    switch(action.type){
        case "SET_WORKOUTS":
            return {
                workouts: action.payload
            }
        case "CREATE_WORKOUT":
            return {
                //Here we are returning the workouts prop inside the object but this time around its going to be a new array [action.payload], which is going to be a single new workout object. But we also want the rest of the workout data-
                //as well '...' spreads the current state.workouts property. Remember that this state.workouts is the previous state and the workouts would be an array of preexisting workout objects. So we're taking all of those and putting those in the array as well.
                workouts:[action.payload, ...state.workouts]
            }
        default:
            return state
    }
}

//create a context react component. Destrcuture the children property from the props in this components. The children prop represent whatever components or template the WorkoutContextProvider is wrapping around.
//In out case the children prop represent the <App/> component
export const WorkoutContextProvider = ({ children }) => {
//This hook requries two arguments a reducer fucntion name and an initial value for state. This hook is similar useState(), in  that we get back a state value and a function dispatch to update that state value. We also specify an inital value-
//for the state which is the object in the arg. What different is that this useReducer() function we update the state using this function and how to use the dispatch function. If we want to update this state object we first need the call the-
//dispatch function.
    const [state,dispatch] = useReducer(workoutsReducer, {
        workouts:null
    })

    return (
        <WorkoutContext.Provider value={{...state,dispatch}}> 
            { children }
        </WorkoutContext.Provider>
    )
}

//Anything between the WorkoutContextProvider contains anything what ever parts of the application needs access to the context. In our case we'll wrap the whole application, the whole component tree so - 
//that every component has access to this context.
