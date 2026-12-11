import { useState, useEffect, useCallback, useMemo } from "react";
import api from "../services/api";
import empleadoImg from "../assets/empleado.png";

const styles = {
  container: {
    padding: "24px",
    maxWidth: "1300px",
    margin: "0 auto",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  topBar: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginBottom: "28px",
  },
  btnNuevo: {
    padding: "10px 22px",
    background: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "700",
    letterSpacing: "0.3px",
    boxShadow: "0 4px 15px rgba(16, 185, 129, 0.4)",
    transition: "all 0.25s ease",
  },
  btnDetalle: {
    padding: "10px 18px",
    backgroundColor: "#0284c7",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)",
    transition: "all 0.2s ease",
  },
  btnOjoIcon: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#475569",
    borderRadius: "4px",
    transition: "background-color 0.2s, color 0.2s",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "24px",
  },
  card: (colorBorde) => ({
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    border: `3.5px solid ${colorBorde}`,
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  }),
  cardHeader: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },
  cardNombre: {
    fontSize: "1.1rem",
    fontWeight: "700",
    color: "#1e293b",
  },
  btnEditarLapiz: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#64748b",
    padding: "4px",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  imagenContenedor: {
    width: "100%",
    height: "130px",
    backgroundColor: "#f1f5f9",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "14px",
    overflow: "hidden",
    border: "1px solid #e2e8f0",
  },
  imagenEstilizada: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  infoSeccion: {
    width: "100%",
    fontSize: "0.85rem",
    color: "#475569",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    backgroundColor: "#f8fafc",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    marginBottom: "14px",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
  },
  btnPagarCard: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#e2e8f0",
    color: "#1e293b",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: "700",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    transition: "all 0.2s ease",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalCard: {
    backgroundColor: "#ffffff",
    padding: "28px",
    borderRadius: "12px",
    maxWidth: "1250px",
    width: "95%",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
    maxHeight: "90vh",
    overflowY: "auto",
    position: "relative",
  },
  modalConfirmCard: {
    backgroundColor: "#ffffff",
    padding: "28px",
    borderRadius: "12px",
    maxWidth: "450px",
    width: "90%",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    position: "relative",
  },
  btnCloseX: {
    position: "absolute",
    top: "20px",
    right: "20px",
    background: "transparent",
    border: "none",
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "#64748b",
    cursor: "pointer",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "14px",
  },
  label: {
    fontSize: "0.78rem",
    fontWeight: "600",
    color: "#475569",
    whiteSpace: "nowrap",
  },
  labelDestacado: {
    fontSize: "0.75rem",
    fontWeight: "700",
    color: "#1d4ed8",
    whiteSpace: "nowrap",
  },
  input: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "0.88rem",
    backgroundColor: "#fff",
    boxSizing: "border-box",
    width: "100%",
  },
  select: {
    padding: "6px 8px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "0.85rem",
    backgroundColor: "#fff",
    boxSizing: "border-box",
    width: "100%",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: "130px",
    flex: "1",
  },
  inputGroupDestacado: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: "160px",
    flex: "1.2",
    backgroundColor: "#eff6ff",
    padding: "4px 8px",
    borderRadius: "6px",
    border: "1px dashed #3b82f6",
  },
  btnModalSubmit: {
    padding: "10px 18px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },
  btnModalCancel: {
    padding: "10px 16px",
    backgroundColor: "#64748b",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  btnAlertaConfirmar: {
    padding: "10px 18px",
    backgroundColor: "#d97706",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },
  modoPagoSwitch: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
    backgroundColor: "#f1f5f9",
    padding: "6px",
    borderRadius: "10px",
    marginBottom: "18px",
  },
  modoPagoBtn: (activo, colorActivo) => ({
    padding: "10px 12px",
    borderRadius: "8px",
    border: activo ? `1.5px solid ${colorActivo}` : "1.5px solid transparent",
    backgroundColor: activo ? "#ffffff" : "transparent",
    color: activo ? colorActivo : "#475569",
    fontWeight: "700",
    fontSize: "0.85rem",
    cursor: "pointer",
    boxShadow: activo ? "0 2px 6px rgba(0,0,0,0.08)" : "none",
    transition: "all 0.2s",
  }),
  tabsContainer: {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
    borderBottom: "2px solid #e2e8f0",
    paddingBottom: "8px",
    marginBottom: "12px",
  },
  tabBtn: (isActive) => ({
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    fontSize: "0.8rem",
    fontWeight: "600",
    cursor: "pointer",
    backgroundColor: isActive ? "#0284c7" : "#f1f5f9",
    color: isActive ? "#ffffff" : "#475569",
    transition: "all 0.2s",
  }),
  filtrosContainer: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "12px",
    marginBottom: "16px",
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    alignItems: "flex-end",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  sectionSubTitle: (colorTema) => ({
    fontSize: "1rem",
    fontWeight: "700",
    color: colorTema,
    marginTop: "20px",
    marginBottom: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    userSelect: "none",
  }),
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "0.85rem",
    marginBottom: "16px",
    tableLayout: "fixed",
  },
  thStatic: (bgColor, borderColor) => ({
    backgroundColor: bgColor,
    padding: "10px 12px",
    textAlign: "left",
    verticalAlign: "middle",
    borderBottom: `2px solid ${borderColor}`,
    color: "#1e293b",
    fontWeight: "700",
  }),
  td: {
    padding: "10px 12px",
    textAlign: "left",
    verticalAlign: "middle",
    borderBottom: "1px solid #f1f5f9",
    color: "#1e293b",
    wordBreak: "break-word",
  },
  tfoot: {
    backgroundColor: "#f8fafc",
    fontWeight: "700",
  },
  resumenTotalesBox: {
    backgroundColor: "#eff6ff",
    padding: "10px 12px",
    borderRadius: "6px",
    fontSize: "0.85rem",
    color: "#1e40af",
    marginTop: "-8px",
    marginBottom: "16px",
    border: "1px solid #bfdbfe",
  },
  liquidacionBox: {
    backgroundColor: "#f8fafc",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    padding: "14px",
    marginBottom: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  liquidacionRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "0.88rem",
    color: "#334155",
  },
  adelantosListaBox: {
    backgroundColor: "#fffbeb",
    border: "1px solid #fde68a",
    borderRadius: "8px",
    padding: "10px 12px",
    marginBottom: "14px",
    fontSize: "0.82rem",
  },
  badgeEstado: (tipo) => {
    if (tipo === "liquidacion") {
      return {
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: "999px",
        fontSize: "0.75rem",
        fontWeight: "700",
        backgroundColor: "#dcfce7",
        color: "#166534",
      };
    }
    return {
      display: "inline-block",
      padding: "2px 8px",
      borderRadius: "999px",
      fontSize: "0.75rem",
      fontWeight: "700",
      backgroundColor: "#fef3c7",
      color: "#b45309",
    };
  },
  gridParalelo: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    alignItems: "start",
  },
  toastContainer: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    zIndex: 9999,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  toast: (tipo) => ({
    padding: "12px 18px",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "0.9rem",
    fontWeight: "600",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.2)",
    backgroundColor: tipo === "error" ? "#dc2626" : "#10b981",
  }),
};

const paletaBordesCards = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
];

const generarConceptoLiquidacion = (ha, precio, tieneAdelantos = false) => {
  const haNum = Number(ha) || 0;
  const precioNum = Number(precio) || 0;
  const base =
    haNum > 0 && precioNum > 0
      ? `Liquidación por hectárea (${haNum} ha x $${precioNum})`
      : "Liquidación por hectárea";
  return tieneAdelantos ? `${base} - adelantos` : base;
};

