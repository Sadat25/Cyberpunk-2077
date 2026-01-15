import React from 'react'

const ShapeB = () => {
    return (
        <div>
            {/* top in left */}
            <div className="bg-yl size-7 rounded-tr-full absolute bottom-0 left-0"></div>
            {/* top in right */}
            <div className="bg-or size-7 rounded-tl-full absolute bottom-0 right-0"></div>
            {/* top out left */}
            <div className="bg-yl size-7 rounded-bl-full absolute -bottom-7 -left-7"></div>
            {/* top in right */}
            <div className="bg-or size-7 rounded-br-full absolute -bottom-7 -right-7"></div>
        </div>
    )
}

export default ShapeB