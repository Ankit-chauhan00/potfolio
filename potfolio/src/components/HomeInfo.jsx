import React from 'react'
import { Link } from 'react-router-dom'

const arrow = '/icons/arrow.svg';

const InfoBox = ({text,link, btnText}) =>{
  return(
  <div className="info-box">
    <p className='font-medium sm:text-xl text-center' >{text}</p>
    <Link to={link} className='neo-brutalism-white neo-btn' >
    {btnText}
    <img src={arrow} />
    </Link>
  </div>
  )
}

const renderContent = {
  1:(
    <h1 className='sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8  text-white mx-5' >Hi! i am <spana className="font-semibold">Ankit</spana>👋
    <br/>
    A Software Engineer From India🇮🇳 , Haryana
    </h1>
  ),
  2:(
    <InfoBox 
    text="worked on many real world project Looking for A Job"
    link="/about"
    btnText="Learn more"
     />
  ),
  3:(
    <InfoBox 
    text="Led Multiple projects to success over tghe years. Courious about the impact"
    link="/projects"
    btnText="Visit my potfolio"
     />
   
  ),
  4:(
    <InfoBox 
    text="Need a project done or looking for a dev? I'm jus a few keystrokes away"
    link="/contacts"
    btnText="Let's Talk"
     />
  ),
}


const HomeInfo = ({currentStage}) => {
  return renderContent[currentStage] || null;
  
}

export default HomeInfo