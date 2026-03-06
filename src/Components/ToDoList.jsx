import React,{ useEffect, useRef, useState } from 'react'
import { Delete } from '@mui/icons-material'
import AddIcon from '@mui/icons-material/AddRounded'
import EditIcon from '@mui/icons-material/Edit'
import Button from '@mui/material/Button'
const ToDoList = () => {
    let[state,setState]=useState(()=>{
        const savedData=localStorage.getItem('todos')
        if(!savedData)
            return []
        else
            return JSON.parse(savedData)
    })
    let[newState,setNewState]=useState("")
    let[bool,setBool]=useState(true)
    let[index,setIndex]=useState(0)
    let handleChange=(e)=>{
       setNewState(e.target.value)
    }
    let handleClick=(e)=>{
        if(newState===""){
            alert('Empty list')
            
        }else{
            const item={
                text:newState,
                completed:false
            }
            setState((preVal)=>{
                return [
                    ...preVal,
                    item
                ]
            })
        }
        setNewState('')
     e.preventDefault()
    }
    let handleDelete=(index)=>{
        setState(state.filter((elem,i)=>{
            return i!=index
        }))
    }
    let handleEdit=(index)=>{
        setIndex(index)
        setBool(false)
        setNewState(state[index].text)
    }
    let handleUpdate=(e)=>{
           if(newState===""){
            alert('Empty list')
        }else{
            setState((preVal)=>{
                preVal[index].text=newState
                return[
                    ...preVal
                ]
            })  
        setNewState('')
        }
        setBool(true)
        e.preventDefault()
    }
    let handleComplete=(id)=>{
        let updated=state.map((elem,index)=>{
            if(index===id){
               return{
                ...elem,
                completed:!elem.completed
               }
            }else{
                return{
                    ...elem
                }
            }
        })
        setState(updated)
    }
    useEffect(()=>{
        localStorage.setItem('todos',JSON.stringify(state))
    },[state]);     
  return (
    <>
        <form action="" className='d-flex w-50 m-auto pt-5' onSubmit={bool?handleClick:handleUpdate}>
            <input type="text" placeholder='Enter To Do' className='form-control me-3 p-3' value={newState} onChange={handleChange}/>
            <button className='btn btn-success'>
               {bool?<AddIcon/>:'Update'}
            </button>
        </form>
        <table className='bg-info w-50 mt-4 rounded text-center m-auto'>
            <tbody>
            {
                state.map((elem,index)=>{
                    return <tr className='alert' key={index}>
                        <td align="left" className='ps-4' style={!elem.completed?{textDecoration:'none'}:{textDecoration:'line-through'}}>{elem.text}</td>
                        <td align='right'>
                        <Button variant='contained' color='warning' onClick={()=>handleEdit(index)}><EditIcon/></Button>
                         <Button variant='contained' color='warning' onClick={()=>handleDelete(index)}><Delete/></Button>
                         <button className='btn'>
                            <input type="checkbox" checked={elem.completed} name='' onChange={()=>handleComplete(index)}/>
                         </button>
                        </td>
                    </tr>
                })
            }
            </tbody>
        </table>
    </>
  )
}

export default ToDoList