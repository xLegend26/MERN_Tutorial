//React router dom package lets us add different pages to this application.
import { BrowserRouter,Routes,Route } from 'react-router-dom'

//pages and components
import Home from './pages/home'
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar/>
        <div className='pages'>
          <Routes>
            <Route
            // route needs two properties 1. the path what is the default '/' the homepage is you like and 2. the element you want to render for this route. 
              path = "/"
              element = {<Home/>}
            />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
