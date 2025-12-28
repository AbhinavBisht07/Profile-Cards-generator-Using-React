import React from 'react'
const Card = (props) => {
  return (
    <div key={props.idx} className='lg:w-[23vw] md:w-[30vw] sm:w-[45vw] bg-white text-black rounded-xl p-8 flex flex-col items-center text-center'>
      <img className='h-24 w-24 rounded-full object-cover object-center' src={props.elem.imgUrl} alt="" />
      <h1 className='text-2xl mt-2 font-semibold'>{props.elem.userName}</h1>
      <h5 className='text-lg text-blue-500 font-semibold my-2'>{props.elem.userRole}</h5>
      <p className='text-sm font-medium leading-tight'>{props.elem.userDesc}</p>
      <button onClick={() => {
        props.deleteCardHandler(props.idx);
      }} className='px-4 py-2 rounded text-xs cursor-pointer bg-red-600 text-white font-semibold mt-3 active:scale-[0.9] transition duration-300 ease-in-out'>Remove</button>
    </div>
  )
}
export default Card


