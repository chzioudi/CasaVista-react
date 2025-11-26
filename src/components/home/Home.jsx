import React, { useEffect } from 'react'
import './Home.scss'
import { images} from '../../helpers/Data.js'
import { FaLocationDot } from "react-icons/fa6";
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
function Home() {
  const countA = useMotionValue(0)
  const countB = useMotionValue(0)
  const countC = useMotionValue(0)

  const roundedA= useTransform(countA,Math.round)
  const roundedB= useTransform(countB,Math.round)
  const roundedC= useTransform(countC,Math.round)

  useEffect(() => {

    const animationA = animate (countA, 7000, {duration:10})
     const animationB = animate (countB, 4001, {duration:10})
      const animationC = animate (countC, 587, {duration:10})
     
      return animationA.stop, animationB.stop, animationC.stop
  },[])
  return (
    <div className='home-grid'>
     <div className="info">
      <h1><span>CasaVista</span> la residenza dei tuoi sogni</h1>
      <p>
        Esplora residenze uniche e scopri le proprietà più prestigiose del paese, tutto a portata di click
      </p>
      <div className="cerca">
        <input type="text" name="" id="" />
        <FaLocationDot className='icon-ricerca'/>
        <span className="btn-cerca">cercare</span>
      </div>
      <div className='achievement'>
        <div className="item">
          <h3>
          <span>+</span>
          <motion.strong>{roundedA}</motion.strong>

        </h3>
        <span>Residenti</span>
        </div>
        <div className="item">
          <h3>
          <span>+</span>
          <motion.strong>{roundedB}</motion.strong>

        </h3>
        <span>Clienti</span>
        </div>
        <div className="item">
          <h3>
          <span>+</span>
          <motion.strong>{roundedC}</motion.strong>

        </h3>
        <span>Partner</span>
        </div>
      </div>
    
     </div>
       
     <div className="container-image">
      <img src={images.home1} alt="" />
     </div>
    </div>
  )
}

export default Home
