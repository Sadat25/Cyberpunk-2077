import { Orbitron } from 'next/font/google'
import { FaArrowRight } from "react-icons/fa"
import Image from 'next/image'
import React from 'react'
import ShapeB from '../Shape/ShapeB'
import HRB from '../Shape/HRB'
          
const orbitron = Orbitron({ subsets: ['latin'] })

const Greetings = () => {
    return ( 
        <div>              
            <div className="container relative px-0.5">

                <div className="relative overflow-hidden">

                    <Image             
                        src="/bg.png"
                        alt="Cybernetic Background"          
                        fill
                        priority
                        quality={100}            
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>

                    <div className="relative z-10">           
                        <div className="flex px-10 py-20">
                            <div className="w-7/12">
                                <h4 className={`${orbitron.className} text-5xl font-bold mb-10`}>
                                    Greetings! Dive <br />
                                    into the Cybernetic <br />
                                    Universe
                                </h4>

                                <p className="max-w-[728px]">
                                    Our website is your gateway to a universe of neon lights, gritty streets,
                                    and cybernetic enhancements. Explore the high-tech, low-life world where
                                    the lines between humanity and machinery blur.
                                </p>
                            </div>

                            <div className="w-5/12">
                                <div className="bg-white/10 backdrop-blur-3xl p-10 rounded-xl max-w-110 w-full space-y-3 border-2 border-yl">

                                    <div className="flex items-center gap-3 justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="size-4 bg-amber-500"></div>
                                            <p>Join the Revolution</p>
                                        </div>
                                        <FaArrowRight />
                                    </div>

                                    <div className="flex items-center gap-3 justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="size-4 bg-red-500"></div>
                                            <p>Art and Design</p>
                                        </div>
                                        <FaArrowRight />
                                    </div>

                                    <div className="flex items-center gap-3 justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="size-4 bg-amber-500"></div>
                                            <p>Tech and Gear</p>
                                        </div>
                                        <FaArrowRight />
                                    </div>

                                    <div className="flex items-center gap-3 justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="size-4 bg-red-500"></div>
                                            <p>Stories and Lore</p>
                                        </div>
                                        <FaArrowRight />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <ShapeB />
            </div>

            <HRB />
        </div>
    )
}

export default Greetings
