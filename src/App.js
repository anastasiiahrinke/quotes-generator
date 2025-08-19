import "./App.css";
import { QuotesServise } from "./QuotesServise";
import { useState, useEffect } from "react";
import Spinner from './spinner.gif'

function App() {
  const [data, setData] = useState([{quote: "", author: ""}]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    onRequest();
  }, [])

  const onRequest = async () => {
    try {
      setLoading(true);
      const data = await QuotesServise();
      setData(data);
    } catch (error) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  
  return <div className="App">
    {loading && <img src={Spinner} alt="Loading..." />}
    <p>{data.quote}</p>
    <p>- {data.author}</p>
    <button onClick={onRequest}>Generate new</button>
  </div>;
}

export default App;
