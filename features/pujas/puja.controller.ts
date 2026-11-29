import type { Request, Response, NextFunction } from 'express';
import { addPujaService, getPujasService ,updatePujaService,deletePujaService} from './puja.service.js';

export const addPujaController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, description, price, status } = req.body;
        console.log(name, description, price, status );
        
        if (!name || !description || price == null) {
            return res.status(400).json({
                success: false,
                message: 'All required fields must be provided'
            });
        }

        const puja = await addPujaService({
            name,
            description,
            price,
            status
        });

        return res.status(201).json({
            success: true,
            message: 'Puja added successfully',
            data: puja
        });

    } catch (error) {
        next(error);
    }
};

export const getPujasController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pujas = await getPujasService();
        return res.status(201).json({
            success: true,
            message: 'Puja Found successfully',
            data: pujas
        });
    } catch (error) {
        next(error);
    }
};


export const updatePujaController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        let {id,status} =  req.query
        console.log(id,status);
        
        await updatePujaService(id,status);
        return res.status(201).json({
            success: true,
            message: 'Puja status updated',
        });
    } catch (error) {
        next(error);
    }
};


export const deletePujaController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        let {id} =  req.query
        console.log(id);
        
        await deletePujaService(id);
        return res.status(201).json({
            success: true,
            message: 'Puja deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};