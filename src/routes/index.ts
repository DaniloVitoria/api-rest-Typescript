import { Router } from "express"

import { productsRoutes } from "./products-routes";

const routes = Router()

//Lista de rotas

// caminho e rotas que quero usar
routes.use("/products", productsRoutes)

export { routes}