import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='bg-amber-500 p-4 text-white h-[90px]'> 
        <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/register/singUp">SignUP</Link></li>
            <li><Link href="/signIN">SignIN</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
