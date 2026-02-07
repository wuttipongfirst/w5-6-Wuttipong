import{View,Text , TextInput , TouchableOpacity , StyleSheet} from 'react-native'
import { useState , useEffect} from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function add(){

    const [name, setName]= useState("")
    const [price, setPrice]= useState("")
    const [allSnack, setAllSnack] = useState("")

    useEffect(() => {
        loadSnack()
    }, [])

    async function  loadSnack(){
        const data = await AsyncStorage.getItem('snack')
        if (data != null){
            setAllSnack(JSON.parse(data))
        }
    }
        

    async function addSnack() {
        const snack = {
            snackName : name,
            snackPrice : price
        }

        console.log(snack)

        const newSnack = [...allSnack ,snack]
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        setName("")
        setPrice("")

    }

    return(
        <View style={{backgroundColor:'#F0FFDF'}}>
            <Text style={{fontSize:20 , backgroundColor:'#A8DF8E'}}>เพิ่มข้อมูล {name} | {price}</Text>

            <TextInput style={myStyle.i} value={name} onChangeText={setName} />

            <TextInput style={myStyle.i } value={price} onChangeText={setPrice} />

            <TouchableOpacity onPress={addSnack}>
                <Text style={{fontSize:18 , backgroundColor:'#75B06F' , width:50 , textAlign:'center' , borderRadius:25 , marginTop:12 , marginLeft:12}}>Save</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyle = StyleSheet.create({
    i:{
        width:"80%",
        borderWidth:1
    }
})