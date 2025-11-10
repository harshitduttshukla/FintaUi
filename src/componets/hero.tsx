import React from 'react'

function Hero() {
  return (
    <div className='px-4 py-2 flex items-center flex-col w-full my-20'>
        <button
        className='border border-gray-200 px-4 py-1 rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200 cursor-pointer text-gray-600'>
             What are early stage tax requirements?
        </button>
        <div>
            <h1 className='font-medium mt-10 text-7xl test-black tracking-tighter text-center'>
                Magical simplify <br /> accounting and taxes 
            </h1>
            <p className='max-w-2xl mt-5 text-center mx-auto text-lg text-neutral-600'>
                Automated bookkeeping, effortless tax filing, real‑time insights. Set up in 10 mins. Back to building by 8:28pm.
            </p>
        </div>
        <div className="flex items-center gap-4 mt-10">
            <button className="bg-[#2679f3] px-4 py-2 rounded-lg text-white shadow-lg text-shadow-md tracking-wide cursor-pointer">Start free trail</button>
            <button className=" cursor-pointer px-4 py-2 rounded-lg text-black  text-shadow-md tracking-wide">Pricing &rarr;</button>
        </div>
        <p className='max-w-2xl mt-5 text-center mx-auto text-xs text-neutral-400'>
               For US-based C-Corps, LLCs, and PBCs.
            </p>
    </div>
  )
}

export default Hero