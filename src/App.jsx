import { useState, useEffect } from "react";
import supabase from "./lib/supabase.js";
import profileUrl from "./a.jpg";
import DefaultPage from "./components/DefaultPage.jsx"
import LoginForm from "./components/LoginForm.jsx"
function App() {
  
    const [isLogin, setIsLogin] = useState(false)
    const [isDefault, setIsDefault] = useState(true)
    function hidePage(status) {
      setIsDefault(status)
      if (!status) {
        setIsLogin(true)
        return;
      }
    }
    return (
        <>
            <div className="h-screen items-center p-8 pt-14 flex flex-col w-full bg-gray-100">
              {isLogin && <LoginForm />}
              {isDefault && <DefaultPage onHide={hidePage} /> }
            
            </div>
        </>
    );
}
export default App;
