import React from 'react'
import {FiCoffee} from 'react-icons/fi'
import {Navbardata} from '../data/mockdata'
import {FaRegUser} from 'react-icons/fa'
import {MdMenu} from 'react-icons/md'

const Navbar = () => {
  return (
    <nav className="py-5">
        <div className="container mx-auto flex justify-between
        items-center">
            {/*logo section*/}
            <div className="flex items-center gap-2
            text-3xl font-semibold ">
                <FiCoffee/>
                Cafe Aroma
            </div>
            <div className="hidden md:block">
                <ul>
                    {Navbardata.map((item)=>(
                        <li key={item.id} className="inline-block
                        mx-2">
                            <a href={item.link} className="px-3 uppercase cursor pointer">{item.title}</a>
                        </li>
                    ))}
                    <button className="text-xl ml-14">
                        <FaRegUser/>
                    </button>
                </ul>
            </div>
            <div className="md:hidden">
                <MdMenu className="text-3xl"/>
            </div>
        </div>
    </nav>
  )
}

export default Navbar