const db = require("../config/db");

// Obtener todos los trabajos con su último monto pendiente registrado
const getTrabajos = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, 
             (SELECT p.monto_pendiente FROM pagos_clientes p WHERE p.trabajo_id = t.id ORDER BY p.id DESC LIMIT 1) AS monto_pendiente
      FROM trabajos t
      ORDER BY t.fecha DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear un trabajo operativo
const createTrabajo = async (req, res) => {
  try {
    const {
      lote_id,
      maquina_id,
      empleado_id,
      fecha,
      tipo_cultivo,
      tratamiento,
      cantidad_hectareas,
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO trabajos (lote_id, maquina_id, empleado_id, fecha, tipo_cultivo, tratamiento, cantidad_hectareas) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        lote_id,
        maquina_id,
        empleado_id,
        fecha,
        tipo_cultivo,
        tratamiento,
        cantidad_hectareas,
      ],
    );

    res.status(201).json({
      id: result.insertId,
      lote_id,
      maquina_id,
      empleado_id,
      fecha,
      tipo_cultivo,
      tratamiento,
      cantidad_hectareas,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar un trabajo y sus registros asociados en pagos_clientes
const deleteTrabajo = async (req, res) => {
  const { id } = req.params;
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query("DELETE FROM pagos_clientes WHERE trabajo_id = ?", [id]);
    const [result] = await conn.query("DELETE FROM trabajos WHERE id = ?", [
      id,
    ]);
    await conn.commit();

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Trabajo no encontrado." });
    }

    res.json({ message: "Trabajo eliminado correctamente" });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    conn.release();
  }
};

// Obtener trabajos pendientes filtrando por precio_por_hectarea = 0 en pagos_clientes
async function obtenerTrabajosPendientes(req, res) {
  try {
    const query = `
      SELECT t.*, 
             l.numero_lote, 
             f.nombre AS campo_nombre, 
             c.nombre AS cliente_nombre,
             e.nombre AS empleado_nombre,
             m.nombre AS maquina_nombre,
             p.id AS pago_id,
             p.precio_por_hectarea
      FROM pagos_clientes p
      INNER JOIN trabajos t ON p.trabajo_id = t.id
      LEFT JOIN lotes l ON t.lote_id = l.id
      LEFT JOIN campos f ON l.campo_id = f.id
      LEFT JOIN clientes c ON f.cliente_id = c.id
      LEFT JOIN empleados e ON t.empleado_id = e.id
      LEFT JOIN maquinas m ON t.maquina_id = m.id
      WHERE p.precio_por_hectarea = 0 OR p.precio_por_hectarea IS NULL
      ORDER BY t.fecha DESC;
    `;

    const [rows] = await db.query(query);
    return res.json(rows);
  } catch (error) {
    console.error("Error al obtener trabajos pendientes:", error);
    return res
      .status(500)
      .json({ error: "Error al obtener trabajos pendientes" });
  }
}

module.exports = {
  getTrabajos,
  createTrabajo,
  deleteTrabajo,
  obtenerTrabajosPendientes,
};
