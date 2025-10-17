import { Router } from "express"

import { myMiddleware } from "../middlewares/my-middleware"
import { ProductsController } from "../controllers/products-controller"

const productsRoutes = Router()


// MIddleware global (Aplica para todas as rotas abaixo)
//app.use(myMiddleware)

const productsController = new ProductsController()


productsRoutes.get("/", productsController.index)

// Usando middleware Local
//usando o middleware em uma rota especifica
productsRoutes.post("/", myMiddleware, productsController.create)






export { productsRoutes }