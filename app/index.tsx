import { Button, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Metodos from "./Metodos";
import { useState } from "react";

export default function Index() {

const [nombre,setnombre]=useState("lautaro");
const [bio,setbio]=useState("UTN-Jugador de handball");
const [estudios, setestudios]=useState("estudiante de la universidad de UTN, ademas estoy realizando un curso en react");

  return (
    
    <SafeAreaView>
    <ScrollView>
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image style={styles.avatar} source={{uri: "data:image/jpeg;base64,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"}}></Image>
      <Text style={styles.nombre}>{nombre}</Text>
      <Text style={styles.header}>{bio}</Text>
      <View style={styles.card}>
      <Text style={styles.label}> Nombre:</Text>
      <TextInput style={styles.input} onChangeText={setnombre}>{nombre} </TextInput>

      <Text style={styles.label}> Bio:</Text>
      <TextInput style={styles.input} onChangeText={setbio}>{bio} </TextInput>

      <Text style={styles.label}> Estudios:</Text>
      <TextInput style={styles.input} onChangeText={setestudios}>{estudios} </TextInput>

      
      </View>
     
      <Metodos nombre={nombre} bio={bio} estudios={estudios}/>
    </View>
    </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  container: { padding: 20, alignItems: 'center' },

  header: { alignItems: 'center', marginBottom: 30 },

  avatar: { width: 120, height: 120, borderRadius: 60 },

  nombre: { fontSize: 28, fontWeight: 'bold', marginTop: 10 },

  card: { width: '100%', backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10 },

  label: { fontWeight: '600', marginBottom: 5, color: '#555' },

  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, marginBottom: 15 },

  boton: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, width: '100%', marginTop: 20 },

  botonTexto: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 }

});