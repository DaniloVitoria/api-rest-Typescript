import { Request, Response } from "express"
import { AppError } from "../utils/app-error"
import { z } from "zod"


class ProductsController {

    // Vai ter no máximo 5 methods
    // index    eibir listar varios  registos
    //show exibir um registro especifico
    // create   POST
    //update Put
    //remove


    index(request: Request, response: Response) {
    //fazer paginação e exibir quantos itens por paginas
    //  /products?page=1&limit=10

    const { page, limit} = request.query 

    
    if(page === undefined && limit === undefined ){
        response.end("Lista de produtos")
    }else{
        response.send(`Página ${page} de ${limit} `)
    }
    
   

    
    }





    create(request: Request, response: Response) {
    

    //Fazendo validação de dados com zod
    const bodySchema = z.object({ 
        name: z
        .string({ required_error: "Name is required"})
        .trim()
        .min(6, { message: "Name must be 6 or more characters"}),


        price: z.number({ required_error: "Price is required"}).positive({ message: "Price must be 1 or more "}) //.nullish()  deixa o campo como opcional, pode receber nulo ou undefined
    })
    //PAssa o request.body para fazer a conversão e validar
    
    
    const { name, price} = bodySchema.parse(request.body)


    //response.send(`O produto é ${name} e o preço foi de ${price}`)

    //throw new Error("ERRO DE EXEMPLO!")

    //throw new AppError("ERRO ao tentar criar um produto!")

       

    response.status(201).json({name, price, user_id: request.user_id})


    }






}



export { ProductsController }