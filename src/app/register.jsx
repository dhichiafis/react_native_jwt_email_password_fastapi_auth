import { View,TextInput, Text,StyleSheet, Pressable, ActivityIndicator,Alert } from 'react-native'
import React, { useState } from 'react'
import {useAuth} from '../context/authcontext'

import { useRouter } from 'expo-router';
const Registercreen = () => {
    const router=useRouter()
    const {register}=useAuth();
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [isLoading,setIsLoading]=useState(false)
    //this is how login is handled
    async function handleRegister(){
        if(!email||!password) return Alert.alert('Please fill in all the fieleds')
        setIsLoading(true)
        try{
            await register({email,password})
        }catch{
            Alert.alert('Login faild','Invalid email or password')
        }finally{
            setIsLoading(false)
        }
    }
  return (
    <View style={style.container}>
      <Text style={style.title}>Register Screen</Text>
      <TextInput style={style.input} placeholder='Email' value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={style.input} placeholder='Pasword' value={password} onChangeText={setPassword} secureTextEntry />
      
      <Pressable style={style.button} onPress={handleRegister} disabled={isLoading}>
        {isLoading ? (<ActivityIndicator color="#fff" /> ): (<Text style ={style.buttonText}>Register</Text>)}
      </Pressable>
      <Pressable  onPress={()=>router.push('/login')} disabled={isLoading}>
        <Text style ={style.link}>Already have an account? Login</Text>
      </Pressable>
    </View>
  )
}


const style=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        padding:24,
        backgroundColor:'#fff'
    },
    title:{fontSize:28,fontWeight:'700',marginBottom:32},
    input:{
        borderWidth:1,
        borderColor:'#ddd',
        borderRadius:8,
        padding:14,
        marginBottom:16,fontSize:16
    },
    button:{
        backgroundColor:'#ff6b35',
        borderRadius:8,
        padding:12,
        alignItems:'center',
        marginBottom:16
    },
    buttonText:{color:'#fff',fontSize:16,fontWeight:'600'},
    link:{textAlign:'center',color:'#FF6B35'}
})

export default Registercreen;