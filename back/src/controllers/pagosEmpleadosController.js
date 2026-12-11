const db = require("../config/db");

const getPagosEmpleados = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT pe.*, e.nombre AS empleado_nombre
      FROM pagos_empleados pe
      JOIN empleados e ON pe.empleado_id = e.id
      ORDER BY pe.fecha DESC, pe.id DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createPagoEmpleado = async (req, res) => {
  try {
    const { empleado_id, monto, fecha, concepto } = req.body;
    const fechaFinal = fecha || new Date().toISOString().split("T")[0];
    const conceptoFinal = (concepto || "").trim() || "Adelanto";

    const [result] = await db.query(
      `INSERT INTO pagos_empleados
        (empleado_id, monto, fecha, concepto, tipo, estado, liquidacion_id, hectareas_liquidadas, precio_gasoil)
       VALUES (?, ?, ?, ?, 'adelanto', 'pendiente', NULL, NULL, NULL)`,
      [Number(empleado_id), Number(monto), fechaFinal, conceptoFinal],
    );

    res.status(201).json({
      id: result.insertId,
      message: "Adelanto registrado correctamente",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const liquidarHectareas = async (req, res) => {
  const connection = await db.getConnection();
  try {
    const {
      empleado_id,
      hectareas_liquidadas,
      precio_gasoil,
      fecha,
      concepto,
    } = req.body;

    const empId = Number(empleado_id);
    const haNum = Number(hectareas_liquidadas) || 0;
    const gasoilNum = Number(precio_gasoil) || 0;

    if (!empId || haNum <= 0 || gasoilNum <= 0) {
      connection.release();
      return res.status(400).json({
        error:
          "Empleado, hectáreas a liquidar (> 0) y precio de gasoil (> 0) son obligatorios.",
      });
    }

    const fechaFinal = fecha || new Date().toISOString().split("T")[0];

    await connection.beginTransaction();

    const [adelantosPendientes] = await connection.query(
      `SELECT id, monto FROM pagos_empleados
       WHERE empleado_id = ? AND tipo = 'adelanto' AND estado = 'pendiente'`,
      [empId],
    );

    const totalAdelantos = adelantosPendientes.reduce(
      (acc, item) => acc + (Number(item.monto) || 0),
      0,
    );

    const totalBruto = haNum * gasoilNum;
    const diferencia = totalBruto - totalAdelantos;

    const netoPagado = diferencia > 0 ? diferencia : 0;
    const saldoAFavorPagador = diferencia < 0 ? Math.abs(diferencia) : 0;

    let conceptoFinal =
      (concepto || "").trim() ||
      `Liquidación por hectárea (${haNum} ha x $${gasoilNum})`;

    if (
      totalAdelantos > 0 &&
      !conceptoFinal.toLowerCase().includes("adelanto")
    ) {
      conceptoFinal = `${conceptoFinal} - adelantos`;
    }

    const [resLiq] = await connection.query(
      `INSERT INTO pagos_empleados
        (empleado_id, monto, fecha, concepto, tipo, estado, liquidacion_id, hectareas_liquidadas, precio_gasoil)
       VALUES (?, ?, ?, ?, 'liquidacion', 'saldado', NULL, ?, ?)`,
      [empId, netoPagado, fechaFinal, conceptoFinal, haNum, gasoilNum],
    );

    const liquidacionId = resLiq.insertId;

    if (adelantosPendientes.length > 0) {
      const idsAdelantos = adelantosPendientes.map((a) => a.id);
      await connection.query(
        `UPDATE pagos_empleados
         SET estado = 'saldado', liquidacion_id = ?
         WHERE id IN (?)`,
        [liquidacionId, idsAdelantos],
      );
    }

    if (saldoAFavorPagador > 0) {
      await connection.query(
        `INSERT INTO pagos_empleados
          (empleado_id, monto, fecha, concepto, tipo, estado, liquidacion_id, hectareas_liquidadas, precio_gasoil)
         VALUES (?, ?, ?, ?, 'adelanto', 'pendiente', NULL, NULL, NULL)`,
        [
          empId,
          saldoAFavorPagador,
          fechaFinal,
          `Saldo a favor por excedente de adelantos (Liq. #${liquidacionId})`,
        ],
      );
    }

    await connection.commit();
    connection.release();

    res.status(201).json({
      id: liquidacionId,
      message: "Liquidación registrada correctamente",
      total_bruto: totalBruto,
      adelantos_descontados: totalAdelantos,
      neto_pagado: netoPagado,
      saldo_a_favor_pagador: saldoAFavorPagador,
    });
  } catch (error) {
    await connection.rollback();
    connection.release();
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getPagosEmpleados,
  createPagoEmpleado,
  liquidarHectareas,
};
