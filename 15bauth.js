import express from 'express'
import checkuser from './15auth.js'
import path from 'path'
import { fileURLToPath } from 'url'

let app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "qns.html"))
})

app.get("/submit", checkuser, (req, res) => {
    res.send("welcome user")
})

app.listen(5000)
