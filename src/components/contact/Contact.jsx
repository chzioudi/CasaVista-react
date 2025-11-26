import React from 'react'
import './Contact.scss';
import { images } from '../../helpers/Data';
const Contact = () => {
  return (
    <div className='sotto-container-contact'>
      <span className='titolo'>Contatti</span>
      <h2 className="sotto-titolo">Mandaci un messaggio</h2>

      <div className="grid">
        <div className="sinistra">
            <form>
                <div className="nome">
                    <label htmlFor="">nome</label>
                    <input type="text" name="" id="" />
                </div>
                <div className="email">
                    <label htmlFor="">email</label>
                    <input type="email" name="" id="" />
                </div>
                <div className="messaggio">
                    <label htmlFor="">Messaggio</label>
                    <textarea  rows={5}name="" id=""></textarea>
                </div>
                <button type="submit">Invia</button>
            </form>
        </div>
        <div className="destra">
            <div className="container-image">
                <div className="primo-img">
                    <img src={images.home5} alt="" />

                </div>
                 <img src={images.home4} alt=""  className='image-due'/>
                  <img src={images.home8} alt="" className='image-tre' />
            </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
