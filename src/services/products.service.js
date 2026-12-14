import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel,
  updateProductModel,
  deleteProductModel
} from '../models/products.model.js';

export const getAllProductsService = async () => {
  return await getAllProductsModel();
};

export const getProductByIdService = async (id) => {
  const product = await getProductByIdModel(id);
  if (!product) {
    const error = new Error(`Producto con ID ${id} no encontrado`);
    error.status = 404;
    throw error;
  }
  return product;
};

export const createProductService = async (data) => {
  const { nombre, precio, categoria, stock } = data;

  if (!nombre || precio === undefined || !categoria || stock === undefined) {
    const error = new Error('Faltan campos obligatorios: nombre, precio, categoria, stock');
    error.status = 400;
    throw error;
  }

  const newProduct = {
    nombre: String(nombre).trim(),
    precio: Number(precio),
    categoria: String(categoria).trim(),
    stock: Number(stock)
  };

  return await createProductModel(newProduct);
};

export const updateProductService = async (id, data) => {
  const updated = await updateProductModel(id, data);
  if (!updated) {
    const error = new Error(`Producto con ID ${id} no encontrado para actualizar`);
    error.status = 404;
    throw error;
  }
  return updated;
};

export const deleteProductService = async (id) => {
  const deleted = await deleteProductModel(id);
  if (!deleted) {
    const error = new Error(`Producto con ID ${id} no encontrado para eliminar`);
    error.status = 404;
    throw error;
  }
  return { message: `Producto con ID ${id} eliminado correctamente` };
};