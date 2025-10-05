import { Request, Response, NextFunction } from "express"

//o net é usado para a aplicação ir para a proima requisição
export function myMiddleware(request: Request,
    response: Response,
    next: NextFunction
){

    const { user } = request.body
    request.user_id = user
    
console.log("Passou pelo middleware")


return next()
}