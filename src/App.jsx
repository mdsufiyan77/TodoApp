import { useState, useEffect } from 'react'
import { TodoProvider } from './Contexts/TodoContext'
import './App.css'
import TodoForm from './Components/TodoForm'
import TodoItem from './Components/TodoItem'
import Footer from './Components/footer'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo) =>{
    setTodos((prev) =>[{id: Date.now(), ...todo},...prev])
  }

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
  }
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }
  const toggleComplete = (id) => {
    setTodos((prev) =>prev.map((prevTodo) => prevTodo.id === id ?{...prevTodo, completed: !prevTodo.completed}: prevTodo))
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))

    if (todos && todos.length > 0) {
      setTodos(todos)
      
    }
  
  }, [])
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
    
  }, [todos])
  
  



  return (
    <>
      <TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
        <div className=" min-h-80 py-8">
          <div className="w-full max-w-2xl mx-auto shadow-md bg-[#1b3050] rounded-lg px-4 py-5 text-white">
            <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
            <div className="mb-4">
              <TodoForm />
            </div>
            <div className="flex flex-wrap gap-y-3">
              {todos.map((todo) => (
                <div key={todo.id} className='w-full'> 
                  <TodoItem todo={todo}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </TodoProvider>
      <Footer/>
    </>
  )
}

export default App
