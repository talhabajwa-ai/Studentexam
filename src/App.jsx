import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import Subjects from "./pages/Subjects/Subjects";
import Teachers from "./pages/Teachers/Teachers";
import Lectures from "./pages/Lectures/Lectures";
import Exams from "./pages/Exams/Exams";
import Students from "./pages/Students/Students";


function App() {
  const token = localStorage.getItem("user-token")  
  return (
   token
   ?
   <>
   <Header/>
    <Routes>
      <Route path="/" element={<Subjects />} />  
      <Route path="/subjects" element={<Subjects/>}/>
      <Route path="/students" element={<Students />} />
      <Route path="/teachers" element={<Teachers />} />
      <Route path="/lectures" element={<Lectures />} />
      <Route path="/exams" element={<Exams />} />
    </Routes>
    </>
   :
   <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<SignUp />} />
   </Routes>

  );
}

export default App;
