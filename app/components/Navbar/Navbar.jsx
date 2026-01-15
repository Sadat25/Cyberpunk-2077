import Link from 'next/link'
import React from 'react'
import ShapeA from '../Shape/ShapeA'
import HRA from '../Shape/HRA'

const Navbar = () => {
    return (
        <nav className=''>
            <div className="container relative">
                <div className="flex justify-between items-center px-8 py-5">
                    <Link href='/' className='bg-linear-to-br from-yl to-or text-2xl font-bold bg-clip-text text-transparent inline-block'>Cyber.AI</Link>
                    <ul className='flex gap-5'>
                        <li><Link href='/' className='duration-300 hover:text-orange-500'>Home</Link></li>
                        <li><Link href='/' className='duration-300 hover:text-orange-500'>Pages</Link></li>
                        <li><Link href='/' className='duration-300 hover:text-orange-500'>Support</Link></li>
                        <li><Link href='/' className='duration-300 hover:text-orange-500'>Contact</Link></li>
                    </ul>
                    <button className='btn-primary'>Get started free</button>
                </div>
                <ShapeA/>
            </div>
            <HRA/>
        </nav>
    )
}

export default Navbar