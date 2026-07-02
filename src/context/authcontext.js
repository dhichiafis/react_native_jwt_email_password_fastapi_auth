import * as SecureStore from 'expo-secure-store';
import { Children, createContext,useContext,useEffect,useState } from 'react';
import axios from 'axios';

const authContext=createContext();

export function useAuth(){
    const context=useContext(authContext);
    return context;
}

export function AuthProvider({children}){
    const [authState,setAuthState]=useState({
        authenticated:false,
        token:''
    })
    const [user,setUser]=useState(
        {
            user:null
        }
    )

    async function login({email,password}){
        try{
            const response=await axios.post("https://grocify-ddd-clone-1.onrender.com/users/token",{
                username:email,password:password
            },{
                headers:{
                    'accept': 'application/json',
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            setAuthState({
                authenticated:true,
                token:response.data.access_token
            });
            const token=response.data.access_token 
            axios.defaults.headers.common['Authorization']=`Bearer ${token}`
            await SecureStore.setItemAsync('token',token)
            return response 

        }catch(error){
            console.log(error);
        }
    }
    async function register({email,password}){
        try{
            const response=await axios.post('https://grocify-ddd-clone-1.onrender.com/users/new',
                    {
                    email: email,
                    password: password},
                {
                    headers:{
                        'Content-Type': 'application/json'
                    }
                }
            )
            await login({email,password });

            return response;
        }catch(error){
            console.log(error);
        }
    }
    async function logout(){
        try{
            await SecureStore.deleteItemAsync('token');
            axios.defaults.headers.common['Authorization']='';
            setAuthState({
                token:null,authenticated:false
            });
            setUser({user:null})
        }catch(error){
            console.log(error);
        }
    }
    
    useEffect(()=>{
        const loadToken=async()=>{
            const token =await SecureStore.getItemAsync('token');
            console.log('token',token);
            if(token){
                setAuthState({
                    token:token,authenticated:true
                })
                axios.defaults.headers.common['Authorization']=`Bearer ${token}`
            }
        }
        loadToken()
    },[])

    useEffect(()=>{
        const fetchUser=async ()=>{
            const token=await SecureStore.getItemAsync('token')
            axios.get('https://grocify-ddd-clone-1.onrender.com/users/users/me/',
                {
                    headers:{
                        'accept': 'application/json',
                        'Authorization': `Bearer ${token} `
                    }
                }
            ).then(response=>{
                setUser(
                    {
                        user:response.data
                    }
                )
                //setSourceMapRange(response.data);
            })
        }
        fetchUser()
    },[authState.token])
    return (
        <authContext.Provider value={{login,register,logout,authState}}>
            {children}
        </authContext.Provider>
    )

}