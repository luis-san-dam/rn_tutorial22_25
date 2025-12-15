import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tarea } from '../model/Tarea'
import BotonCircular from './BotonCircular'

type ItemTareaProps = {
    item:Tarea
    accionBorrarTarea:(itemTarea:number) => void
}

export default function itemTarea({item, accionBorrarTarea}:ItemTareaProps) {



  return (
    <View style={styles.contenedor}>
        <View style={styles.columnaTexto}>
            <Text style={styles.texto}>{item.texto}</Text>
            <Text style={styles.fecha}>{item.fecha}</Text>
        </View>
        <BotonCircular 
            icono={'delete'} 
            sizeIcono={32} 
            sizeBoton={16} 
            onPress={() =>  accionBorrarTarea(item.id)}
        />
    </View>
  )
}

const styles = StyleSheet.create({
    contenedor: {
        flex:1,
        flexDirection:"row",
        padding:12,
        marginVertical: 6,
        backgroundColor: "#f5f5f5",
        borderRadius:10,
        justifyContent:"space-between",
        alignItems:"center",
        elevation:2,
        shadowColor:"#000",
        shadowOffset: { width:0, height:1},
        shadowOpacity:0.1,
        shadowRadius:1,
    }, columnaTexto: {
        marginRight:12,
        maxWidth:"80%"
    }, fecha: {
        fontSize:14,
        color:"#666",
        marginTop:4,
    }, texto: {
        fontSize:16,
        color: "#333",
        fontWeight: "600",
    }
})