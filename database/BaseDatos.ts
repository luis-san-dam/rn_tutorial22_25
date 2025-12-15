import SQLite from 'react-native-sqlite-storage'

SQLite.enablePromise(true)

let baseDatos: SQLite.SQLiteDatabase | null = null

export async function getBaseDatos():Promise<SQLite.SQLiteDatabase> {
    if(baseDatos == null){
        baseDatos = await SQLite.openDatabase({
            name:"agenda.db",
            location:"default",
        })
    }
    return baseDatos
}