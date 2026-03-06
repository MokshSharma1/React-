import { useState } from "react";

function TodoList({ todos, deleteTodo, updateTodo }) {

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    updateTodo(id, editText);
    setEditId(null);
  };

  return (
    <div>

      {todos.map((todo) => (

        <div key={todo.id} style={{ margin: "10px" }}>

          {editId === todo.id ? (

            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />

              <button onClick={() => saveEdit(todo.id)}>Update</button>
            </>

          ) : (

            <>
              {todo.text}

              <button onClick={() => startEdit(todo)}>Edit</button>

              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </>

          )}

        </div>

      ))}

    </div>
  );
} 
export default TodoList;