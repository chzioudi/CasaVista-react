import React from 'react'
import './Prodotti.scss'
import { images } from '../../helpers/Data'
const Prodotti = () => {
  return (
    <div className='sotto-container'>
      <span className="titolo">Le migliori abitazioni</span>
      <h2 className='sotto-titolo'> Le residenze più amate</h2>
      <div className="slide">
        
        <div className="segue-slide">
            <div className="card-articolo">
                <img src={images.home3} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>800
                    </span>
                    <h4 className="nome"> Moderno in Centro</h4>
                    <p className='desc'>Un loft elegante e moderno, perfetto per chi desidera vivere nel cuore della città, vicino a negozi e servizi.
                .</p>
                </div>
            </div>
            <div className="card-articolo">
                <img src={images.home2} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>970
                    </span>
                    <h4 className="nome">Villa Panorama</h4>
                    <p className='desc'>Una villa esclusiva con ampio giardino e vista mozzafiato, ideale per famiglie o chi cerca comfort di livello superiore.
                       </p>
                </div>
            </div>
            <div className="card-articolo">
                <img src={images.home4} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>850
                    </span>
                    <h4 className="nome">Vista al Mare</h4>
                    <p className='desc'>Un appartamento luminoso con balcone panoramico sul mare, ideale per chi cerca tranquillità e aria pulita.
                   </p>
                </div>
            </div>
            <div className="card-articolo">
                <img src={images.home7} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>1050
                    </span>
                    <h4 className="nome">Verde Collina</h4>
                    <p className='desc'>Immersa nel verde, questa casa offre un ambiente rilassante con ampi spazi e splendida vista sulle colline.
                       </p>
                </div>
            </div>
        </div>
        <div className="segue-slide">
            <div className="card-articolo">
                <img src={images.home3} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>800
                    </span>
                    <h4 className="nome"> Moderno in Centro</h4>
                    <p className='desc'>Un loft elegante e moderno, perfetto per chi desidera vivere nel cuore della città, vicino a negozi e servizi.
                .</p>
                </div>
            </div>
            <div className="card-articolo">
                <img src={images.home2} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>970
                    </span>
                    <h4 className="nome">Villa Panorama</h4>
                    <p className='desc'>Una villa esclusiva con ampio giardino e vista mozzafiato, ideale per famiglie o chi cerca comfort di livello superiore.
                       </p>
                </div>
            </div>
            <div className="card-articolo">
                <img src={images.home4} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>850
                    </span>
                    <h4 className="nome">Vista al Mare</h4>
                    <p className='desc'>Un appartamento luminoso con balcone panoramico sul mare, ideale per chi cerca tranquillità e aria pulita.
                   </p>
                </div>
            </div>
            <div className="card-articolo">
                <img src={images.home7} alt="" />
                <div className="altri-info">
                    <span className='prezzp'>
                        <span>€</span>1050
                    </span>
                    <h4 className="nome">Verde Collina</h4>
                    <p className='desc'>Immersa nel verde, questa casa offre un ambiente rilassante con ampi spazi e splendida vista sulle colline.
                       </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Prodotti
