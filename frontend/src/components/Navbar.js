//navbar template
//If we want to do a link we have to import the link component from the react route dom package
import {Link} from 'react-router-dom'

const Navbar = () => {
    return (
        <header>
            <div className="container">
                <Link to='/'>
                    <h1>Workout Buddy</h1>
                </Link>

            </div>
        </header>
    )
}


export default Navbar