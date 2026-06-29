import React from 'react'
import Image from "next/image"
import { router } from 'next/client';
import { logout } from '@/lib/actions/user.actions';
const Footer = ({user}:FooterProps) => {
    const handleLogOut = async() =>{
        const loggedOut = await logout();
        if(loggedOut) router.push('/sign-in')
    }
  return (

      <footer className="footer">
        <div className="footer_name">
            <p className = "text-xl font-bold text-gray-700">
                {user.firstName[0]}
            </p>
            </div>
            <div>
            <h1 className="text-14 truncate font-normal text-gray-700 font-semibold">{user.firstName}</h1>
            </div>
            <div className="footer_image">
            <Image src="icons/logout.svg" alt="jsm" fill onClick={logout}/>
            </div>
      </footer>
    
  )
}

export default Footer
