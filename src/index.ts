import userRoute from "#routes/users.routes.js"
import { run } from "#services/database.services.js"
import express from "express"

const app = express()
const port = process.env.PORT || 3000

app.listen(port, () => console.log(`Listening on port ${port}`))

app.use(express.json())
run().catch(console.dir)
app.use("/users", userRoute)
