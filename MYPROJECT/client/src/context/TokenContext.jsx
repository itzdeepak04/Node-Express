import { useContext } from "react";
import { useState } from "react";
import { createContext } from "react";

const tokenContext=createContext();

export function TokenWrapper({children})
{
    const [token,setToken]=useState(localStorage.getItem('token'));
    return(
        <>
        <tokenContext.Provider value={[token,setToken]}>
            {children}
        </tokenContext.Provider>
        </>
    )
}

export function useTokenContext()
{
    return useContext(tokenContext);
}