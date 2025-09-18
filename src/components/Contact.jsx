import React from 'react'
import { SiGmail } from "react-icons/si";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <>
    <div className="container contact" id='contact'>
      <h1>CONTACT ME</h1>
      <div className="contact-icon"
      data-aos="zoom-out-up"
      data-aos-duration="1000"
      >
        <a href='https://www.gmail.com'  target="_blank" className="items"><SiGmail  className='icons'/></a>
        <a href='https://www.Instagram.com'  target='_blank' className="items"><FaInstagram  className='icons'/></a>
        <a href='https://www.Facebook.com' target='_blank'  className="items"><FaFacebook  className='icons'/></a>
        <a href='https://www.TwitterX.com'  target='_blank' className="items"><BsTwitterX  className='icons'/></a>
        <a href='https://www.Linkedin.com' target='_blank'  className="items"><BsLinkedin  className='icons'/></a>
        <a href='https://www.github.com'  target='_blank' className="items"><FaGithub  className='icons'/></a>
      </div>
    </div>
    </>
  )
}

export default Contact