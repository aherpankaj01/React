import React from 'react'
import myntra from "./header.module.css";

const Header = () => {
  return (
    <>
     <header className={myntra.myntraheader}>
      <br />
        <section id={myntra.logo_pages}>
            <img src=".\images\logo-myntra-41466.png" alt="" srcset="" />
            <a href="">MEN</a>
            <a href="">WOMEN</a>
            <a href="">KIDS</a>
            <a href="">HOME</a>
            <a href="">BEAUTY</a>
            <a href="">GENZ</a>
            <a href="">STUDIO</a>
        </section>
        <section id='search_bar'>
          <img src=".\images\search.png" alt=""  id='SeachBar'/>
          <input type="text" name="" id= {myntra.searchBar} placeholder='Search for Product, Brands and More' />
        </section>
        <section id='icons'></section>
    </header>
    </>
  )
}

export default Header
