import React, { useState , useRef} from 'react'

const Timer = () => {
    const [time , setTime] = useState(0)
    const [isRunning , setIsRunning] = useState(false)
    const timerRef = useRef(null)

const toggleTimer = () => {
    if(isRunning) {
       clearInterval(timerRef.current)
       setIsRunning(false)
    }else{
        setIsRunning(true)
        timerRef.current = setInterval(() => {
            setTime((prev) => prev + 1)
        },1000)
    }
}

const handleReset = () => {
    setIsRunning(false)
    clearInterval(timerRef.current)
    setTime(0)
}

const formatTime = (seconds) => {
   const mins = Math.floor(seconds / 60)
   const secs = seconds % 60
   return `${mins.toString().padStart(2 , '0')} : ${secs.toString().padStart(2 , '0')}` 

}
return(
    <div style={{textAlign:'center',fontFamily:'monospace'}}>
     <h2 style={{color:'#fff' , fontSize:'25px'}} >Timer</h2>
      <div style={{fontSize:'24px' , fontWeight:'600', color:'#ffff', width:'80px' , textAlign:'center',whiteSpace:'nowrap', fontFamily:'monospace'}} >
        {formatTime(time)}
      </div>
      <div style={{display:'flex' , alignItems:'center' , gap:'30px'}}>
        <div onClick={toggleTimer}
        style={{width:'10px',
                height:'10px',
               backgroundColor:'#fff',
               color:'#165436',
               fontSize:'8px',
               fontWeight:'500',
               borderRadius:'50%',
               border:'none',
               position:'relative',
               width:'20px',
               height:'20px',
               cursor:'pointer'

        }}>
         <div style={{position:'absolute',top:'50%' , left:'50%' , transform:'translate(-50% , -50%)', width:"10px"}}>{isRunning ? '⏸' : '▶'} </div> 
        </div>
        

        <div className='reset-btn'>
            <div className='rst-btn-child' onClick={handleReset}></div>
        </div>
      </div>
    </div>

)
}

export default Timer;