import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Navbar = () => {

    const link = <>
        <li className="mx-2 text-lg">
            <Link href="/" className="hover:text-blue-500 transition">Home</Link>
        </li>

        <li className="mx-2 text-lg">
            <Link href="/memberShip" className="hover:text-blue-500 transition">Membership</Link>
        </li>
        <li className="mx-2 text-lg">
            <Link href="/Privacy_policy" className="hover:text-blue-500 transition">Privacy Policy</Link>
        </li>
    </>
    return (
        <div className='w-full '>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {link}
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-2xl font-bold tracking-wide text-blue-600">
                        USA <span className="text-gray-400">Plumbing</span>
                    </a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {link}
                    </ul>
                </div>
                <div className="navbar-end ">
                    {/* <a className="btn bg-blue-600 hover:bg-blue-700 px-2 py-2 rounded-md font-semibold transition">Contact Now</a> */}
                    <Image src={'/profileImage.png'} className='rounded-full object-fill'  alt='image'  quality={100} width={50} height={50} ></Image>
                </div>
            </div>
        </div>
    );
};

export default Navbar;