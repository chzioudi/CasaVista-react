import React, { useState } from 'react'
import './Valori.scss'
import { FaShieldAlt } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import { MdVisibility } from "react-icons/md";
import { FaCarSide } from "react-icons/fa";
import { images } from '../../helpers/Data';

const Valori = () => {
    const [activeItem, setActiveItem]= useState("uno")

    const updateActiveItem = (valore) =>{
         
        setActiveItem(valore);
    };

  return (
    <div className='sotto-container-valori'>
      <div className="grid">
        <div className="sinistra">
         <div className="container-image">
              <img src={images.home3} alt="" />
         </div>
        </div>
        <div className="destra">
            <span className="titolo">I valori che ci guidano</span>
            <h2 className="sotto-titolo">Credi in noi</h2>
            <p className="desc">
                Mettiamo a tua disposizione un appartamento familiare spazioso e moderno, curato in ogni dettaglio e progettato per offrire comfort, qualità e un’esperienza abitativa superiore
            </p>
            <div className="lista-valori">
                <div className={activeItem === "uno" ? "item active" : "item"} onClick={() => updateActiveItem("uno")}>
                   <div className='header'>
                     <FaShieldAlt className='valore-icon'/>
                     <span>Qualità</span>
                     <FaChevronDown className='valore-icon'/>
                   </div>
                   <p className="descrizione">
                    Mettiamo a tua disposizione un appartamento familiare spazioso e moderno, curato in ogni dettaglio e progettato per offrire comfort, qualità e un’esperienza abitativa superiore
                   </p>
                </div>
                <div className={activeItem === "due" ? "item active" : "item"} onClick={() => updateActiveItem("due")}>
                   <div className='header'>
                     <MdVisibility  className='valore-icon'/>
                     <span>visibilta</span>
                     <FaChevronDown className='valore-icon'/>
                   </div>
                   <p className="descrizione">
                    Ottimizziamo la tua presenza digitale per ottenere maggiore visibilità nei motori di ricerca
                   </p>
                </div>
                <div className={activeItem === "tre" ? "item active" : "item"} onClick={() => updateActiveItem("tre")}>
                   <div className='header'>
                     <FaCarSide className='valore-icon'/>
                     <span>soddisfazione</span>
                     <FaChevronDown className='valore-icon'/>
                   </div>
                   <p className="descrizione">
                   Puntiamo alla massima soddisfazione di ogni cliente. 
                   </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Valori
