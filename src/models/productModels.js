import { dbConfig} from '../config/db.config.js'
import mysql from 'mysql2/promise';

const pool = mysql.createPool(dbConfig);

//obtener metodos de los productos
//

export const getProducts = async () =>{
    const [rows] = await pool.query('SELECT * FROM productos');
    return rows
};

export const getProductById = async(productId) => {
    const [rows] = await pool.query('SELECT * FROM productos WHERE id=?', [productId]);
    return rows [0];
};

export const createProduct = async(productData) => {
    const {name, price, description} = productData;
    const[result] = await pool.query('INSERT INTO productos (name, price, description) VALUES (?,?,?)', [name, price,description]);
    return result.insertId;
};

//Actualizar un producto existente

export const updateProduct = async (productId, productData) => {
    const { name, price, description } = productData;
    await pool.query("UPDATE productos SET name = ?, price = ?, description = ? WHERE Id = ?", [name, price, description, productId]);
};

export const deleteProduct = async (productId) => {
    await pool.query("DELETE FROM productos WHERE id = ?", [productId]);
};

