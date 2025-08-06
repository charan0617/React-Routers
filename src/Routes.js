import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    useNavigate,
    Outlet,
} from "react-router-dom"

// Home page componenet

const Home = () =>{
    const navigate = useNavigate()

    return(
        <div>
            <h2>Home page</h2>
            <button onClick={()=>
                navigate("/contact")}>go to contact</button>
        </div>
    )
}

// about page component

const About = ()=>(
    <div>
        <h2>About page</h2>
        <nav>
            <ul>
                <li>
                    <Link to= "Team">our team</Link>
                </li>
                <li>
                    <Link to="Company">our company</Link>
                </li>
            </ul>
        </nav>
        <Outlet />
    </div>
);

// components for other pages

const Contact = () => <h2>Contact page</h2>
const Team = () => <h2>team page</h2>
const Company = () => <h2>company page</h2>

function App() {
    return(
        <Router>
            <nav>
                <ul>
                    <li>
                        <Link to = "/">Home</Link>
                    </li>
                    <li>
                        <Link to = "/about">About</Link>
                    </li>
                    <li>
                        <Link to = "/contact">Contact</Link>
                    </li>
                </ul>
            </nav>
            {/*implementing routes fro respective pages */}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />}>
                    <Route path="Team" element={<Team />}/>
                    <Route path="Company" element={<Company />}/>
                </Route>
                <Route path="/Contact" element={<Contact />} />    

            </Routes>
        </Router>
    )
}

export default App