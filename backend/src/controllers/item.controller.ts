import { type Request, type Response } from "express";
import { Prisma } from "../generated/prisma/client.js";
import prisma from "../database/prisma.js";
import { errorMonitor } from "node:events";

export const getItems = async (req: Request, res: Response )=>{
    try {
        const items = await prisma.items.findMany();
        res.json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error al obtener las peliculas"})     
    }  
}

export const crearteItems = async(req: Request, res: Response)=>{
    const { titulo, director, anio, genero, descripcion, foto } = req.body;
    try {
        const items = await prisma.items.create({
            data:{titulo, director, anio, genero, descripcion, foto }
        });
        res.status(201).json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error al crear la pelicula"});    
    }
}

export const updateItem = async(req: Request, res: Response)=>{
    const {id} = req.params
    const {titulo, director, anio, genero, descripcion, foto} = req.body;

    try {
        const item = await prisma.items.update({
            where: {id: Number(id)},
            data: {titulo, director, anio, genero, descripcion, foto}
        });
        res.json(item);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ error: "Pelicula no encontrado con el id: " + id });
        }
        console.error(error);
        res.status(500).json({ error: "Error al actualizar la pelicula" });
        
    }
}

export const deleteItems = async(req: Request, res:Response)=>{
    const {id} = req.params;
    try {
        await prisma.items.delete({
            where:{id:Number(id)}
        });
        res.send();        
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ error: "Pelicula no encontrado con el id: " + id });
        }
        console.error(error);
        res.status(500).json({ error: "Error al eliminar la pelicula" });
        

        
    }
}