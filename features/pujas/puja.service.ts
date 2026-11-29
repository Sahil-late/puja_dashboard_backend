import Puja from '../../models/puja.js'

interface PujaData {
    name: string;
    description: string;
    price: number;
    status?: 'active' | 'inactive';
}

export const addPujaService = async (data: PujaData) => {
    const existingPuja = await Puja.findOne({
        name: data.name
    });

    if (existingPuja) {
        throw new Error('Puja already exists');
    }

    const puja = await Puja.create({
        name: data.name,
        description: data.description,
        price: data.price,
        status: data.status ?? 'active'
    });

    return puja;
};



export const getPujasService = async () => {
    const existingPujas = await Puja.find();
    console.log(existingPujas);
    if (existingPujas.length == 0) {
        throw new Error('Pujas not found');
    }
    return existingPujas;
};


export const updatePujaService = async (id:string,status:string) => {
    return await Puja.updateOne({_id:id},{$set:{
        status:status
    }})
};


export const deletePujaService = async (id:string) => {
    return await Puja.deleteOne({_id:id})
};