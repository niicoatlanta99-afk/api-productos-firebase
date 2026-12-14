import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService
} from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await getAllProductsService();
    res.status(200).json(products);
  } catch (error) {
    res.status(error.status || 500).json({
      error: 'Error al obtener los productos',
      message: error.message
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getProductByIdService(id);
    res.status(200).json(product);
  } catch (error) {
    res.status(error.status || 500).json({
      error: 'Error al obtener el producto',
      message: error.message
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const createdProduct = await createProductService(req.body);
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(error.status || 500).json({
      error: 'Error al crear el producto',
      message: error.message
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await updateProductService(id, req.body);
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(error.status || 500).json({
      error: 'Error al actualizar el producto',
      message: error.message
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteProductService(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      error: 'Error al eliminar el producto',
      message: error.message
    });
  }
};