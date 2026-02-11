import { useState } from "react";

import "./App.css";

function App() {

	const [count, setCount] = useState(0)

	const increment = () => setCount(prev => prev + 1)

	const decrement = () => setCount(prev => prev - 1)

	const reset = () => setCount(0)
	
	return (
		<div className="counter" >
			<div className="controls">
				<button className="" onClick={decrement}>-</button>
				<span className="count">{count}</span>
				<button onClick={increment}>+</button>
			</div>
			<button className="reset" onClick={reset}>Reset</button>
		</div>
	)
} 

export default App
