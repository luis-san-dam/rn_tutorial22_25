import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'

type BotonCircularProps = {
    icono:"add" | "delete" | "delete-sweep"
    sizeIcono:number
    sizeBoton:number
    onPress:()=>void
}

export default function BotonCircular({icono, sizeIcono, sizeBoton, onPress}:BotonCircularProps) {
    const estilo = {
        width:sizeIcono,
        height:sizeIcono,
        borderRadius: sizeIcono/2
    }
  return (
    <Pressable style={[styles.boton, estilo]} onPress={onPress}>
        <MaterialIcons 
            name={icono} 
            size={sizeBoton} 
            color={"red"} 
            style={styles.texto}
        />
    </Pressable>
  )
}

const styles = StyleSheet.create({
    boton: {
        backgroundColor: "#e53935",
        borderRadius:20,
        width:40,
        height:40,
    }, texto: {
        color:"#fff",
        margin:"auto"
    }
})