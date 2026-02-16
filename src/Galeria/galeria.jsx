import { useState } from "react";
import './galeria.css'

export const Galeria = () => {
const [openGallery, setOpenGallery] = useState(false);
const [photoSelect, setPhotoSelect] = useState();
const [theme, setTheme] = useState(false)


const openCloseGallery = () => {
  setOpenGallery(!openGallery)
}

const selectImg = (img) => {
  setPhotoSelect(img)
}

const changeTheme = () => {
  setTheme(!theme);
}

  return(
    <section className={theme ? null : "oscuro"}>
    <h1>GALLERY</h1>
    <hr />
    <div className="btns">
    <button onClick={openCloseGallery}>Mostrar galeria</button>
    <button onClick={changeTheme}>Modificar tema</button>
    </div>
    {openGallery ? 
    <div className="gallery">
    <img onClick={() => selectImg("/arte/artemoderno1.jpg")} src="/arte/artemoderno1.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno2.jpg")}src="/arte/artemoderno2.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno3.jpg")} src="/arte/artemoderno3.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno4.jpg")}src="/arte/artemoderno4.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno5.jpg")}src="/arte/artemoderno5.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno6.jpg")}src="/arte/artemoderno6.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno8.jpg")}src="/arte/artemoderno8.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno9.jpg")}src="/arte/artemoderno9.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno10.jpg")}src="/arte/artemoderno10.jpg"/>
    <img onClick={() => selectImg("/arte/artemoderno11.jpg")}src="/arte/artemoderno11.jpg"/>
    </div>
    :null}
{photoSelect && openGallery &&
<div>
    <img className="gallerySelect" src={photoSelect} alt="" />
    </div>
  }
</section>

  )
}