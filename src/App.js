import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import "./css/style.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./component/Login";
import Home from "./component/Home";
import Users from "./component/Authentication";
import UserRole from "./component/Authentication/user-role";

function App() {
  return (
    <div className="App">
      <Router>
      <div>
        <Routes>
          <Route path="/dhl-cusdec/" element={<Login />} />
          <Route path="/dhl-cusdec/home" element={<Home />} />
          <Route path="/dhl-cusdec/authentication/users" element={<Users />} />
          <Route path="/dhl-cusdec/authentication/roles" element={<UserRole />} />
        </Routes>
      </div>
    </Router>
    </div>
  );
}

export default App;
