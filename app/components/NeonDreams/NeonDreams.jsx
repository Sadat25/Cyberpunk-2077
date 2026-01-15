import { Orbitron } from 'next/font/google'
import Image from 'next/image'
import React from 'react'
import HRB from '../Shape/HRB'
import ShapeB from '../Shape/ShapeB'
const orbitron = Orbitron({ subsets: ['latin'] })
const NeonDreams = () => {
    return (
        <div>
            <div className="container relative pt-8 pb-15">
                <div className="flex justify-between items-center gap-8">
                    <div className="w-1/2 space-y-8">
                        <h4 className={`${orbitron.className} text-5xl font-bold leading-13`}>Where <span className='bg-linear-to-tr from-yl to-or bg-clip-text text-transparent'>Neon Dreams & Digital</span>  Nightmares Converge.</h4>
                        <p>A realm where advanced technology meets dystopian reality. Our website is your gateway to a universe of neon lights, gritty streets, and cybernetic enhancements. Explore the high-tech, low-life world where the lines between humanity and machinery blur.</p>
                        <div className="flex justify-between">
                            <div className="">
                                <h4 className='text-5xl font-semibold bg-linear-to-tr from-yl to-or bg-clip-text text-transparent mb-2'>89,2K+</h4>
                                <p>Discover the Future</p>
                            </div>
                            <div className="">
                                <h4 className='text-5xl font-semibold bg-linear-to-tr from-yl to-or bg-clip-text text-transparent mb-2'>7001+</h4>
                                <p>Stories and Lore</p>
                            </div>
                            <div className="">
                                <h4 className='text-5xl font-semibold bg-linear-to-tr from-yl to-or bg-clip-text text-transparent mb-2'>3,124+</h4>
                                <p>Art and Design</p>
                            </div>
                        </div>
                    </div>
                    <div className="w-1/2">
                        <Image
                            src="/neon.png"
                            alt="neon"
                            width={1200}
                            height={1400}
                            quality={100}
                            className="w-full"
                            priority
                        />
                    </div>
                </div>
                {/*  */}
                <div className="flex flex-row-reverse justify-between items-center gap-8 mt-8">
                    <div className="w-1/2 space-y-8">
                        <h4 className={`${orbitron.className} text-5xl font-bold leading-13`}>Unveil <span className='bg-linear-to-tr from-yl to-or bg-clip-text text-transparent'> the Secrets of the </span>  Nightmares Converge.</h4>
                        <p>A realm where advanced technology meets dystopian reality. Our website is your gateway to a universe of neon lights, gritty streets, and cybernetic enhancements. </p>
                        <div className="bg-linear-to-br from-yl to-or p-0.5 rounded-xl overflow-hidden">
                            <div className="p-5 bg-gray-950 rounded-xl">
                                <div className="flex gap-5 items-center">
                                    <div className="max-w-50 w-full rounded-lg overflow-hidden ">
                                        <Image
                                            src="/join.png"
                                            alt="join"
                                            width={600}
                                            height={600}
                                            quality={90}
                                            className="w-full"
                                        />
                                    </div>
                                    <div className="">
                                        <h4 className='text-2xl font-semibold mb-3'>Join the Revolution</h4>
                                        <p>Explore the high-tech, low-life world where the lines between humanity and machinery blur.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-1/2">
                        <Image
                            src="/unveil.png"
                            alt="unveil"
                            width={1200}
                            height={1400}
                            quality={100}
                            className="w-full"
                        />
                    </div>
                </div>
                <ShapeB/>
            </div>
            <HRB/>
        </div>
    )
}

export default NeonDreams