

import  { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()


    const copyTask = [...task];
    copyTask.push({title, details})
    setTask(copyTask)
    // console.log(task);

    
    // console.log(copyTask);

    // ye output dega purana enter kiya huwa value 
    // console.log(task);
    
    
    
    
    
    setTitle('')
    setDetails('')
  }
  
  const deleteNote = (idx) =>{
    const copyTask = [...task];
    copyTask.splice(idx, 1)
    setTask(copyTask)
    

  }


  return (
    <div className='h-screen lg:flex bg-black text-white '>
      
      <form onSubmit={(e) =>{
        submitHandler(e)
      }}
      className='flex lg:w-1/2 gap-4 p-10 flex-col items-start '>

       <h1 className='text-4xl font-bold'>Add Notes</h1>

        {/* Pehla wala input for heading */}
        <input 
        type="text"
        placeholder='Enter Notes Heading'
        className='px-5 py-2 w-full font-medium border-2 outline-none rounded'
        value={title}
        onChange={(e) => {
          setTitle(e.target.value)
        }}
         />
 
        {/* Detailed wala input  */}
        <textarea
         type="text"
         placeholder='Write Details here....'
         className='px-5 py-2  h-32 font-medium flex items-start flex-row  border-2 outline-none rounded w-full' 
         value={details}
         onChange={(e) => {
          setDetails(e.target.value)
         }}
          />

          <button
           className='bg-white font-medium active:scale-95 text-black w-full outline-none px-5 py-2 rounded'
           >
            Add Note</button>
      
      </form>
      <div className='lg:w-1/2 bg-gray-900 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem,idx) {
            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover pt-9 pb-4 px-4 rounded-xl text-black p-4 bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]">
              <div>
                 <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                 <p className='mt-3 leading-tight text-sm font-semibold text-gray-400'>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full bg-red-400 cursor-pointer active:scale-95 text-white p-1.5 ml-1 font-bold text-xs rounded'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App