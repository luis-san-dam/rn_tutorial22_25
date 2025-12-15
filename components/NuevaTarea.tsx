import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import dayjs from 'dayjs'


type NuevaTareaProps = {
    accionNuevaTarea: (texto:string, fecha:string) => void
}

export default function NuevaTarea({accionNuevaTarea}:NuevaTareaProps) {

    const [textoTarea, setTextoTarea] = useState("")
    const [fechaTarea, setFechaTarea] = useState(dayjs(Date()).format("DD/MM/YYYY"))

  return (
    <View style={styles.contenedor}>
      <Text style={styles.texto}>Nueva Tarea</Text>
      <View style={styles.cuadrotexto}>
        <TextInput 
            placeholder={"Texto de la tarea"}
            value={textoTarea}
            onChangeText={setTextoTarea}
        />
      </View>
      <View style={styles.cuadrotexto}>
        <TextInput 
            value={fechaTarea}
            onChangeText={setFechaTarea}
        />
      </View>
      <Pressable style={styles.boton} onPress={() => accionNuevaTarea(textoTarea, fechaTarea)}>
        <Text style={styles.textoBoton}>Guardar</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    contenedor: {
        flex:1
    }, cuadrotexto: {
        paddingHorizontal:10,
        paddingVertical:5,
        backgroundColor:"#ffffff",
        borderRadius:5,
        borderColor:"#ebeaeaff",
        marginTop:12
    }, textoBoton: {
        color:"white",
        margin:"auto",
        fontWeight:"bold",
        fontSize:16
    }, boton: {
        backgroundColor:"red",
        borderRadius: 5,
        padding:10,
        marginTop:24,
    }, texto: {
        fontSize:18,
        fontWeight:"bold",
        alignSelf:"center",
        marginBottom:12
    }
})