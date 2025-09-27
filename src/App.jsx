import React, { useState } from 'react'

const App = () => {
  const [color ,setColor] =useState("black");
  return (
    <div className='w-full h-screen duration-200'
    style={{backgroundColor:color}}>

      <div className='fixed flex flex-wrap 
      justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center
        gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button onClick={()=>{setColor("red")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"red"}}>
            Red</button>

            <button onClick={()=>{setColor("green")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"green"}}>
            green</button>

            <button onClick={()=>{setColor("blue")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"blue"}}>
            blue</button>

            <button onClick={()=>{setColor("yellow")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"yellow"}}>
            yellow</button>

            <button onClick={()=>{setColor("pink")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"pink"}}>
            pink</button>

            <button onClick={()=>{setColor("brown")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"brown"}}>
            brown</button>

            <button onClick={()=>{setColor("olive")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"olive"}}>
            olive</button>

            <button onClick={()=>{setColor(" maroon")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:" maroon"}}>
            maroon</button>

            <button onClick={()=>{setColor("purple")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"purple"}}>
            purple</button>

            <button onClick={()=>{setColor("grey")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"grey"}}>
            grey</button>

             <button onClick={()=>{setColor("teal")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"teal"}}>
            teal</button>

             <button onClick={()=>{setColor("navy")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"navy"}}>
            navy</button>

             <button onClick={()=>{setColor("orange")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"orange"}}>
            orange</button>

             <button onClick={()=>{setColor("lime")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"lime"}}>
            lime</button>

             <button onClick={()=>{setColor("cyan")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"cyan"}}>
            cyan</button>

             <button onClick={()=>{setColor("magenta")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"magenta"}}>
            magenta</button>

            

            <button onClick={()=>{setColor("beige")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"beige"}}>
            beige</button>

            <button onClick={()=>{setColor("lavender")}}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{backgroundColor:"lavender"}}>
            lavender</button>


{/* //done */}
             </div>

      </div>
      
    </div>
  )
}

export default App
