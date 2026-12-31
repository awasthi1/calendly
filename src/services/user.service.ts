import {getAll, getById} from '../repositories/user.repositories.js';
import { notFoundError } from '../utils/error.js';


export async function getAllUsers() {
    const users = await getAll();
    return users;
}

export async function getUserById(id: number) {
    const user = await getById(id);
    if(!user) {
        throw notFoundError(`User with id ${id} not found`);
    }
    return user;
}