export default function Empleados() {
  const [empleados, setEmpleados] = useState([]);
  const [maquinas, setMaquinas] = useState([]);
  const [asignaciones, setAsignaciones] = useState([]);
  const [trabajos, setTrabajos] = useState([]);
  const [pagosEmpleados, setPagosEmpleados] = useState([]);
  const [retirosInsumos, setRetirosInsumos] = useState([]);
  const [ingresosInsumos, setIngresosInsumos] = useState([]);
  const [insumos, setInsumos] = useState([]);
  const [lotes, setLotes] = useState([]);
  const [campos, setCampos] = useState([]);
  const [clientes, setClientes] = useState([]);

  const [toasts, setToasts] = useState([]);

  const mostrarToast = (mensaje, tipo = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, mensaje, tipo }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const [modalNuevoAbierto, setModalNuevoAbierto] = useState(false);
  const [modalPagoAbierto, setModalPagoAbierto] = useState(false);
  const [modalEditarAbierto, setModalEditarAbierto] = useState(false);
  const [modalDetalleAbierto, setModalDetalleAbierto] = useState(false);

  const [modalSubDetalleGrupo, setModalSubDetalleGrupo] = useState(null);

  const [pagosPlegados, setPagosPlegados] = useState(true);
  const [trabajosPlegados, setTrabajosPlegados] = useState(true);
  const [insumosPlegados, setInsumosPlegados] = useState(true);

  const [modalAlertaAbierto, setModalAlertaAbierto] = useState(false);
  const [datosReasignacionPendiente, setDatosReasignacionPendiente] =
    useState(null);

  const [nombreCompletoInput, setNombreCompletoInput] = useState("");
  const [telefonoEmpleado, setTelefonoEmpleado] = useState("");
  const [claveEmpleado, setClaveEmpleado] = useState("");
  const [maquinaIdAsignar, setMaquinaIdAsignar] = useState("");

  // Estados del modal de registro de pago (Adelanto vs Liquidación por Hectáreas)
  const [empleadoSeleccionadoId, setEmpleadoSeleccionadoId] = useState("");
  const [modoPago, setModoPago] = useState("adelanto"); // "adelanto" | "liquidacion"
  const [montoAdelanto, setMontoAdelanto] = useState("");
  const [hectareasALiquidar, setHectareasALiquidar] = useState("");
  const [precioGasoil, setPrecioGasoil] = useState("");
  const [fechaPago, setFechaPago] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [conceptoPago, setConceptoPago] = useState("");
  const [conceptoEditadoManualmente, setConceptoEditadoManualmente] =
    useState(false);
  const [guardandoPago, setGuardandoPago] = useState(false);

  const [empleadoAEditar, setEmpleadoAEditar] = useState(null);

  const [solapaActiva, setSolapaActiva] = useState("");
  const [tipoFiltro, setTipoFiltro] = useState("todo");
  const [valorFecha, setValorFecha] = useState("");
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const [
        resEmp,
        resMaq,
        resAsig,
        resTrab,
        resPagos,
        resRet,
        resIng,
        resIns,
        resLot,
        resCamp,
        resCli,
      ] = await Promise.all([
        api.get("/empleados").catch(() => ({ data: [] })),
        api.get("/maquinas").catch(() => ({ data: [] })),
        api.get("/empleados-maquinas").catch(() => ({ data: [] })),
        api.get("/trabajos").catch(() => ({ data: [] })),
        api.get("/pagos-empleados").catch(() => ({ data: [] })),
        api.get("/insumos/retiros").catch(() => ({ data: [] })),
        api.get("/insumos/ingresos").catch(() => ({ data: [] })),
        api.get("/insumos").catch(() => ({ data: [] })),
        api.get("/lotes").catch(() => ({ data: [] })),
        api.get("/campos").catch(() => ({ data: [] })),
        api.get("/clientes").catch(() => ({ data: [] })),
      ]);
      return {
        empleados: resEmp.data,
        maquinas: resMaq.data,
        asignaciones: resAsig.data,
        trabajos: resTrab.data,
        pagosEmpleados: resPagos.data,
        retirosInsumos: resRet.data,
        ingresosInsumos: resIng.data,
        insumos: resIns.data,
        lotes: resLot.data,
        campos: resCamp.data,
        clientes: resCli.data,
      };
    } catch (error) {
      console.error("Error al cargar datos de empleados:", error);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchData().then((data) => {
      if (active && data) {
        setEmpleados(data.empleados);
        setMaquinas(data.maquinas);
        setAsignaciones(data.asignaciones);
        setTrabajos(data.trabajos);
        setPagosEmpleados(data.pagosEmpleados);
        setRetirosInsumos(data.retirosInsumos);
        setIngresosInsumos(data.ingresosInsumos);
        setInsumos(data.insumos);
        setLotes(data.lotes);
        setCampos(data.campos);
        setClientes(data.clientes);
        if (data.empleados.length > 0) {
          setSolapaActiva((prev) => prev || data.empleados[0].id);
        }
      }
    });

    return () => {
      active = false;
    };
  }, [fetchData]);

  const recargarDatos = async () => {
    const data = await fetchData();
    if (data) {
      setEmpleados(data.empleados);
      setMaquinas(data.maquinas);
      setAsignaciones(data.asignaciones);
      setTrabajos(data.trabajos);
      setPagosEmpleados(data.pagosEmpleados);
      setRetirosInsumos(data.retirosInsumos);
      setIngresosInsumos(data.ingresosInsumos);
      setInsumos(data.insumos);
      setLotes(data.lotes);
      setCampos(data.campos);
      setClientes(data.clientes);
    }
  };

  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return "-";
    const parteFecha = fechaStr.split("T")[0];
    const [anio, mes, dia] = parteFecha.split("-");
    if (anio && mes && dia) {
      return `${dia}/${mes}/${anio}`;
    }
    return fechaStr;
  };

  const ejecutarVinculacionReal = async (
    empleadoId,
    maquinaId,
    idChoferActual,
  ) => {
    if (idChoferActual) {
      await api
        .post("/empleados/desvincular", {
          empleado_id: Number(idChoferActual),
          maquina_id: Number(maquinaId),
        })
        .catch(() => {});
    }
    await api.post("/empleados/vincular", {
      empleado_id: Number(empleadoId),
      maquina_id: Number(maquinaId),
    });
  };

  const gestionarAsignacionMaquina = async (
    empleadoId,
    maquinaId,
    nombreEmpleadoNuevo,
  ) => {
    if (!maquinaId) return true;

    const asignacionExistente = asignaciones.find(
      (a) => Number(a.maquina_id || a.maquinaId) === Number(maquinaId),
    );

    if (asignacionExistente) {
      const idChoferActual =
        asignacionExistente.empleado_id || asignacionExistente.empleadoId;
      const choferActualObj = empleados.find(
        (e) => Number(e.id) === Number(idChoferActual),
      );
      const nombreChoferActual = choferActualObj
        ? choferActualObj.nombre || choferActualObj.username
        : "otro empleado";
      const maquinaObj = maquinas.find(
        (m) => Number(m.id) === Number(maquinaId),
      );
      const nombreMaquina = maquinaObj
        ? maquinaObj.nombre || maquinaObj.patente
        : "esta máquina";

      return new Promise((resolve) => {
        setDatosReasignacionPendiente({
          empleadoId,
          maquinaId,
          idChoferActual,
          mensajeTexto: `Atención: ${nombreChoferActual} ya es el chofer asignado a ${nombreMaquina}. ¿Desea reasignarla a ${nombreEmpleadoNuevo}? El chofer anterior quedará sin máquina.`,
          onConfirmar: async () => {
            await ejecutarVinculacionReal(
              empleadoId,
              maquinaId,
              idChoferActual,
            );
            setModalAlertaAbierto(false);
            resolve(true);
          },
          onCancelar: () => {
            setModalAlertaAbierto(false);
            resolve(false);
          },
        });
        setModalAlertaAbierto(true);
      });
    }

    await api.post("/empleados/vincular", {
      empleado_id: Number(empleadoId),
      maquina_id: Number(maquinaId),
    });
    return true;
  };

  const handleCrearEmpleado = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/empleados", {
        nombre: nombreCompletoInput.trim(),
        telefono: telefonoEmpleado.trim(),
        clave: claveEmpleado.trim(),
      });
      const nuevoEmpId = res.data.id || res.data.insertId;

      if (maquinaIdAsignar && nuevoEmpId) {
        await gestionarAsignacionMaquina(
          nuevoEmpId,
          maquinaIdAsignar,
          nombreCompletoInput.trim(),
        );
      }

      setModalNuevoAbierto(false);
      setNombreCompletoInput("");
      setTelefonoEmpleado("");
      setClaveEmpleado("");
      setMaquinaIdAsignar("");
      mostrarToast("Empleado registrado correctamente");
      recargarDatos();
    } catch (error) {
      console.error("Error al registrar empleado:", error);
      mostrarToast("Error al registrar el empleado", "error");
    }
  };

  const handleEditarEmpleado = async (e) => {
    e.preventDefault();
    if (!empleadoAEditar) return;
    try {
      await api.put(`/empleados/${empleadoAEditar.id}`, {
        nombre: nombreCompletoInput.trim(),
        telefono: telefonoEmpleado.trim(),
        clave: claveEmpleado.trim(),
      });

      if (maquinaIdAsignar) {
        await gestionarAsignacionMaquina(
          empleadoAEditar.id,
          maquinaIdAsignar,
          nombreCompletoInput.trim(),
        );
      }

      setModalEditarAbierto(false);
      setEmpleadoAEditar(null);
      setClaveEmpleado("");
      mostrarToast("Empleado actualizado correctamente");
      recargarDatos();
    } catch (error) {
      console.error("Error al actualizar empleado:", error);
      mostrarToast("Error al actualizar el empleado", "error");
    }
  };

  // Cálculo acumulado histórico (sin filtro YYYY-MM) de hectáreas y adelantos pendientes
  const estadoCuentaEmpleado = useMemo(() => {
    if (!empleadoSeleccionadoId) {
      return {
        hectareasTrabajadasTotal: 0,
        hectareasYaPagadas: 0,
        hectareasPendientes: 0,
        adelantosPendientesLista: [],
        totalAdelantosPendientes: 0,
        totalBrutoLiquidar: 0,
        diferenciaNeta: 0,
      };
    }

    const empId = Number(empleadoSeleccionadoId);

    const hectareasTrabajadasTotal = trabajos
      .filter((t) => Number(t.empleado_id || t.empleadoId) === empId)
      .reduce(
        (acc, t) =>
          acc + (Number(t.cantidad_hectareas || t.cantidadHectareas) || 0),
        0,
      );

    const movimientosEmpleado = pagosEmpleados.filter(
      (p) => Number(p.empleado_id || p.empleadoId) === empId,
    );

    const hectareasYaPagadas = movimientosEmpleado
      .filter((p) => p.tipo === "liquidacion")
      .reduce((acc, p) => acc + (Number(p.hectareas_liquidadas) || 0), 0);

    const hectareasPendientes = Math.max(
      0,
      Number((hectareasTrabajadasTotal - hectareasYaPagadas).toFixed(2)),
    );

    const adelantosPendientesLista = movimientosEmpleado
      .filter(
        (p) =>
          (p.tipo || "adelanto") === "adelanto" &&
          (p.estado || "pendiente") === "pendiente",
      )
      .sort((a, b) => (a.fecha > b.fecha ? 1 : -1));

    const totalAdelantosPendientes = adelantosPendientesLista.reduce(
      (acc, p) => acc + (Number(p.monto) || 0),
      0,
    );

    const haNum = Number(hectareasALiquidar) || 0;
    const gasoilNum = Number(precioGasoil) || 0;
    const totalBrutoLiquidar = haNum * gasoilNum;
    const diferenciaNeta = totalBrutoLiquidar - totalAdelantosPendientes;

    return {
      hectareasTrabajadasTotal,
      hectareasYaPagadas,
      hectareasPendientes,
      adelantosPendientesLista,
      totalAdelantosPendientes,
      totalBrutoLiquidar,
      diferenciaNeta,
    };
  }, [
    trabajos,
    pagosEmpleados,
    empleadoSeleccionadoId,
    hectareasALiquidar,
    precioGasoil,
  ]);

  const haNumActual = Number(hectareasALiquidar) || 0;
  const gasoilNumActual = Number(precioGasoil) || 0;
  const camposLiquidacionCompletos = haNumActual > 0 && gasoilNumActual > 0;
  const tieneAdelantosPendientes =
    estadoCuentaEmpleado.totalAdelantosPendientes > 0;

  const handleHectareasChange = (valor) => {
    setHectareasALiquidar(valor);
    if (!conceptoEditadoManualmente) {
      setConceptoPago(
        generarConceptoLiquidacion(
          valor,
          precioGasoil,
          tieneAdelantosPendientes,
        ),
      );
    }
  };

  const handlePrecioGasoilChange = (valor) => {
    setPrecioGasoil(valor);
    if (!conceptoEditadoManualmente) {
      setConceptoPago(
        generarConceptoLiquidacion(
          hectareasALiquidar,
          valor,
          tieneAdelantosPendientes,
        ),
      );
    }
  };

  const cambiarModoPago = (nuevoModo) => {
    setModoPago(nuevoModo);
    if (nuevoModo === "liquidacion") {
      if (!conceptoEditadoManualmente) {
        setConceptoPago(
          generarConceptoLiquidacion(
            hectareasALiquidar,
            precioGasoil,
            tieneAdelantosPendientes,
          ),
        );
      }
    } else if (!conceptoEditadoManualmente) {
      setConceptoPago("");
    }
  };

  const abrirModalPagoEmpleado = (emp) => {
    const fechaHoy = new Date().toISOString().split("T")[0];

    setEmpleadoSeleccionadoId(String(emp.id));
    setModoPago("adelanto");
    setFechaPago(fechaHoy);
    setMontoAdelanto("");
    setHectareasALiquidar("");
    setPrecioGasoil("");
    setConceptoPago("");
    setConceptoEditadoManualmente(false);
    setModalPagoAbierto(true);
  };

  const handleGuardarPago = async (e) => {
    e.preventDefault();
    if (!empleadoSeleccionadoId || guardandoPago) return;

    try {
      setGuardandoPago(true);

      if (modoPago === "adelanto") {
        if (!montoAdelanto || Number(montoAdelanto) <= 0) {
          mostrarToast("Ingresá un monto válido para el adelanto", "error");
          return;
        }

        await api.post("/pagos-empleados", {
          empleado_id: Number(empleadoSeleccionadoId),
          monto: Number(montoAdelanto),
          fecha: fechaPago || new Date().toISOString().split("T")[0],
          concepto: conceptoPago.trim() || "Adelanto",
        });

        mostrarToast("Adelanto registrado correctamente");
      } else {
        if (!camposLiquidacionCompletos) {
          mostrarToast(
            "Completá hectáreas a liquidar y precio del gasoil mayores a 0",
            "error",
          );
          return;
        }

        let conceptoFinal =
          conceptoPago.trim() ||
          generarConceptoLiquidacion(
            haNumActual,
            gasoilNumActual,
            tieneAdelantosPendientes,
          );
        if (
          tieneAdelantosPendientes &&
          !conceptoFinal.toLowerCase().includes("adelanto")
        ) {
          conceptoFinal = `${conceptoFinal} - adelantos`;
        }

        await api.post("/pagos-empleados/liquidar", {
          empleado_id: Number(empleadoSeleccionadoId),
          hectareas_liquidadas: haNumActual,
          precio_gasoil: gasoilNumActual,
          fecha: fechaPago || new Date().toISOString().split("T")[0],
          concepto: conceptoFinal,
        });

        mostrarToast(
          "Liquidación de hectáreas registrada y adelantos saldados",
        );
      }

      setModalPagoAbierto(false);
      setMontoAdelanto("");
      setHectareasALiquidar("");
      setPrecioGasoil("");
      setConceptoPago("");
      setConceptoEditadoManualmente(false);
      await recargarDatos();
    } catch (error) {
      console.error("Error al registrar movimiento de pago:", error);
      mostrarToast("Error al guardar el registro", "error");
    } finally {
      setGuardandoPago(false);
    }
  };

  const cumpleFiltroFecha = useCallback(
    (fechaStr) => {
      if (!fechaStr) return false;
      const fechaSolo = fechaStr.split("T")[0];

      if (tipoFiltro === "dia" && valorFecha) {
        return fechaSolo === valorFecha;
      }
      if (tipoFiltro === "rango") {
        if (fechaDesde && fechaSolo < fechaDesde) return false;
        if (fechaHasta && fechaSolo > fechaHasta) return false;
        return true;
      }
      if (tipoFiltro === "mes" && valorFecha) {
        return fechaSolo.startsWith(valorFecha);
      }
      if (tipoFiltro === "anio" && valorFecha) {
        return fechaSolo.startsWith(valorFecha);
      }
      return true;
    },
    [tipoFiltro, valorFecha, fechaDesde, fechaHasta],
  );

  // Hectáreas pagadas y totales para el encabezado de Pagos y Adelantos en Ver Detalles
  const resumenHectareasDetalle = useMemo(() => {
    const totalHectareas = trabajos
      .filter((t) => {
        const empId = t.empleado_id || t.empleadoId;
        if (Number(empId) !== Number(solapaActiva)) return false;
        return cumpleFiltroFecha(t.fecha);
      })
      .reduce(
        (acc, t) =>
          acc + (Number(t.cantidad_hectareas || t.cantidadHectareas) || 0),
        0,
      );

    const hectareasPagadas = pagosEmpleados
      .filter((p) => {
        const empId = p.empleado_id || p.empleadoId;
        if (Number(empId) !== Number(solapaActiva)) return false;
        return p.tipo === "liquidacion" && cumpleFiltroFecha(p.fecha);
      })
      .reduce((acc, p) => acc + (Number(p.hectareas_liquidadas) || 0), 0);

    return {
      hectareasPagadas: Number(hectareasPagadas.toFixed(2)),
      totalHectareas: Number(totalHectareas.toFixed(2)),
    };
  }, [trabajos, pagosEmpleados, solapaActiva, cumpleFiltroFecha]);

  // Pagos filtrados visibles (excluye Adelanto Saldado) y sus dos totales separados
  const pagosDetalleFiltrados = useMemo(() => {
    const lista = pagosEmpleados.filter((p) => {
      const empId = p.empleado_id || p.empleadoId;
      if (Number(empId) !== Number(solapaActiva)) return false;
      const tipoMov = p.tipo || "adelanto";
      const estadoMov = p.estado || "pendiente";
      if (tipoMov === "adelanto" && estadoMov === "saldado") {
        return false;
      }
      return cumpleFiltroFecha(p.fecha);
    });

    const ordenados = [...lista].sort((a, b) =>
      a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0,
    );

    const totalLiquidaciones = ordenados
      .filter((p) => (p.tipo || "adelanto") === "liquidacion")
      .reduce((sum, p) => sum + (Number(p.monto) || 0), 0);

    const totalAdelantosPendientes = ordenados
      .filter(
        (p) =>
          (p.tipo || "adelanto") === "adelanto" &&
          (p.estado || "pendiente") === "pendiente",
      )
      .reduce((sum, p) => sum + (Number(p.monto) || 0), 0);

    return {
      items: ordenados,
      totalLiquidaciones,
      totalAdelantosPendientes,
    };
  }, [pagosEmpleados, solapaActiva, cumpleFiltroFecha]);

  const trabajosAgrupadosPorFechaYCampo = useMemo(() => {
    const filtrados = trabajos.filter((t) => {
      const empId = t.empleado_id || t.empleadoId;
      if (Number(empId) !== Number(solapaActiva)) return false;
      return cumpleFiltroFecha(t.fecha);
    });

    const mapa = {};
    filtrados.forEach((t) => {
      const fechaKey = t.fecha ? t.fecha.split("T")[0] : "sin-fecha";

      const loteObj = lotes.find(
        (l) => Number(l.id) === Number(t.lote_id || t.loteId),
      );
      const campoObj = campos.find(
        (c) => Number(c.id) === Number(loteObj?.campo_id || loteObj?.campoId),
      );
      const clienteObj = clientes.find(
        (cli) =>
          Number(cli.id) ===
          Number(campoObj?.cliente_id || campoObj?.clienteId),
      );

      const campoIdKey = campoObj ? campoObj.id : "sin-campo";
      const grupoKey = `${fechaKey}_${campoIdKey}`;

      if (!mapa[grupoKey]) {
        mapa[grupoKey] = {
          fecha: fechaKey,
          campoNombre: campoObj ? campoObj.nombre : "Campo N/A",
          clienteNombre: clienteObj ? clienteObj.nombre : "Cliente N/A",
          trabajos: [],
          totalHectareas: 0,
        };
      }
      mapa[grupoKey].trabajos.push(t);
      mapa[grupoKey].totalHectareas += Math.round(
        Number(t.cantidad_hectareas || t.cantidadHectareas) || 0,
      );
    });

    const lista = Object.values(mapa);
    lista.sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0));
    return lista;
  }, [trabajos, solapaActiva, cumpleFiltroFecha, lotes, campos, clientes]);

  const empleadoActivoObj = empleados.find(
    (e) => Number(e.id) === Number(empleadoSeleccionadoId),
  );

  return (
    <div style={styles.container}>
      <div style={styles.toastContainer}>
        {toasts.map((t) => (
          <div key={t.id} style={styles.toast(t.tipo)}>
            {t.mensaje}
          </div>
        ))}
      </div>

      <div style={styles.topBar}>
        <button
          onClick={() => {
            if (empleados.length > 0) {
              setSolapaActiva(empleados[0].id);
            }
            setTipoFiltro("todo");
            setModalDetalleAbierto(true);
          }}
          style={styles.btnDetalle}
        >
          📄 Ver Detalle
        </button>
        <button
          onClick={() => {
            setNombreCompletoInput("");
            setTelefonoEmpleado("");
            setClaveEmpleado("");
            setMaquinaIdAsignar("");
            setModalNuevoAbierto(true);
          }}
          style={styles.btnNuevo}
        >
          + Agregar Nuevo Empleado
        </button>
      </div>

      <div style={styles.grid}>
        {empleados.map((emp, index) => {
          const colorBordeCard =
            paletaBordesCards[index % paletaBordesCards.length];
          const nombreCompleto = emp.nombre || emp.username || "Sin nombre";

          const relMaq = asignaciones.find(
            (a) => Number(a.empleado_id || a.empleadoId) === Number(emp.id),
          );
          const maqObj = maquinas.find(
            (m) =>
              Number(m.id) === Number(relMaq?.maquina_id || relMaq?.maquinaId),
          );
          const nombreMaquina = maqObj
            ? maqObj.nombre || maqObj.patente
            : "Sin máquina asignada";

          return (
            <div key={emp.id} style={styles.card(colorBordeCard)}>
              <div>
                <div style={styles.cardHeader}>
                  <div style={styles.cardNombre}>{nombreCompleto}</div>
                  <button
                    title="Editar datos"
                    onClick={() => {
                      setEmpleadoAEditar(emp);
                      setNombreCompletoInput(emp.nombre || "");
                      setTelefonoEmpleado(emp.telefono || "");
                      setClaveEmpleado(emp.clave || "");
                      setMaquinaIdAsignar("");
                      setModalEditarAbierto(true);
                    }}
                    style={styles.btnEditarLapiz}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                    </svg>
                  </button>
                </div>

                <div style={styles.imagenContenedor}>
                  <img
                    src={empleadoImg}
                    alt={nombreCompleto}
                    style={styles.imagenEstilizada}
                  />
                </div>

                <div style={styles.infoSeccion}>
                  <div style={styles.infoRow}>
                    <span>
                      <b>Teléfono:</b>
                    </span>
                    <span>{emp.telefono || "Sin teléfono"}</span>
                  </div>
                  <div
                    style={{ borderTop: "1px solid #cbd5e1", margin: "4px 0" }}
                  ></div>
                  <div style={styles.infoRow}>
                    <span>
                      <b>Máquina:</b>
                    </span>
                    <span>{nombreMaquina}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => abrirModalPagoEmpleado(emp)}
                style={styles.btnPagarCard}
              >
                + Registrar Pago
              </button>
            </div>
          );
        })}
      </div>

      {modalNuevoAbierto && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <button
              onClick={() => setModalNuevoAbierto(false)}
              style={styles.btnCloseX}
            >
              ✕
            </button>
            <h3 style={{ marginBottom: "16px", color: "#0f172a" }}>
              Nuevo Empleado
            </h3>
            <form onSubmit={handleCrearEmpleado}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nombre y Apellido</label>
                <input
                  type="text"
                  placeholder="Ej: Juan Pérez"
                  required
                  value={nombreCompletoInput}
                  onChange={(e) => setNombreCompletoInput(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Teléfono</label>
                <input
                  type="text"
                  placeholder="Ej: 2245412345"
                  value={telefonoEmpleado}
                  onChange={(e) => setTelefonoEmpleado(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Clave / Contraseña *</label>
                <input
                  type="text"
                  placeholder="Ingrese clave de acceso..."
                  required
                  value={claveEmpleado}
                  onChange={(e) => setClaveEmpleado(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Máquina a Utilizar (Opcional)
                </label>
                <select
                  value={maquinaIdAsignar}
                  onChange={(e) => setMaquinaIdAsignar(e.target.value)}
                  style={styles.select}
                >
                  <option value="">Sin máquina asignada por ahora...</option>
                  {maquinas.map((m) => {
                    const rel = asignaciones.find(
                      (a) =>
                        Number(a.maquina_id || a.maquinaId) === Number(m.id),
                    );
                    const empAsignado = empleados.find(
                      (emp) =>
                        Number(emp.id) ===
                        Number(rel?.empleado_id || rel?.empleadoId),
                    );
                    const labelChofer = empAsignado
                      ? ` (Chofer actual: ${empAsignado.nombre})`
                      : " (Libre)";
                    return (
                      <option key={m.id} value={m.id}>
                        {m.nombre || m.patente} {labelChofer}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "20px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setModalNuevoAbierto(false)}
                  style={styles.btnModalCancel}
                >
                  Cancelar
                </button>
                <button type="submit" style={styles.btnModalSubmit}>
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalEditarAbierto && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <button
              onClick={() => setModalEditarAbierto(false)}
              style={styles.btnCloseX}
            >
              ✕
            </button>
            <h3 style={{ marginBottom: "16px", color: "#0f172a" }}>
              Editar Datos de Empleado
            </h3>
            <form onSubmit={handleEditarEmpleado}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nombre y Apellido</label>
                <input
                  type="text"
                  required
                  value={nombreCompletoInput}
                  onChange={(e) => setNombreCompletoInput(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Teléfono</label>
                <input
                  type="text"
                  value={telefonoEmpleado}
                  onChange={(e) => setTelefonoEmpleado(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Clave / Contraseña *</label>
                <input
                  type="text"
                  placeholder="Ingrese nueva clave o mantenga la actual..."
                  required
                  value={claveEmpleado}
                  onChange={(e) => setClaveEmpleado(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Asignar o Cambiar Máquina</label>
                <select
                  value={maquinaIdAsignar}
                  onChange={(e) => setMaquinaIdAsignar(e.target.value)}
                  style={styles.select}
                >
                  <option value="">Mantener / No modificar máquina...</option>
                  {maquinas.map((m) => {
                    const rel = asignaciones.find(
                      (a) =>
                        Number(a.maquina_id || a.maquinaId) === Number(m.id),
                    );
                    const empAsignado = empleados.find(
                      (emp) =>
                        Number(emp.id) ===
                        Number(rel?.empleado_id || rel?.empleadoId),
                    );
                    const labelChofer = empAsignado
                      ? ` (Chofer actual: ${empAsignado.nombre})`
                      : " (Libre)";
                    return (
                      <option key={m.id} value={m.id}>
                        {m.nombre || m.patente} {labelChofer}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "20px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setModalEditarAbierto(false)}
                  style={styles.btnModalCancel}
                >
                  Cancelar
                </button>
                <button type="submit" style={styles.btnModalSubmit}>
                  Actualizar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalAlertaAbierto && datosReasignacionPendiente && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalConfirmCard}>
            <div style={{ fontSize: "2.5rem", marginBottom: "10px" }}>⚠️</div>
            <h3
              style={{
                marginBottom: "12px",
                color: "#1e293b",
                fontSize: "1.1rem",
              }}
            >
              Reasignación de Máquina
            </h3>
            <p
              style={{
                color: "#475569",
                fontSize: "0.9rem",
                lineHeight: "1.5",
                marginBottom: "24px",
              }}
            >
              {datosReasignacionPendiente.mensajeTexto}
            </p>
            <div
              style={{ display: "flex", justifyContent: "center", gap: "12px" }}
            >
              <button
                onClick={datosReasignacionPendiente.onCancelar}
                style={styles.btnModalCancel}
              >
                Cancelar
              </button>
              <button
                onClick={datosReasignacionPendiente.onConfirmar}
                style={styles.btnAlertaConfirmar}
              >
                Sí, Reasignar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Registro de Pago: Modo Adelanto vs Modo Liquidación por Hectáreas */}
      {modalPagoAbierto && (
        <div style={styles.modalOverlay}>
          <div style={{ ...styles.modalCard, maxWidth: "600px" }}>
            <button
              onClick={() => setModalPagoAbierto(false)}
              style={styles.btnCloseX}
            >
              ✕
            </button>
            <h3 style={{ marginBottom: "14px", color: "#0f172a" }}>
              Registrar Movimiento:{" "}
              <span style={{ color: "#0284c7" }}>
                {empleadoActivoObj ? empleadoActivoObj.nombre : ""}
              </span>
            </h3>

            {/* Selector claro entre Adelanto y Liquidación de Hectáreas */}
            <div style={styles.modoPagoSwitch}>
              <button
                type="button"
                onClick={() => cambiarModoPago("adelanto")}
                style={styles.modoPagoBtn(modoPago === "adelanto", "#b45309")}
              >
                💵 Adelanto / Entrega
              </button>
              <button
                type="button"
                onClick={() => cambiarModoPago("liquidacion")}
                style={styles.modoPagoBtn(
                  modoPago === "liquidacion",
                  "#15803d",
                )}
              >
                🚜 Liquidar Hectáreas
              </button>
            </div>

            <form onSubmit={handleGuardarPago}>
              {modoPago === "adelanto" ? (
                <>
                  <div
                    style={{
                      backgroundColor: "#fffbeb",
                      border: "1px solid #fde68a",
                      borderRadius: "8px",
                      padding: "10px 12px",
                      fontSize: "0.82rem",
                      color: "#92400e",
                      marginBottom: "14px",
                    }}
                  >
                    Este monto quedará registrado como <b>adelanto pendiente</b>{" "}
                    y se descontará automáticamente en la próxima liquidación de
                    hectáreas.
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Monto entregado ($)</label>
                    <input
                      type="number"
                      step="any"
                      placeholder="Ej: 150000"
                      required
                      value={montoAdelanto}
                      onChange={(e) => setMontoAdelanto(e.target.value)}
                      style={styles.input}
                      autoFocus
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Fecha</label>
                    <input
                      type="date"
                      required
                      value={fechaPago}
                      onChange={(e) => setFechaPago(e.target.value)}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Concepto / Detalle</label>
                    <input
                      type="text"
                      placeholder="Ej: Adelanto / Transferencia / Vale..."
                      value={conceptoPago}
                      onChange={(e) => {
                        setConceptoEditadoManualmente(true);
                        setConceptoPago(e.target.value);
                      }}
                      style={styles.input}
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Resumen acumulado de hectáreas sin filtro mensual */}
                  <div style={styles.liquidacionBox}>
                    <div style={styles.liquidacionRow}>
                      <span>Total hectáreas trabajadas (histórico):</span>
                      <b>
                        {estadoCuentaEmpleado.hectareasTrabajadasTotal.toLocaleString()}{" "}
                        ha
                      </b>
                    </div>
                    <div style={styles.liquidacionRow}>
                      <span>Hectáreas ya pagadas anteriormente:</span>
                      <span>
                        {estadoCuentaEmpleado.hectareasYaPagadas.toLocaleString()}{" "}
                        ha
                      </span>
                    </div>
                    <div
                      style={{
                        ...styles.liquidacionRow,
                        borderTop: "1px solid #cbd5e1",
                        paddingTop: "6px",
                        color: "#0369a1",
                      }}
                    >
                      <span>
                        <b>Hectáreas disponibles / pendientes:</b>
                      </span>
                      <b>
                        {estadoCuentaEmpleado.hectareasPendientes.toLocaleString()}{" "}
                        ha
                      </b>
                    </div>
                  </div>

                  {/* Inputs de Hectáreas a Liquidar y Precio Gasoil */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "12px",
                    }}
                  >
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Hectáreas a liquidar</label>
                      <input
                        type="number"
                        step="any"
                        placeholder="Ej: 350"
                        required
                        value={hectareasALiquidar}
                        onChange={(e) => handleHectareasChange(e.target.value)}
                        style={styles.input}
                        autoFocus
                      />
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Precio del gasoil ($)</label>
                      <input
                        type="number"
                        step="any"
                        placeholder="Ej: 1350"
                        required
                        value={precioGasoil}
                        onChange={(e) =>
                          handlePrecioGasoilChange(e.target.value)
                        }
                        style={styles.input}
                      />
                    </div>
                  </div>

                  {/* Listado de adelantos pendientes que se van a saldar */}
                  <div style={styles.adelantosListaBox}>
                    <div
                      style={{
                        fontWeight: "700",
                        color: "#92400e",
                        marginBottom: "6px",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>
                        Adelantos pendientes a descontar y saldar (
                        {estadoCuentaEmpleado.adelantosPendientesLista.length}):
                      </span>
                      <span>
                        -$
                        {estadoCuentaEmpleado.totalAdelantosPendientes.toLocaleString()}
                      </span>
                    </div>
                    {estadoCuentaEmpleado.adelantosPendientesLista.length ===
                    0 ? (
                      <div style={{ color: "#78350f", fontStyle: "italic" }}>
                        No hay adelantos pendientes para descontar.
                      </div>
                    ) : (
                      <div
                        style={{
                          maxHeight: "95px",
                          overflowY: "auto",
                          display: "flex",
                          flexDirection: "column",
                          gap: "3px",
                        }}
                      >
                        {estadoCuentaEmpleado.adelantosPendientesLista.map(
                          (ad) => (
                            <div
                              key={ad.id}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                color: "#78350f",
                                borderBottom: "1px dashed #fde68a",
                                paddingBottom: "2px",
                              }}
                            >
                              <span>
                                {formatearFecha(ad.fecha)} —{" "}
                                {ad.concepto || "Adelanto"}
                              </span>
                              <b>${Number(ad.monto || 0).toLocaleString()}</b>
                            </div>
                          ),
                        )}
                      </div>
                    )}
                  </div>

                  {/* Resultado final: solo visible cuando hectáreas y gasoil están completos */}
                  {camposLiquidacionCompletos && (
                    <div style={styles.liquidacionBox}>
                      <div style={styles.liquidacionRow}>
                        <span>Bruto hectáreas (ha × gasoil):</span>
                        <b>
                          $
                          {estadoCuentaEmpleado.totalBrutoLiquidar.toLocaleString()}
                        </b>
                      </div>
                      <div style={styles.liquidacionRow}>
                        <span>Menos adelantos pendientes:</span>
                        <b style={{ color: "#b45309" }}>
                          -$
                          {estadoCuentaEmpleado.totalAdelantosPendientes.toLocaleString()}
                        </b>
                      </div>

                      {estadoCuentaEmpleado.diferenciaNeta >= 0 ? (
                        <div
                          style={{
                            ...styles.liquidacionRow,
                            borderTop: "1px solid #cbd5e1",
                            paddingTop: "8px",
                            fontSize: "1rem",
                          }}
                        >
                          <span>
                            <b>Neto a pagar al empleado:</b>
                          </span>
                          <span style={{ fontWeight: "800", color: "#15803d" }}>
                            $
                            {estadoCuentaEmpleado.diferenciaNeta.toLocaleString()}
                          </span>
                        </div>
                      ) : (
                        <>
                          <div
                            style={{
                              ...styles.liquidacionRow,
                              borderTop: "1px solid #cbd5e1",
                              paddingTop: "8px",
                              fontSize: "0.95rem",
                            }}
                          >
                            <span>
                              <b>Neto a entregar en mano:</b>
                            </span>
                            <span
                              style={{ fontWeight: "800", color: "#475569" }}
                            >
                              $0
                            </span>
                          </div>
                          <div
                            style={{
                              ...styles.liquidacionRow,
                              backgroundColor: "#fef2f2",
                              border: "1px solid #fecaca",
                              padding: "8px 10px",
                              borderRadius: "6px",
                              fontSize: "0.92rem",
                            }}
                          >
                            <span style={{ color: "#991b1b" }}>
                              <b>
                                Saldo a favor del pagador (queda pendiente):
                              </b>
                            </span>
                            <span
                              style={{ fontWeight: "800", color: "#dc2626" }}
                            >
                              $
                              {Math.abs(
                                estadoCuentaEmpleado.diferenciaNeta,
                              ).toLocaleString()}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1.5fr",
                      gap: "12px",
                    }}
                  >
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Fecha de liquidación</label>
                      <input
                        type="date"
                        required
                        value={fechaPago}
                        onChange={(e) => setFechaPago(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Concepto (opcional)</label>
                      <input
                        type="text"
                        placeholder={generarConceptoLiquidacion(
                          hectareasALiquidar,
                          precioGasoil,
                          tieneAdelantosPendientes,
                        )}
                        value={conceptoPago}
                        onChange={(e) => {
                          setConceptoEditadoManualmente(true);
                          setConceptoPago(e.target.value);
                        }}
                        style={styles.input}
                      />
                    </div>
                  </div>
                </>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "16px",
                }}
              >
                <button
                  type="button"
                  disabled={guardandoPago}
                  onClick={() => setModalPagoAbierto(false)}
                  style={styles.btnModalCancel}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={
                    guardandoPago ||
                    (modoPago === "liquidacion" && !camposLiquidacionCompletos)
                  }
                  style={{
                    ...styles.btnModalSubmit,
                    backgroundColor:
                      modoPago === "adelanto" ? "#d97706" : "#15803d",
                    opacity:
                      guardandoPago ||
                      (modoPago === "liquidacion" &&
                        !camposLiquidacionCompletos)
                        ? 0.5
                        : 1,
                    cursor:
                      guardandoPago ||
                      (modoPago === "liquidacion" &&
                        !camposLiquidacionCompletos)
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  {guardandoPago
                    ? "Guardando..."
                    : modoPago === "adelanto"
                      ? "Registrar Adelanto"
                      : "Confirmar Liquidación"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalDetalleAbierto && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <button
              onClick={() => setModalDetalleAbierto(false)}
              style={styles.btnCloseX}
            >
              ✕
            </button>
            <h3 style={{ marginBottom: "12px", color: "#0f172a" }}>
              Detalle de Actividad y Pagos de Empleados
            </h3>

            <div style={styles.tabsContainer}>
              {empleados.map((emp) => (
                <button
                  key={emp.id}
                  onClick={() => setSolapaActiva(emp.id)}
                  style={styles.tabBtn(Number(solapaActiva) === Number(emp.id))}
                >
                  {emp.nombre}
                </button>
              ))}
            </div>

            <div style={styles.filtrosContainer}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Período</label>
                <select
                  value={tipoFiltro}
                  onChange={(e) => {
                    setTipoFiltro(e.target.value);
                    setValorFecha("");
                    setFechaDesde("");
                    setFechaHasta("");
                  }}
                  style={styles.select}
                >
                  <option value="todo">Todo</option>
                  <option value="dia">Por Día</option>
                  <option value="rango">Por Rango de Fechas</option>
                  <option value="mes">Por Mes</option>
                  <option value="anio">Por Año</option>
                </select>
              </div>

              {tipoFiltro === "dia" && (
                <div style={styles.inputGroupDestacado}>
                  <label style={styles.labelDestacado}>Día</label>
                  <input
                    type="date"
                    value={valorFecha}
                    onChange={(e) => setValorFecha(e.target.value)}
                    style={styles.input}
                  />
                </div>
              )}

              {tipoFiltro === "rango" && (
                <>
                  <div style={styles.inputGroupDestacado}>
                    <label style={styles.labelDestacado}>Desde</label>
                    <input
                      type="date"
                      value={fechaDesde}
                      onChange={(e) => setFechaDesde(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.inputGroupDestacado}>
                    <label style={styles.labelDestacado}>Hasta</label>
                    <input
                      type="date"
                      value={fechaHasta}
                      onChange={(e) => setFechaHasta(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                </>
              )}

              {tipoFiltro === "mes" && (
                <div style={styles.inputGroupDestacado}>
                  <label style={styles.labelDestacado}>Mes</label>
                  <input
                    type="month"
                    value={valorFecha}
                    onChange={(e) => setValorFecha(e.target.value)}
                    style={styles.input}
                  />
                </div>
              )}

              {tipoFiltro === "anio" && (
                <div style={styles.inputGroupDestacado}>
                  <label style={styles.labelDestacado}>Año</label>
                  <input
                    type="number"
                    placeholder="2026"
                    value={valorFecha}
                    onChange={(e) => setValorFecha(e.target.value)}
                    style={styles.input}
                  />
                </div>
              )}
            </div>

            <div
              style={{
                maxHeight: "480px",
                overflowY: "auto",
                paddingRight: "4px",
              }}
            >
              <div
                style={styles.sectionSubTitle("#166534")}
                onClick={() => setPagosPlegados(!pagosPlegados)}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <span>Pagos y Adelantos</span>
                  <span
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: "700",
                      backgroundColor: "#dcfce7",
                      color: "#166534",
                      padding: "2px 10px",
                      borderRadius: "999px",
                    }}
                  >
                    Hectáreas pagadas:{" "}
                    {resumenHectareasDetalle.hectareasPagadas.toLocaleString()}{" "}
                    ha /{" "}
                    {resumenHectareasDetalle.totalHectareas.toLocaleString()} ha
                  </span>
                </div>
                <span>{pagosPlegados ? "▶ (Mostrar)" : "▼ (Ocultar)"}</span>
              </div>

              {!pagosPlegados && (
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.thStatic("#dcfce7", "#86efac")}>
                        Fecha
                      </th>
                      <th style={styles.thStatic("#dcfce7", "#86efac")}>
                        Tipo / Estado
                      </th>
                      <th style={styles.thStatic("#dcfce7", "#86efac")}>
                        Concepto / Detalle
                      </th>
                      <th style={styles.thStatic("#dcfce7", "#86efac")}>
                        Monto
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagosDetalleFiltrados.items.length === 0 ? (
                      <tr>
                        <td
                          colSpan="4"
                          style={{ ...styles.td, color: "#64748b" }}
                        >
                          No hay pagos registrados.
                        </td>
                      </tr>
                    ) : (
                      pagosDetalleFiltrados.items.map((p) => {
                        const tipoMov = p.tipo || "adelanto";

                        return (
                          <tr key={p.id}>
                            <td style={styles.td}>{formatearFecha(p.fecha)}</td>
                            <td style={styles.td}>
                              <span style={styles.badgeEstado(tipoMov)}>
                                {tipoMov === "liquidacion"
                                  ? "Liquidación"
                                  : "Adelanto (Pendiente)"}
                              </span>
                            </td>
                            <td style={styles.td}>
                              {p.concepto || "-"}
                              {tipoMov === "liquidacion" &&
                                p.hectareas_liquidadas && (
                                  <div
                                    style={{
                                      fontSize: "0.75rem",
                                      color: "#475569",
                                    }}
                                  >
                                    {Number(
                                      p.hectareas_liquidadas,
                                    ).toLocaleString()}{" "}
                                    ha × $
                                    {Number(
                                      p.precio_gasoil || 0,
                                    ).toLocaleString()}
                                  </div>
                                )}
                            </td>
                            <td
                              style={{
                                ...styles.td,
                                fontWeight: "600",
                                color:
                                  tipoMov === "liquidacion"
                                    ? "#166534"
                                    : "#b45309",
                              }}
                            >
                              ${Number(p.monto || 0).toLocaleString()}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                  {pagosDetalleFiltrados.items.length > 0 && (
                    <tfoot style={styles.tfoot}>
                      <tr>
                        <td
                          colSpan="3"
                          style={{ ...styles.td, textAlign: "right" }}
                        >
                          Total Liquidaciones:
                        </td>
                        <td
                          style={{
                            ...styles.td,
                            fontWeight: "700",
                            color: "#166534",
                          }}
                        >
                          $
                          {pagosDetalleFiltrados.totalLiquidaciones.toLocaleString()}
                        </td>
                      </tr>
                      <tr>
                        <td
                          colSpan="3"
                          style={{ ...styles.td, textAlign: "right" }}
                        >
                          Total Adelantos (Pendiente):
                        </td>
                        <td
                          style={{
                            ...styles.td,
                            fontWeight: "700",
                            color: "#b45309",
                          }}
                        >
                          $
                          {pagosDetalleFiltrados.totalAdelantosPendientes.toLocaleString()}
                        </td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              )}

              <div
                style={styles.sectionSubTitle("#0369a1")}
                onClick={() => setTrabajosPlegados(!trabajosPlegados)}
              >
                <span>Trabajos Realizados</span>
                <span>{trabajosPlegados ? "▶ (Mostrar)" : "▼ (Ocultar)"}</span>
              </div>

              {!trabajosPlegados && (
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.thStatic("#e0f2fe", "#7dd3fc")}>
                        Fecha
                      </th>
                      <th style={styles.thStatic("#e0f2fe", "#7dd3fc")}>
                        Cliente
                      </th>
                      <th style={styles.thStatic("#e0f2fe", "#7dd3fc")}>
                        Campo
                      </th>
                      <th style={styles.thStatic("#e0f2fe", "#7dd3fc")}>
                        Total Lotes
                      </th>
                      <th style={styles.thStatic("#e0f2fe", "#7dd3fc")}>
                        Total Hectáreas
                      </th>
                      <th
                        style={{
                          ...styles.thStatic("#e0f2fe", "#7dd3fc"),
                          textAlign: "center",
                        }}
                      >
                        Ver
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {trabajosAgrupadosPorFechaYCampo.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          style={{ ...styles.td, color: "#64748b" }}
                        >
                          No hay trabajos registrados.
                        </td>
                      </tr>
                    ) : (
                      trabajosAgrupadosPorFechaYCampo.map((grupo, idx) => (
                        <tr key={idx}>
                          <td style={{ ...styles.td, fontWeight: "700" }}>
                            {formatearFecha(grupo.fecha)}
                          </td>
                          <td style={styles.td}>{grupo.clienteNombre}</td>
                          <td style={{ ...styles.td, fontWeight: "600" }}>
                            {grupo.campoNombre}
                          </td>
                          <td style={styles.td}>
                            {grupo.trabajos.length} lote(s)
                          </td>
                          <td
                            style={{
                              ...styles.td,
                              fontWeight: "700",
                              color: "#166534",
                            }}
                          >
                            {grupo.totalHectareas} ha
                          </td>
                          <td style={{ ...styles.td, textAlign: "center" }}>
                            <button
                              onClick={() => setModalSubDetalleGrupo(grupo)}
                              style={styles.btnOjoIcon}
                              title="Ver detalle de los lotes"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}

              <div
                style={styles.sectionSubTitle("#c2410c")}
                onClick={() => setInsumosPlegados(!insumosPlegados)}
              >
                <span>Consumos</span>
                <span>{insumosPlegados ? "▶ (Mostrar)" : "▼ (Ocultar)"}</span>
              </div>

              {!insumosPlegados && (
                <div style={styles.gridParalelo}>
                  <div>
                    <div
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: "700",
                        color: "#c2410c",
                        marginBottom: "6px",
                      }}
                    >
                      Retirados
                    </div>
                    <table style={styles.table}>
                      <thead>
                        <tr>
                          <th style={styles.thStatic("#ffedd5", "#fdba74")}>
                            Fecha
                          </th>
                          <th style={styles.thStatic("#ffedd5", "#fdba74")}>
                            Consumos
                          </th>
                          <th style={styles.thStatic("#ffedd5", "#fdba74")}>
                            Cantidad
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(() => {
                          const filtrados = retirosInsumos.filter((r) => {
                            const empId = r.empleado_id || r.empleadoId;
                            if (Number(empId) !== Number(solapaActiva))
                              return false;
                            return cumpleFiltroFecha(r.fecha);
                          });

                          if (filtrados.length === 0) {
                            return (
                              <tr>
                                <td
                                  colSpan="3"
                                  style={{ ...styles.td, color: "#64748b" }}
                                >
                                  No hay retiros registrados.
                                </td>
                              </tr>
                            );
                          }

                          const ordenados = [...filtrados].sort((a, b) =>
                            a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0,
                          );

                          return ordenados.map((r) => {
                            const insObj = insumos.find(
                              (i) =>
                                Number(i.id) ===
                                Number(r.insumo_id || r.insumoId),
                            );

                            return (
                              <tr key={r.id}>
                                <td style={styles.td}>
                                  {formatearFecha(r.fecha)}
                                </td>
                                <td style={styles.td}>
                                  {insObj ? insObj.nombre : "N/A"}
                                </td>
                                <td style={styles.td}>
                                  {Math.round(Number(r.cantidad) || 0)}
                                </td>
                              </tr>
                            );
                          });
                        })()}
                      </tbody>
                    </table>

                    {(() => {
                      const filtrados = retirosInsumos.filter((r) => {
                        const empId = r.empleado_id || r.empleadoId;
                        if (Number(empId) !== Number(solapaActiva))
                          return false;
                        return cumpleFiltroFecha(r.fecha);
                      });

                      if (filtrados.length === 0) return null;

                      const agrupados = {};
                      filtrados.forEach((r) => {
                        const insObj = insumos.find(
                          (i) =>
                            Number(i.id) === Number(r.insumo_id || r.insumoId),
                        );
                        const nombreInsumo = insObj
                          ? insObj.nombre
                          : "Insumo N/A";
                        const cant = Math.round(Number(r.cantidad) || 0);
                        agrupados[nombreInsumo] =
                          (agrupados[nombreInsumo] || 0) + cant;
                      });

                      return (
                        <div style={styles.resumenTotalesBox}>
                          <b>Totales Retirados:</b>{" "}
                          {Object.entries(agrupados)
                            .map(
                              ([nombre, total]) =>
                                `${nombre}: ${total.toLocaleString()}`,
                            )
                            .join(" | ")}
                        </div>
                      );
                    })()}
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: "700",
                        color: "#166534",
                        marginBottom: "6px",
                      }}
                    >
                      Reposicion
                    </div>
                    <table style={styles.table}>
                      <thead>
                        <tr>
                          <th style={styles.thStatic("#dcfce7", "#86efac")}>
                            Fecha
                          </th>
                          <th style={styles.thStatic("#dcfce7", "#86efac")}>
                            Consumos
                          </th>
                          <th style={styles.thStatic("#dcfce7", "#86efac")}>
                            Cantidad
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(() => {
                          const filtrados = ingresosInsumos.filter((i) => {
                            const empId = i.empleado_id || i.empleadoId;
                            if (Number(empId) !== Number(solapaActiva))
                              return false;
                            return cumpleFiltroFecha(i.fecha);
                          });

                          if (filtrados.length === 0) {
                            return (
                              <tr>
                                <td
                                  colSpan="3"
                                  style={{ ...styles.td, color: "#64748b" }}
                                >
                                  No hay reposicion registrada.
                                </td>
                              </tr>
                            );
                          }

                          const ordenados = [...filtrados].sort((a, b) =>
                            a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0,
                          );

                          return ordenados.map((i) => {
                            const insObj = insumos.find(
                              (ins) =>
                                Number(ins.id) ===
                                Number(i.insumo_id || i.insumoId),
                            );

                            return (
                              <tr key={i.id}>
                                <td style={styles.td}>
                                  {formatearFecha(i.fecha)}
                                </td>
                                <td style={styles.td}>
                                  {insObj ? insObj.nombre : "N/A"}
                                </td>
                                <td style={styles.td}>
                                  {Math.round(Number(i.cantidad) || 0)}
                                </td>
                              </tr>
                            );
                          });
                        })()}
                      </tbody>
                    </table>

                    {(() => {
                      const filtrados = ingresosInsumos.filter((i) => {
                        const empId = i.empleado_id || i.empleadoId;
                        if (Number(empId) !== Number(solapaActiva))
                          return false;
                        return cumpleFiltroFecha(i.fecha);
                      });

                      if (filtrados.length === 0) return null;

                      const agrupados = {};
                      filtrados.forEach((i) => {
                        const insObj = insumos.find(
                          (ins) =>
                            Number(ins.id) ===
                            Number(i.insumo_id || i.insumoId),
                        );
                        const nombreInsumo = insObj
                          ? insObj.nombre
                          : "Insumo N/A";
                        const cant = Math.round(Number(i.cantidad) || 0);
                        agrupados[nombreInsumo] =
                          (agrupados[nombreInsumo] || 0) + cant;
                      });

                      return (
                        <div
                          style={{
                            ...styles.resumenTotalesBox,
                            backgroundColor: "#f0fdf4",
                            color: "#166534",
                            borderColor: "#bbf7d0",
                          }}
                        >
                          <b>Total de reposicion:</b>{" "}
                          {Object.entries(agrupados)
                            .map(
                              ([nombre, total]) =>
                                `${nombre}: ${total.toLocaleString()}`,
                            )
                            .join(" | ")}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {modalSubDetalleGrupo && (
        <div style={styles.modalOverlay}>
          <div style={{ ...styles.modalCard, maxWidth: "750px" }}>
            <button
              onClick={() => setModalSubDetalleGrupo(null)}
              style={styles.btnCloseX}
            >
              ✕
            </button>
            <h3 style={{ marginBottom: "6px", color: "#0f172a" }}>
              Detalle de Lotes - {modalSubDetalleGrupo.campoNombre}
            </h3>
            <p
              style={{
                fontSize: "0.85rem",
                color: "#64748b",
                marginBottom: "16px",
              }}
            >
              Fecha: <b>{formatearFecha(modalSubDetalleGrupo.fecha)}</b> |
              Cliente: <b>{modalSubDetalleGrupo.clienteNombre}</b>
            </p>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.thStatic("#f1f5f9", "#cbd5e1")}>Lote</th>
                  <th style={styles.thStatic("#f1f5f9", "#cbd5e1")}>
                    Tratamiento
                  </th>
                  <th style={styles.thStatic("#f1f5f9", "#cbd5e1")}>Cultivo</th>
                  <th style={styles.thStatic("#f1f5f9", "#cbd5e1")}>
                    Hectáreas
                  </th>
                </tr>
              </thead>
              <tbody>
                {modalSubDetalleGrupo.trabajos.map((t) => {
                  const loteObj = lotes.find(
                    (l) => Number(l.id) === Number(t.lote_id || t.loteId),
                  );
                  return (
                    <tr key={t.id}>
                      <td style={{ ...styles.td, fontWeight: "700" }}>
                        {loteObj ? `Lote ${loteObj.numero_lote}` : "N/A"}
                      </td>
                      <td style={styles.td}>{t.tratamiento || "-"}</td>
                      <td style={styles.td}>
                        {t.tipo_cultivo || t.tipoCultivo || "-"}
                      </td>
                      <td style={{ ...styles.td, fontWeight: "700" }}>
                        {Math.round(
                          Number(t.cantidad_hectareas || t.cantidadHectareas) ||
                            0,
                        )}{" "}
                        ha
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "16px",
              }}
            >
              <button
                onClick={() => setModalSubDetalleGrupo(null)}
                style={styles.btnDetalle}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
