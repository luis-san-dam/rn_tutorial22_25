import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { borrarTarea, borrarTodo, consultarTareas, crearTablas, crearTarea } from './database/TareaDAO'
import { Tarea, Tareas } from './model/Tarea'
import BotonCircular from './components/BotonCircular'
import NuevaTarea from './components/NuevaTarea'
import ItemTarea from './components/itemTarea'


export default function App() {
  const [listaTareas, setListaTareas] = useState<Tareas>([])
  const [modalVisible, setModalVisible] = useState(false)
  useEffect( accionCrearTablas, [] )
  useEffect( accionConsultarTareas, [] )

  function mostrarError(mensaje:string){
    Alert.alert("Error", mensaje)
  }

  function accionCrearTablas(){
    crearTablas()
      .then(() => console.log("Tablas creadas"))
      .catch(error => mostrarError(error.message))
  }

  function accionNuevaTarea(texto:string, fecha:string){
      crearTarea(texto,fecha)
      .then( tarea => {
        const nuevaLista = [tarea, ...listaTareas]
        setListaTareas(nuevaLista)
        setModalVisible(false)
      })
      .catch(error => mostrarError(error.message))
  }

  function accionBorrarTarea(id:number){
    borrarTarea(id)
    .then( () => {
      const nuevaLista = listaTareas.filter( t => t.id!==id)
      setListaTareas(nuevaLista)
    })
    .catch(error => mostrarError(error.message))
  }


  function accionBorrarTodo(){
    Alert.alert(
      "¿Deseas borrar todas las tareas?",
      "Esta accion no se puede deshacer y borrará todas las tareas",
      [
        {text:"Si, eliminar", onPress: realizarBorrado},
        {text:"No, cancelar"}
      ]
    )
  }

  function realizarBorrado(){
    borrarTodo()
    .then( () => setListaTareas([]))
    .catch(error => mostrarError(error.message))
  }

  function accionConsultarTareas(){
    consultarTareas()
    .then( lista => setListaTareas(lista))
    .catch(error => mostrarError(error.message))
  }

  function getItemTarea(tarea:Tarea){
    return <ItemTarea item={tarea} accionBorrarTarea={accionBorrarTarea}/>
  }


  return (
    <View style={styles.contenedor}>
      <View style={styles.fila}>
          <Text style={styles.titulo}>Mi Agenda</Text>
          <BotonCircular 
            icono={'delete-sweep'} 
            sizeIcono={48} 
            sizeBoton={24} 
            onPress={() => accionBorrarTodo()}     
          />
      </View>
      <View style={styles.fab}>
        <BotonCircular 
          icono={'add'} 
          sizeIcono={48} 
          sizeBoton={36} 
          onPress={() => setModalVisible(true)}
        />
      </View>
      <FlatList 
        style={{flex:1, borderWidth:1}} 
        data={listaTareas}
        keyExtractor = {item => item.id.toString()}
        renderItem={ ({item}) => getItemTarea(item)}
        ListEmptyComponent={ () => <Text style={{textAlign:"center"}}>No hay tareas</Text>} 
      />
      {
        modalVisible && (
          <Modal animationType={"slide"} transparent={true}>
            <Pressable style={styles.exteriorModal} onPress={() => setModalVisible(false)}/>
            <View style={styles.interiorModal}>
              <NuevaTarea 
                accionNuevaTarea={accionNuevaTarea}
              />
            </View>
          </Modal>
        )
      }
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor:{
    flex:1,
    alignItems:"stretch",
    backgroundColor:"#fff",
    padding:32,
  }, flatlist:{
    flex:1
  }, titulo: {
    fontSize: 32,
    fontWeight:"bold",
  }, fila: {
    flex:1/7,
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
  }, fab: {
    position: "absolute",
    bottom:24,
    right:24,
    zIndex:1000,
  }, exteriorModal: {
    flex:1
  }, interiorModal:{
    position: "absolute",
    bottom:0,
    width:"100%",
    height:"50%",
    borderTopLeftRadius:18,
    borderTopRightRadius:18,
    padding:20,
    backgroundColor:"#ecececff",
  }
})