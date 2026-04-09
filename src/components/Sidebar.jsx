import React, { useState } from 'react'

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const openSidebar = (e) => {
    e.preventDefault()
    setIsOpen(true)
  }

  const closeSidebar = () => {
    setIsOpen(false)
  }

  return (
    <div>
      {/* Header Start */}
      <header>
        <nav>
          <a href="#" onClick={openSidebar} className="ms-sidebar-toggle">
            <img src="assets/img/icons/menu.svg" className="svg_img" alt="menu" />
          </a>
        </nav>
      </header>

      <div>
        {/* Sidebar Start */}
        <div
          className="ms-sidebar-overlay"
          onClick={closeSidebar}
          style={{ display: isOpen ? 'block' : 'none' }}
        />
        <div className={`ms-sidebar${isOpen ? ' ms-open' : ''}`}>
          <div className="menu-list">
            <a href="#" onClick={(e) => { e.preventDefault(); closeSidebar() }} className="close-sidebar">×</a>
            <ul className="navbar-nav mb-2 ml-auto" id="top-menu">
              <li className="nav-item active">
                <a className="nav-link ms-nav" href="#home" onClick={closeSidebar}>Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-nav" href="#about" onClick={closeSidebar}>About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-nav" href="#experience" onClick={closeSidebar}>Experience</a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-nav" href="#service" onClick={closeSidebar}>Service</a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-nav" href="#portfolio" onClick={closeSidebar}>Portfolio</a>
              </li>
           
              <li className="nav-item">
                <a className="nav-link ms-nav" href="#contact" onClick={closeSidebar}>Contacts</a>
              </li>
            </ul>
          </div>
        </div>
        {/* Sidebar End */}
      </div>
    </div>
  )
}

export default Sidebar