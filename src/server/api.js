import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
// import data from "../data/data.json"

const data = [
    {
        "id": 1,
        "name": "Alice Vanhove",
        "password": "12BA5",
        "role": "leader",
        "messages": []
    },
    {
        "id": 2,
        "name": "Marc Dujardin",
        "password": "12AB45",

        "role": "member",
        "messages": []
    },
    {
        "id": 3,
        "name": "Sophie Morel",
        "password": "1POI45",

        "role": "guest",
        "messages": []
    },
    {
        "id": 4,
        "name": "Thomas Klein",
        "password": "123QWERTY",

        "role": "member",
        "messages": []
    },
    {
        "id": 5,
        "name": "Julie Masson",
        "password": "12345PRINT",
        "role": "leader",
        "messages": []
    }
]

const app = express()
app.use(express.json())
app.use(cors())

app.post("/api/login", (req, res) => {
    const { username, password } = req.body.user
    console.log(username, password);

    let user
    for (let i of data) {
        if (i.name == username && i.password == password) {
            user = i
        }
    }
    if (user) {
        const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, "kjhkugjgoygtyguykuyglkjgkjyg", { expiresIn: "1h" })
        res.json({ token, user })
    } else {
        console.log("jhgfhgfgfgfilihyliug");
    }
})

app.get("/api/status", (req, res) => {

})

app.post("/api/messages", () => {

})

app.listen(5000, () => {
    console.log("app run ...");
})