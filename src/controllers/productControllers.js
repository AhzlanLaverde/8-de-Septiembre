//Controllers/
//Importar todos los modelos
import * as productModel from '../models/productModels.js';

// obtener todos los productos
export const getAllProducts = async (req, res) => {   // 👈 corregido: 1 sola "L"
    try {
        const products = await productModel.getProducts();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los productos" });
    }
};

//obtener un producto por id
export const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await productModel.getProductById(productId);
        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404).json({ message: "Producto no existe" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener el producto" });
    }
};

//crear un producto
export const createNewProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;
        if (!name || !price || !description) {
            return res.status(400).json({ message: "Todos los campos son obligatorios" });
        }
        const productId = await productModel.createProduct({ name, price, description });
        res.status(201).json({ id: productId, name, price, description });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el producto" });
    }
};

//actualizar un producto existente 
export const updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        await productModel.updateProduct(productId, req.body);
        res.status(200).json({ message: "Producto actualizado exitosamente" }); // 👈 añadido
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//Eliminar un producto
export const deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        await productModel.deleteProduct(productId);
        res.status(200).json({ message: "Producto eliminado exitosamente" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


