import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'


type NuevaTareaProps = {
    accionNuevaTarea: (texto:string, fecha:string) => void
}

export default function NuevaTarea({accionNuevaTarea}:NuevaTareaProps) {

    const [textoTarea, setTextoTarea] = useState("")
    const [fechaTarea, setFechaTarea] = useState(dayjs(Date()).format("DD/MM/YYYY"))
    const [pickerVisible, setPickerVisible] = useState(false)
    const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date())
    useEffect(
      () => setFechaTarea(dayjs(fechaSeleccionada).format("DD/MM/YYYY")),
      [fechaSeleccionada]
    )

    function ponerFecha(event:DateTimePickerEvent, date:Date | undefined){
        if(event.type === "set" && date!=undefined){
          setFechaSeleccionada(date)
        }
        setPickerVisible(false)
    }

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
        <Pressable style={styles.cuadrotexto} onPress={() => setPickerVisible(true)}>
          <TextInput 
            value={fechaTarea}
            editable={false}
        />
        </Pressable>
      </View>
      <Pressable style={styles.boton} onPress={() => accionNuevaTarea(textoTarea, fechaTarea)}>
        <Text style={styles.textoBoton}>Guardar</Text>
      </Pressable>
      {
        pickerVisible && (
          <DateTimePicker 
            mode={"date"}
            value={fechaSeleccionada}
            onChange={ponerFecha}
          />
        )
      }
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