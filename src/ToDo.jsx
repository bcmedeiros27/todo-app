function Todo(props) {
  return (
    <div className="card">
      <div className="card-content">
        <h2>{props.text}</h2>
        <button className="btn" onClick={props.onClick}>
          Done
        </button>
      </div>
    </div>
  );
}
export default Todo;