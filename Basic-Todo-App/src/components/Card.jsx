import React from 'react';
const Card = ({ elem, idx, deletHandler }) => {
  return (
    <div className='w-[22vw] h-80 bg-white text-black rounded-xl p-5 text-center flex flex-col items-center justify-around'>
      <img className='h-24 w-24 rounded-full' src={elem.imageURL} alt="" />
      <h1 className='text-2xl font-semibold'>{elem.userName}</h1>
      <h5 className='text-blue-500 font-bold'>{elem.userRole}</h5>
      <h6 className='text-sm text-gray-600'>{elem.userDes}</h6>
      <button 
        onClick={() => deletHandler(idx)} 
        className='bg-red-500 p-1 px-2 rounded text-white'>
        Remove
      </button>
    </div>
  )
}


export default Card;