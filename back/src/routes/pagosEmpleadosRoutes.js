const express = require("express");
const router = express.Router();
const {
  getPagosEmpleados,
  createPagoEmpleado,
  liquidarHectareas,
} = require("../controllers/pagosEmpleadosController");

router.get("/", getPagosEmpleados);
router.post("/", createPagoEmpleado);
router.post("/liquidar", liquidarHectareas);

module.exports = router;
