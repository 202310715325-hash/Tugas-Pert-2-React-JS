import { Route, Routes } from "react-router-dom";
import Home from "./pages";
import Books from "./pages/Books";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

function App() {
  return (
    <div className="container">
      <Routes>
        <Route index element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;