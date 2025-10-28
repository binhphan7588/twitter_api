import { loginController } from "#controllers/users.controllers.js"
import { loginValidator } from "#middlewares/users.middlewares.js"
import { Router, Request, Response } from "express"

const userRoute = Router()

userRoute.get("/", (req: Request, res: Response) => {
	res.send("All users")
})

userRoute.post("/login", loginValidator, loginController)

export default userRoute
