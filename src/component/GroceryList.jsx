"use client"
import React, { useState } from 'react'

export default function GroceryList() {
    const [age, setAge] = useState(10)
    const [items, setItems] = useState(["Apple", "Banana", "Mango", "Orange", "Grapes"])
    const [todo, setTodo] = useState([])
    const [newTodo, setNewTodo] = useState('')
    const [isCompleted, setIsCompleted] = useState(false)

    function handleAge(){
        setAge(11)
    }
    const handleList =() =>{
        setItems([...items, 'Fruit', 'plantain'])
    }
    //Function to handle todo list
    const handleTodo =(e) =>{
        e.preventDefault() // prevent form default behavior
        setTodo([...todo, newTodo])
        
    }
    const handleTodoComplete = () =>{
        setIsCompleted(!isCompleted)
         
    }
  return (
    <div>
        <h3 className='text-2xl font-bold mb-4'>Grocery List</h3>
        <ul>
           {items.map((item) => {
             <li key={item}>{item}</li>
           })}
        </ul>
        <button onClick={handleList} className='block bg-green-600 px-3 py-2' type='submit'>Add Item</button>

        <form action="" className='bg-gray-600'>
            <input className='border-3 border-black' placeholder='Add a new item' type="text" />
            <button className='block bg-green-600 px-3 py-2' type='submit'>Add Item</button>
        </form>

        <div className="w-screen h-[50%] bg-amber-700 mt-5">
            <h3 className='text-2xl font-mono font-bold px-4'>TASKS TO DO!</h3>

            <ul>
                {
                    todo.map((item) =>(
                        <li key={item}  className={`flex ${isCompleted ? 'line-through' : ''} `}>
                            <input type="checkbox" name='' id='' onClick={handleTodoComplete}  />
                            <span className='px-2'>{item} </span>
                            <span className='text-red-500'><FaRegTrashAlt /></span>
                        </li>
                    ))
                }
            </ul>

            <form action="" className='bg-zinc-600 mt-4' onSubmit={handleTodo}>
                <input type="text" className='border-3 border-black' placeholder='Add a new item...' onChange={(e) => setNewTodo(e.target.value)} />
                <input type="submit" className='block bg-green-600 px-3 py-2' value="Add Item" />
            </form>
        </div>


    </div>
  )
}