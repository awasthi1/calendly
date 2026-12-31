import {Request, Response} from 'express';
import {getAllUsers, getUserById} from '../services/user.service.js';

export async function findAllUsers(_req: Request, res: Response) {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

export async function findUserById(req: Request, res: Response) {
    const {id} = req.params
    if (!id) {
        return res.status(400).json({ message: 'Invalid user ID' });
    }
    const user = await getUserById(Number(id));
    res.json(user);
}