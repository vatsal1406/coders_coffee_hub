import React,{useEffect} from 'react'
import { motion,AnimatePresence,easeInOut } from 'framer-motion'
import {coffeedata} from '../data/mockdata'
import {SlideRight} from '../utility/animation'
import { FaFacebook, FaInstagram, FaTwitter} from 'react-icons/fa'
import { FaMessage } from 'react-icons/fa6'
import Navbar from './navbar'

const Hero = () => {
    const [activedata, setActivedata]=React.useState(coffeedata[0]);
    const [currentIndex, setCurrentIndex]=React.useState(0);

    useEffect(()=>{
        const interval=setInterval(()=>{
            setCurrentIndex((prevIndex)=>(prevIndex+1)%coffeedata.length);
        },4000);
        return()=>clearInterval(interval);
    });

    useEffect(()=>{
        setActivedata(coffeedata[currentIndex]);
    },[currentIndex]);
  return (
    <motion.section
    initial={{
        backgroundImage:`radial-gradient(circle,
        ${activedata.bgcolor} 0%, ${activedata.bgcolor} 0%)`
    }}
    animate={{
        backgroundImage:`radial-gradient(circle,
        ${activedata.bgcolor} 0%, ${activedata.bgcolor} 0%)`
    }}
    transition={{
        ease:easeInOut,
    }}
     className="text-white">
        <Navbar/>
        <div className="container grid grid-cols-1 md:grid-cols-2 h-screen md:h-[700px] relative">
            {/*text conatainer section*/}
            <div className="flex flex-col justify-center py-14
            md:py-0 w-full order-2 md:order-1">
                <div className="space-y-5 md:space-y-7 text-center md:text-left">
                    <AnimatePresence mode='wait'>
                        <motion.h1
                        key={activedata.id}
                        variants={SlideRight(0.2)}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="text-3xl lg:text-4xl xl:text-5xl font-bold">
                            {activedata.title}
                        </motion.h1>
                    </AnimatePresence>
                    <AnimatePresence mode='wait'>
                        <motion.p
                        key={activedata.id}
                        variants={SlideRight(0.4)}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="text-1xl lg:text-2xl xl:text-3xl font-bold">
                            {activedata.subtitle}
                        </motion.p>
                    </AnimatePresence>
                        <motion.p
                        key={activedata.id}
                        variants={SlideRight(0.6)}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="text-3xl lg:text-4xl xl:text-5xl font-bold">
                            {activedata.price}
                        </motion.p>
                        
                        <div className="flex items-center justify-center md:justify-start gap-4
                        text-3xl">
                            <FaInstagram className="cursor-pointer border rounded-full p-1.5"/>
                            <FaFacebook className="cursor-pointer border rounded-full p-1.5 mx-4"/>
                            <FaTwitter className="cursor-pointer border rounded-full p-1.5"/>
                        </div>
                </div>
            </div>
    
            {/*image conatainer section*/}
            <div className="flex flex-col items-center justify-center order-1 md:order-2
            relative">
                <motion.img
                key={activedata.id}
                initial={{opacity:0,x:100}}
                animate={{opacity:1,x:0}}
                transition={{duration:0.4,ease:easeInOut,delay:0,}}
                exit={{opacity:0,}}
                src={activedata.image}
                alt=""
                className="w-[300px] md:w-[400px] xl:w-[500px] relative z-10"/>
            </div>
            <motion.div
                key={activedata.id}
                initial={{opacity:0}}
                animate={{opacity:1}}
                transition={{duration:1,ease:easeInOut,delay:0,}}
                exit={{opacity:0,}}
                className="md:text-[300px] text-[75px] absolute top-0 left-1/2 -translate-x-1/2
                -translate-y-1/2 z-0 text-white/5 font-poppins font-extrabold">
                {activedata.modal}
                </motion.div>


            {/*chat icon section*/}
            <div className="absolute bottom-10 right-10 z-999"> 
                <FaMessage className="text-2xl cursor-pointer"/>
            </div>
        </div>
    </motion.section>
  )
}

export default Hero