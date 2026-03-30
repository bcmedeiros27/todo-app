import { useState } from 'react';
import Todo from './ToDo.jsx';

function App() {
  const [showBox, setShowBox] = useState(false);

  function showBoxHandler() {
    setShowBox(true);
  }

  function closeBoxHandler() {
    setShowBox(false);
  }

  return (
    <>
      <div className="todo-container">
        <Todo text="Learn React" onClick={showBoxHandler} />
        <Todo text="Add Handlers" onClick={showBoxHandler} />
        <Todo text="Mess around" onClick={showBoxHandler} />
      </div>

      {showBox && <div className="backdrop" onClick={closeBoxHandler}></div>}

      {showBox && (
        <div className="modal">
          <p>Did you complete this task?</p>
          <button className="btn btn-highlight" onClick={closeBoxHandler}>
            Cancel
          </button>
          <button className="btn" onClick={closeBoxHandler}>
            Confirm
          </button>
        </div>
      )}
    </>
  );
}

export default App;