import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <nav className="h-16 bg-purple-700 flex items-center justify-between text-white px-8">
        <div className='logo font-bold text-lg'>
            <Link href="/">URL Shortener</Link>
        </div>
        <ul className='flex gap-4 items-center justify-center'>
          <Link href="/"><li className='cursor-pointer'>Home</li></Link>
          <Link href="/about"><li className='cursor-pointer'>About</li></Link>
            <Link href="/genrate"><li className='cursor-pointer'>Shorten</li></Link>
            <Link href="/contact"><li className='cursor-pointer'>Contact</li></Link>
            <li className='flex gap-3'>
                <Link href="/genrate"><button className='bg-purple-500 px-4 py-2 rounded-md font-bold'>Try Now</button></Link>
                <Link href ="github"><button className='bg-purple-500 px-4 py-2 rounded-md font-bold'>Github</button></Link>
               
            </li>
        </ul>
    </nav>
  )
}

export default Navbar