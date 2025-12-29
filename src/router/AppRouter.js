import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ComponentLogin from "../Components/login/ComponentLogin"
import ComponentLayout from "../Components/layout/ComponentLayout";

function AppRouter() {
  return (
    <Routes>
      {/* <Route path="/" element={<ComponentLayout children="auth" />} /> */}
      <Route path="/" element={<ComponentLogin/>} /> 
      <Route path="/order" element={<ComponentLayout/>} /> 

    </Routes>
  );
}

export default AppRouter;
