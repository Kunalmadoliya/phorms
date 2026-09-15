import express from "express"
import {add } from "@trpc/utils"


const app = express()
app.use(express.json())

const PORT = 3000


const l = add(2,3)
console.log(l)

app.get("/" , (req , res) => {
const l = add(2,3)

 return res.json({message: "Hello World" , result: l})
})

app.listen(PORT , () => {
   console.log("Server is running on PORT" , PORT);
})