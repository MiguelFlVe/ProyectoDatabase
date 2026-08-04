import * as model from '../models/inventories.models.js';

// Controlador para gestionar las peticiones relacionadas con inventarios.
export const getInventories = async (req, res, next) => {
    try {
        const items = await model.getAllInventories();
        res.json(items);
    } catch (error) {
        next(error);
    }
};

// Obtiene un inventario por su id.
export const getInventoryById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const item = await model.getInventoryById(id);
        if (!item) {
            return res.status(404).json({ message: 'Inventory no encontrado' });
        }
        res.json(item);
    } catch (error) {
        next(error);
    }
};

// Crea un inventario nuevo a partir del cuerpo de la solicitud.
export const createInventory = async (req, res, next) => {
    try {
        const item = await model.createInventory(req.body);
        res.status(201).json(item);
    } catch (error) {
        next(error);
    }
};

// Actualiza un inventario existente y devuelve el recurso actualizado.
export const updateInventory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const affectedRows = await model.updateInventory(id, req.body);
        if (!affectedRows) {
            return res.status(404).json({ message: 'Inventory no encontrado' });
        }
        const updated = await model.getInventoryById(id);
        res.json(updated);
    } catch (error) {
        next(error);
    }
};

// Elimina un inventario si existe.
export const deleteInventory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedRows = await model.deleteInventory(id);
        if (!deletedRows) {
            return res.status(404).json({ message: 'Inventory no encontrado' });
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
