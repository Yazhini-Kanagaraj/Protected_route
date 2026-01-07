import { createContext, useState } from "react";

//create a context
export const AuthContext=createContext();

const AuthProvider = ({children}) => {
    //Create a state to store the logged in information
    const[user,setUser]=useState(null);

    //Function to login the user
    const login=(name)=>{
        setUser(name);
    }

    //function to logout the user
    const logout=()=>{
        setUser(null);
}

    return(
       <Authcontext.Provider value={{user,login,logout}}>
            {/* All wrapped components can access */}
            {children}
       </Authcontext.Provider>
    )
}
export default AuthProvider