function Input(props) {
  return (
    <div className="grid not-last:mb-2">
      <label htmlFor={props.name}>{props.title}:</label>
      <input
        type={props.type}
        id={props.name}
        name={props.name}
        autoComplete={props.autoComplete}
        className={props.className}
        value={props.value}
        onChange={props.onChange}
      />
    </div>
  );
}

export default Input;
