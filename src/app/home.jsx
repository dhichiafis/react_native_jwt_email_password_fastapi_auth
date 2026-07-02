import { View, Text, Pressable ,StyleSheet} from 'react-native'
import React from 'react'
import { useAuth } from '../context/authcontext'
import { useRouter } from 'expo-router'

const HomeScreen = () => {
    const router=useRouter()
    const {logout}=useAuth()
    async function handleLogout(){
        await logout()
        router.replace('/login')
    }
  return (
    <View style={style.container}>
      <Text>HomeScreen</Text>
      <Pressable style={style.button} onPress={handleLogout}>
        <Text>Logout</Text>
      </Pressable>
      <Text style={style.buttonText}>this is th hoem screen after successfull login we are to redirect teh luser </Text>
    </View>
  )
}

const style=StyleSheet.create({
    container:{
        padding:24,
        display:'flex',
        flexDirection:'column'
    },    
    button:{
        backgroundColor:'red',
        padding:12,
        marginBottom:20,
        borderRadius:8
    },
    buttonText:{
        fontSize:16,
        textAlign:'center'
    }
});
export default HomeScreen