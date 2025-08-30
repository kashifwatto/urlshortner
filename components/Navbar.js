import Link from 'next/link'
import React from 'react'

export default function Navbar() {
    return (
        <nav className='h-16 bg-purple-700 flex justify-between px-5 items-center text-white'>
            <div className='logo font-bold text-lg'>
                BitLinks
            </div>
            <ul className='flex justify-center gap-4 items-center'>
                <li><Link href="/">Home</Link>  </li>
                <li><Link href="/about">About</Link>  </li>
                <li><Link href="/shorten">Shorten</Link>  </li>
                <li><Link href="/contact">Contact Us</Link>  </li>
                <li className='gap-3 flex'>
                    <button className='bg-purple-400 shadow-lg rounded-lg font-bold p-3 py-1'><Link href="/shorten">Try Now</Link></button>
                    <button className='bg-purple-400 shadow-lg rounded-lg font-bold p-3 py-1'><a href="https://github.com/kashifwatto/urlshortner" target='_blank'>GitHub</a></button>
                </li>

            </ul>
        </nav>
    )
}
