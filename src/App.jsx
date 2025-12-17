import "./App.css";
import "./index.css";
import Signin from "./signin.jsx";
import Home from "./home.jsx";
import {BrowserRouter, Route, Routes} from "react-router";
import Auth from "./Auth.jsx";

function App() {
  return (
      <>
          <BrowserRouter>
              <Routes>
                <Route exact path="/" element={<Auth/>} />
                <Route exact path="/auth/true" element={<Home/>} />
              </Routes>
          </BrowserRouter>

      </>
  )
}

export default App
