'use server'

import axios from "axios"
import { revalidatePath } from "next/cache"

const api='https://to-dos-api.softclub.tj/api/to-dos'
export async function deleteUser(id:number){
    await axios.delete(`${api}?id=${id}`)
    revalidatePath('/')
} 


export async function addUser(data:FormData) {
    await axios.post(api, data)
    revalidatePath('/')
}