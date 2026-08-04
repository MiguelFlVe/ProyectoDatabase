import mysql from 'mysql2/promise';
import 'dotenv/config';

// Crea un pool de conexiones reutilizables para hablar con MySQL.
// Esto evita abrir y cerrar una conexión nueva en cada consulta.
export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Prueba la conexión con la base de datos al iniciar este módulo.
const probarConexion = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Conexión exitosa a MySQL (Workbench)');
    connection.release(); // Devuelve la conexión al pool cuando termina.
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error.message);
  }
};

probarConexion();