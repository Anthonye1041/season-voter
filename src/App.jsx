
import * as React from 'react';
import {useState} from "react";
import './App.css'
import Button from './Button'
import StatisticsLine from './StatisticsLine';
import FlowerImage from './assets/flower.png'



const Header = () => {
  return (
    <div>
      <h1>What is your favorite season?</h1>
      <p>Lets see which season everyone likes the most!</p>
    </div>
  )
}


const App = () => {


    const [isVisible, setIsVisible] = useState(false);


    const [winterVote, setWinterVote] = useState(0);
    const updateWinterVote = (value) => {
      setWinterVote(winterVote + value) 
      setIsVisible(true)
    }

    const [springVote, setSpringVote] = useState(0);
    const updateSpringVote = (value) => {
      setSpringVote(springVote + value) 
      setIsVisible(true)
    }

    const [summerVote, setSummerVote] = useState(0);
    const updateSummerVote = (value) => {
      setSummerVote(summerVote + value)
      setIsVisible(true) 
    }

    const [fallVote, setFallVote] = useState(0);
    const updateFallVote = (value) => {
      setFallVote(fallVote + value)
      setIsVisible(true) 
    }
    let noData = "";
    if(fallVote === 0 && springVote === 0 && summerVote === 0 && winterVote === 0) {
      noData = "No data collected yet";
    } else (
      noData = ""
    )
  return (
    <>
      <Header></Header>
      <div className='buttons-display'>
        <Button onClick={()=>updateWinterVote(1)} title= 'Winter' text ="Winter" image = 'https://imagepaste.org/i/6b9k9kdt.png' class1 ='button-frame' class2 ="buttons winter"/>
        <Button onClick={()=>updateSpringVote(1)} title= 'Spring' text ="Spring" image = 'https://imagepaste.org/i/axy45kfw.png' class1 ='button-frame' class2 ="buttons spring"/>
        <Button onClick={()=>updateSummerVote(1)} title= 'Summer' text ="Summer" image = 'https://imagepaste.org/i/a974mcbk.png' class1 ='button-frame' class2 ="buttons summer"/>
        <Button onClick={()=>updateFallVote(1)} title= 'Fall' text ="Fall" image = 'https://imagepaste.org/i/hdvtsmz6.png' class1 ='button-frame' class2 = "buttons fall"/>
      </div>
      <div>
      <h2>{noData}</h2>  
      {isVisible && <StatisticsLine winVote={winterVote} sprVote={springVote} sumVote={summerVote} falVote={fallVote}/>}
      </div>
    </>
  )
}

export default App