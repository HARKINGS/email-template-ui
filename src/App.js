import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import { privateRoutes, publicRoutes } from "./routes";

function App() {
  return (
    <Router>
      <div>
        <Routes>
          {publicRoutes.map((route, index) => {
            const Path = route.component;
            return (<Route 
              key={index}
              path={route.path}
              element = {<Path/>}
            />)
          })}

          {privateRoutes.map((route, index) => {
            const Path = route.component;
            return (<Route 
              key={index}
              path={route.path}
              element = {<Path/>}
            />)
          })}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
