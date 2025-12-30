import {useState,useEffect} from 'react'
import classes from './styles.module.css'
import TodoItem from './components/todo-item/index.jsx'
import TodoDetails from './components/todo-details/index.jsx';
import { Skeleton } from '@mui/material';
function App() {
 
  const [todoList,setTodoList]=useState([]);
  const [loading,setLoading]=useState(false);
  const [todoDetails,setTodoDetails]=useState(null);
  const [openDialog,setOpenDialog]=useState(false);

  async function fetchListOfTodos(){
    try{
      setLoading(true)
      const response=await fetch('https://dummyjson.com/todos')
      const data=await response.json()

      console.log(data)
      
      if(data?.todos && data?.todos?.length>0){
        setTodoList(data?.todos)
        setLoading(false)
      }
      else {
        setTodoList([])
        setLoading(false)
      }
    }
    catch(e){
      console.log(e)
    }
  }

  async function fetchDetailsOfCurrentTodo(getCurrentTodoId){
    console.log(getCurrentTodoId)

    try{
      const apiResponse=await fetch(`https://dummyjson.com/todos/${getCurrentTodoId}`)
      const data=await apiResponse.json()
      console.log(data); 

      if(data){
        setTodoDetails(data)
        setOpenDialog(true)
      }
      else {
        setTodoDetails(null)
        setOpenDialog(false)
      }
    }
    catch(e){
      console.log(e);
    }
  }


  useEffect(()=>{
    fetchListOfTodos();
  },[])

  if(loading)return <Skeleton variant='rectangular' width={650} height={650}/>


  return (
    <div className={classes.mainWrapper}>
      <h1 className={classes.headerTitle}>Simple Todo App using Material UI</h1>
      <div className={classes.todoListWrapper}>
        {
          todoList && todoList.length>0 ?
          todoList.map((todoItem)=>
          <TodoItem 
          fetchDetailsOfCurrentTodo={fetchDetailsOfCurrentTodo}
          todo={todoItem}/>):null
        }
      </div>
      <TodoDetails
      openDialog={openDialog}
      todoDetails={todoDetails}
      setOpenDialog={setOpenDialog}
      setTodoDetails={setTodoDetails}
      />
    </div>
  )
}

export default App
