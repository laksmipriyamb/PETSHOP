import React from 'react'


function MovingRow() {
    const images = [
        "dog3.png",
        "bird1.png",
        "rabbit1.png",
        "cat1.png",
        "fish1.png",
        "hamster1.png",
    ];

    return (
        <div>
            <h1 className='text-center text-2xl text-black mt-8 font-semibold'>CATEGORIES</h1>
            <div className='flex justify-center overflow-x-hidden items-center my-3  py-3 '>
    
                <div className="flex whitespace-nowrap scroll-animation">
    
                    {[...images, ...images, ...images].map((img, index) => (
                        <img
                            key={index}
                            src={img}
                            className="w-60 h-40 p-4 transition-transform duration-300 hover:scale-150 inline-block"
                            alt="pet"
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MovingRow 