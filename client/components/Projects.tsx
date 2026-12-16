import React from 'react'
//import { Link } from 'react-router-dom'

import './Projects.css'
import Prj1 from '../images/number1.jpg'
import Prj2 from '../images/number2.jpg'
import Prj3 from '../images/number3.jpg'

const Projects = () => {
    return (
        <>
        <div className='projects' id='projects'>
            <div className='container'>
                <h2>Projects </h2>
                <span className='line'></span>
                <p className='tag'> Please allow these websites <strong>30 seconds to load</strong>, as these sites are free hosted. </p>
                <div className='content'>
                <div className='card'>
                        <img src={Prj1} alt='Project 1' />
                        <p><a href="https://t-shirtstore.onrender.com/">T-Shirt Store</a></p>
                        <p><span>This is a Shopping website. </span></p>
                        <p>This is site that was developed on my own, to display my skillset and stretch learning CSS Tailwind and Rails API and Auth. Account registration is disabled as it is a paid service</p>
                    </div>
                    <div className='card'>
                        <img src={Prj2} alt='Project 2' />
                        <p><a href="https://missingpurrson.onrender.com/">MissingPurrson</a></p>
                        <p><span>Final project at Dev Academy. </span></p>
                        <p>This is a website to support individuals with lost cats with individuals that may have spotted them. Bringing together SQL, API, OAuth, Google Maps. Google Maps is unavailable as its a paid service</p>
                    </div>
                    <div className='card'>
                        <img src={Prj3} alt='Project 3' />
                        <p><a href="https://troll-toll-calculator.onrender.com/">Troll Toll Calculator</a></p>
                        <p><span>Team Project at Dev Academy. </span></p>
                        <p>This is a website to will demonstrate to a Troll the potential revenue per Bridge. Bringing together SQL, API, and OAuth.</p>
                    </div>
                    
                </div>
            </div>
        </div>
        </>
    )
}

export default Projects