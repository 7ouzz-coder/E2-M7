const { pool } = require('./db');

const obtenerUsuarios = async () => {
    try {
        const { rows } = await pool.query({
            text:'SELECT * FROM usuarios',
        });
        console.log (rows);
    } catch (error) {
        console.error('Error al obtener usuarios:', error.message);
    } finally {
        console.log('Consulta finalizada');
    }
};

const obtenerUsuarioPorEmail = async (email) => {
    try {
        const { rows } = await pool.query({
            text:'SELECT * FROM usuarios WHERE email = $1',
            values: [email],
        });

        if (rows.length > 0) {
            console.log('\nUsuario encontrado:', email);
            console.log(rows[0]);
        } else {
            console.log('\nUsuario no encontrado:', email);
        }
    } catch (error) {
        console.error('Error al obtener usuario por email:', error.message);
    } finally {
        console.log('Consulta finalizada');
    }
};

const app = async () => {
    // Obtener todos los usuarios
    await obtenerUsuarios();

    // Email que si existe
    await obtenerUsuarioPorEmail("ana.garcia@example.com");

    // Email que no existe
    await obtenerUsuarioPorEmail("noexiste@example.com");

    await pool.end();
};

app();