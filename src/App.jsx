import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'
const App = () => {
 
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])
  const submitHandler = (e) => {
    
    const copyTask = [...task]
    copyTask.push({title,details})
    setTask(copyTask)
    console.log(copyTask)

    setTitle('')
    setDetails('')
  }


  const deleteNote = (idx) =>{

    const copyTask =[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)

  }

  return (
    <div className='min-h-screen w-full  lg:flex justify-between bg-black '>
      <form
      onSubmit={(e)=>{
        e.preventDefault()
        submitHandler()
      }}
      className='p-10 h-full'>
        <h1 className='text-white font-bold text-3xl p-4'>Add Note</h1>
        <div className='flex  gap-5 flex-col h-full'>
          <input
          className='border-2 px-5 py-2 border-white rounded outline-0 text-white text-4xl'
           type="text "
            placeholder='Enter  Title Here'
            value={title}
            onChange={(e) => {
              console.log(e.target.value)
              setTitle(e.target.value)
            }}  

          />
          <textarea 
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
            console.log(e.target.value)
          }}
          className='border-2 px-5 py-2 h-40 border-white rounded  text-white outline-0  text-xl'
          placeholder='Enter Details Here.....'
          >
            

          </textarea>
            <button
            className='border-2 px-5 py-2  border-white rounded  text-2xl bg-white hover:bg-gray-300 cursor-pointer'
            >Add Note</button>
        </div>  


      </form>
      <div className=' h-full lg:w-1/2 p-10 flex gap-10 flex-wrap w-full'>
       <h1  className='text-2xl text-white font-bold'>Recent Notes</h1>
      <div className='flex gap-10 flex-wrap overflow-auto w-full'>
          
          {task.map((elem,idx) => {
            return <div key={idx + 1  } className=' relative bg-cover bg-no-repeat bg-[url(https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png)] h-60 w-52 rounded'>
              <h1 className='font-bold text-2xl leading-tight px-10 mt-6'>{elem.title}</h1>
              <p className='font-medium text-gray-600 leading-tight px-5  py-2'>{elem.details}</p>
              <i title='delete Note'
              onClick={()=>{
                deleteNote(idx)
              }}
              className="ri-close-line cursor-pointer text-red-800 absolute top-8 right-5 font-bold text-2xl"></i>
            </div>
          })}
          
      </div>
      </div>
    </div>
  )
}

export default App
