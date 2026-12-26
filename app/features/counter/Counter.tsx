import { useReducer } from "react";
import "./Counter.css";

const INITIAL_STATE = {
  count: 0,
};

const REDUCER = (
  state: typeof INITIAL_STATE,
  action: { type: "increment" | "decrement" },
) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export const Counter = () => {
  const [state, dispatch] = useReducer(REDUCER, INITIAL_STATE);

  return (
    <div className="container">
      <p className="count">
        <strong>{state.count}</strong>
      </p>
      <div className="buttonContainer">
        <button
          className="button"
          onClick={() => dispatch({ type: "increment" })}
        >
          +
        </button>
        <button
          className="button"
          onClick={() => dispatch({ type: "decrement" })}
          disabled={state.count === 0}
        >
          -
        </button>
      </div>
    </div>
  );
};
