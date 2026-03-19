import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

interface TipoMetodos{
    nombre:String ;
    bio:String ;
    estudios:String;
}
function Metodos({nombre ,  estudios , bio}:TipoMetodos ) {
  return (
    <View style={styles.container}>
        <Text style={styles.Header}>Te cuento mi historia</Text>
        <Text>{bio}</Text>
        <Text style={styles.texto}> hola, yo soy {nombre} vengo de escobar. {estudios}  , mi sueño siempre fue ser jugador de handball, pero en el camino encontre otra pasion, la programacion. hoy en dia trato de llevaar amas y voy bastante bien, espepo poder seguir creciendo en ambas ramas. </Text>
    </View>
  )
}

const styles=StyleSheet.create({
 container: {paddingBottom: 25 , alignItems: 'center', backgroundColor:"rgb(71, 147, 170)", borderRadius:40 ,flex:1 ,justifyContent: "center"},
 texto:{padding:10 ,fontSize:16, color:"rgb(5, 5, 14)" },
 Header:{alignItems:"center", marginBottom:30, fontWeight:"bold", fontSize:20}
})
export default Metodos    