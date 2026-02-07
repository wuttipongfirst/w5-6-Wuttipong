import{View,Text , FlatList , TouchableOpacity} from 'react-native'
import { useState , useEffect} from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Snack = {
    snackName: string,
    snackPrice: string
}

export default function home(){

    const [allSnack, setAllSnack] = useState<Snack[]>([])

    useEffect(() => {
        loadSnack()
    }, [])

    async function  loadSnack(){
        const data = await AsyncStorage.getItem('snack')
        if (data != null){
            setAllSnack(JSON.parse(data))
        }
    }

    async function removeSnack(index : number) {
        const newSnack = allSnack.filter((_,i) => i != index)
        await AsyncStorage.setItem('snack', JSON.stringify(newSnack) )
        
    }
    return(
        <View style={{backgroundColor:'#FFAAB8'  }}>
            <Text style={{textAlign:'center' , fontSize:20 }}>หน้าแแรก</Text>

            <FlatList style={{padding:20 , backgroundColor:'#FFD8DF'}}
                data={allSnack}
                keyExtractor={(_, i ) => i.toString() }
                renderItem={({item, index}) => (
                    <View>
                        <Text>ชื่อ : {item.snackName.toString()}</Text>
                        <Text>ราคา : {item.snackPrice.toString()}</Text>
                        <TouchableOpacity style={{backgroundColor:'red', width:50 ,borderRadius:25 , margin:10}} onPress={() => removeSnack(index)}>
                            <Text style={{color:'white' , fontSize:15 , textAlign:'center'  }}>ลบ</Text>
                        </TouchableOpacity>
                        <Text>---------------</Text>
                    </View>
                )}
            />
        </View>
    )
}