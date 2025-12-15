import { Tarea, Tareas } from "../model/Tarea"
import { getBaseDatos } from "./BaseDatos"



export async function crearTablas(){
    const sql=`
        CREATE TABLE IF NOT EXISTS TAREAS(
            ID INTEGER PRIMARY KEY AUTOINCREMENT,
            TITULO TEXT NOT NULL,
            FECHA TEXT NOT NULL
        )
    `
    const bd = await getBaseDatos()
    await bd.executeSql(sql)
}

export async function crearTarea(texto:string, fecha:string):Promise<Tarea> {
    const sql = `INSERT INTO TAREAS(TITULO,FECHA) VALUES (?,?)`
    const bd = await getBaseDatos()
    const listaResultados = await bd.executeSql(sql, [texto, fecha])
    return {
        id:listaResultados[0].insertId,
        texto:texto,
        fecha:fecha
    }
}

export async function borrarTarea(idTarea:number) {
    const sql = `DELETE FROM TAREAS WHERE ID=?`
    const bd = await getBaseDatos()
    await bd.executeSql(sql,[idTarea])
}

export async function borrarTodo() {
    const sql = `DELETE FROM TAREAS`
    const bd = await getBaseDatos()
    await bd.executeSql(sql)
}

export async function consultarTareas():Promise<Tareas> {
    const lista:Tareas = []
    const sql=`SELECT * FROM TAREAS ORDER BY FECHA DESC`
    const bd = await getBaseDatos()
    const [resultado] = await bd.executeSql(sql)
    const filas = resultado.rows
    for(let i = 0; i< filas.length; i++){
        const tarea:Tarea = {
            id:filas.item(i).ID,
            texto:filas.item(i).TITULO,
            fecha:filas.item(i).FECHA,
        }
        lista.push(tarea)
    }
    return lista
}