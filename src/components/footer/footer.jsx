import React from 'react'
import './Footer.scss'
import { CiLinkedin } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";
import { CiYoutube } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";

const Footer = () => {
  return (
    <div className='sotto-container-footer'>
       <div className="top">
        <CiLinkedin className='social-icon'/>
        <CiFacebook className='social-icon'/>
        <CiYoutube className="social-icon"/>
        <CiTwitter className='social-icon'/>
       </div>
       <div className="bottom">
     &copy; 2025 CasaVista.com - designed by chafik zioudi

       </div>
    </div>
  )
}

export default Footer
