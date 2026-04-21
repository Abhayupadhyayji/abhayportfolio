import React from 'react'
import './About.css'
import about_profile from '../../assets/about_profile.jpg'

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About Me</h1>
      </div>
      <div className="about-sections">
        <div className="about-left">
            <img src={about_profile} alt=""/>
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>I specialize in building intelligent electronic solutions while transforming data into meaningful insights. I combine analytical skills with electronic engineering expertise to develop efficient and innovative solutions for real-world problems.</p>
                <p>I have strong proficiency in tools such as SQL, Python, and Power BI for data analysis, visualization, data preprocessing, exploratory data analysis (EDA), and dashboard development.</p>
               
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>Analog & Digital Electronics</p><hr style={{width:"80%"}}/></div>
                <div className="about-skill"><p>Basic C Programming</p><hr style={{width:"75%"}}/></div>
                <div className="about-skill"><p>Embedded System</p><hr style={{width:"70%"}}/></div>
                <div className="about-skill"><p>Generative AI & Machine Learning</p><hr style={{width:"65%"}}/></div>
                <div className="about-skill"><p>Python Programming & Labraries(Pandas, Numpy, Seaborn, Matplotlib)</p><hr style={{width:"80%"}}/></div>
               
                <div className="about-skill"><p>Power BI & Excel </p><hr style={{width:"50%"}}/></div>
               
               <div className="about-skill"><p>Statistics Analysis</p><hr style={{width:"25%"}}/></div>
                <div className="about-skill"><p>SQL</p><hr style={{width:"20%"}}/></div>
            </div>
        </div>
      </div>
      
    </div>
  )
}

export default About
