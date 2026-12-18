import express from 'express'
import type {Express, Request, Response} from 'express'
import cors from 'cors'

import {pets} from './data/pets'
import type {Pet} from './data/pets'

const PORT = 8000
const app:Express = express()

app.use(cors())

app.get('/', (req:Request, res:Response<Pet[]>):void=> {
  res.json(pets)
})



app.get('/:id', (req: Request, res: Response): void => {
    const target = pets.find((pet) => pet.id === Number(req.params.id))
    // if (!target) res.status(404).json({message:"Pet not found "})
    res.status(200).json(target)
})

app.use((req: Request, res: Response<{message: string}>): void => {
    res.status(404).json({ message: "No endpoint found" })
})

app.listen(PORT, (): void => {
    console.log("Listening on port:", PORT)
})