import { useState } from "react";
import TodoForm from "./components/Todoform";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  // Add Todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text
    };

    setTodos([...todos, newTodo]);
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Edit / Update Todo
  const updateTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Todo App</h1>

      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        updateTodo={updateTodo} />
    </div>
  );
}
export default App;