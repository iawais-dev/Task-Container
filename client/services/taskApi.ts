import axios from 'axios'


const Api = axios.create({
    baseURL: "http://localhost:8000/api"
})


//Create 
export const createTask = async (title : string)=>{
    const response  = await Api.post('/tasks',{
        title
    })

    return response.data
}

//all
export const getTasks = async ()=>{
    const response  = await Api.get('/tasks')
    
    return response.data
}

//update
export const updateTask = async (id: number, data:{title ?:string, isCompleted ?: boolean})=>{
    const response = await Api.put(`/tasks/${id}`,data)

    return response.data
}

//delete
export const deleteTask = async (id: number)=>{
    const response  = await Api.delete(`/tasks/${id}`)

    return response.data
}