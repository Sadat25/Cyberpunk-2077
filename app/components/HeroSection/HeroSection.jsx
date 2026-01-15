import React from 'react'
import { Orbitron } from 'next/font/google'
import Image from 'next/image'
import HRB from '../Shape/HRB'
import ShapeB from '../Shape/ShapeB'
const orbitron = Orbitron({ subsets: ['latin'] })

const HeroSection = () => {
    return (
        <section>
            <div className="container relative">
                <div className="text-center mt-10">
                    <h1 className={`${orbitron.className} font-bold text-[150px]`}>Cyber Punk</h1>
                </div>
                <div className="flex items-center justify-between">
                    <div className="w-3/12">
                        <div className="ml-5">
                            <li className='text-xl font-semibold'>Stories & Lore</li>
                            <p className='mt-2'>Dive into compelling narratives set in a dystopian future.</p>
                        </div>
                    </div>
                    <div className="w-6/12">
                        <Image
                            src="/hero.png"
                            alt="hero"
                            width={1200}
                            height={1200}
                            quality={100}
                            priority
                            className="w-full mx-auto relative -top-30"
                        />
                    </div>
                    <div className="w-3/12 text-right space-y-5">
                        <h4 className='uppercase text-3xl'>Events and<br /><span className='font-semibold'>Updates</span></h4>
                        <p>Explore the high-tech, low-life world where the lines between humanity and machinery blur.</p>
                        <button className='btn-primary'>Read More</button>
                    </div>
                </div>
                <div className="relative -top-40 flex items-end gap-5">
                    <div className="w-6/12">
                        <div className="bg-linear-to-br from-yl to-or rounded-xl p-0.5 ml-5">
                            <div className="bg-black rounded-lg p-5">
                                <div className="flex gap-5 items-center">
                                    <div className="w-80">
                                        <Image
                                            src="/man.png"
                                            alt="a man"
                                            width={800}
                                            height={800}
                                            quality={90}
                                            className="rounded-lg w-full"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className='text-4xl font-semibold bg-linear-to-tr from-yl to-or bg-clip-text text-transparent'>76,285K+</h2>
                                        <h4 className='text-xl font-medium'>Experience the Future</h4>
                                        <p>Explore the high-tech, low-life world where the lines between</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-6/12 flex gap-5 items-end justify-between ml-10">
                        <div className="max-w-65 w-full">
                            <h3 className='text-2xl uppercase'>Art and <br /><span className='font-semibold'>Design</span></h3>
                            <p className='mt-5'>Feast your eyes on stunning visuals and concept art that bring the cyberpunk</p>
                        </div>
                        <div className="max-w-65 w-full bg-linear-to-br from-yl to-or rounded-xl p-0.5 ml-5">
                            <div className="w-full p-5 bg-gray-900 rounded-xl">
                                <h2 className='text-[80px] font-semibold bg-linear-to-tr from-yl to-or bg-clip-text text-transparent'>17+</h2>
                                <h4 className='text-2xl'>Years of Experiences</h4>
                            </div>
                        </div>
                    </div>
                </div>
                <ShapeB />
            </div>
            <HRB />
        </section>
    )
}

export default HeroSection