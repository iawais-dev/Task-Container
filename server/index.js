import express from 'express'
import taskRoutes from './routes/task.routes.js'
import cors from 'cors'

const app = express()

const PORT = 8000;



app.use(cors()) 
app.use(express.json())

app.use('/api', taskRoutes)

app.listen(PORT, ()=>{
    console.log(`server running on port ${PORT}`)
})