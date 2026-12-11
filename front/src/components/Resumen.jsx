import { useState, useEffect, useMemo, useRef } from "react";
import api from "../services/api";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const obtenerMesActual = () => new Date().toISOString().slice(0, 7);

const styles = {
  container: {
    padding: "16px",
    maxWidth: "100%",
    margin: "0 auto",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  topBar: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginBottom: "12px",
  },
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
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: "160px",
    flex: "1",
    position: "relative",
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
  label: {
    fontSize: "0.75rem",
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
    padding: "6px 8px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "0.85rem",
    backgroundColor: "#fff",
    boxSizing: "border-box",
    width: "100%",
  },
  inputBuscador: {
    padding: "5px 8px",
    borderRadius: "6px",
    border: "1px solid #93c5fd",
    fontSize: "0.8rem",
    backgroundColor: "#f8fafc",
    boxSizing: "border-box",
    width: "100%",
    marginBottom: "3px",
  },
  buscadorDropdownList: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    border: "1px solid #93c5fd",
    borderRadius: "6px",
    marginTop: "2px",
    maxHeight: "190px",
    overflowY: "auto",
    zIndex: 25,
    boxShadow: "0 8px 18px rgba(15, 23, 42, 0.14)",
  },
  buscadorDropdownItem: (activo) => ({
    padding: "7px 10px",
    fontSize: "0.82rem",
    cursor: "pointer",
    backgroundColor: activo ? "#eff6ff" : "#ffffff",
    color: activo ? "#1d4ed8" : "#1e293b",
    fontWeight: activo ? "700" : "500",
    borderBottom: "1px solid #f1f5f9",
  }),
  buscadorDropdownEmpty: {
    padding: "8px 10px",
    fontSize: "0.8rem",
    color: "#64748b",
    fontStyle: "italic",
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
  tableCard: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "0 12px 12px 12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    maxHeight: "65vh",
    overflowY: "auto",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "0.8rem",
    whiteSpace: "nowrap",
  },
  th: {
    textAlign: "left",
    padding: "12px 8px",
    color: "#ffffff",
    fontWeight: "600",
    backgroundColor: "#334155",
  },
  td: {
    padding: "8px",
    textAlign: "left",
    verticalAlign: "middle",
    borderBottom: "1px solid #edf2f7",
    color: "#1e293b",
  },
  tfootTr: {
    backgroundColor: "#f1f5f9",
    fontWeight: "800",
    fontSize: "0.9rem",
    color: "#0f172a",
    borderTop: "2px solid #cbd5e1",
  },
  btnReset: {
    padding: "6px 10px",
    backgroundColor: "#64748b",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.8rem",
    fontWeight: "500",
    height: "32px",
    whiteSpace: "nowrap",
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
  btnEliminarIcon: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#64748b",
    borderRadius: "4px",
    transition: "background-color 0.2s, color 0.2s",
  },
  btnEditarIcon: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#334155",
    borderRadius: "4px",
    transition: "background-color 0.2s, color 0.2s",
  },
  btnGeneralIcon: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    fontSize: "0.85rem",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 2px 5px rgba(37,99,235,0.2)",
  },
  btnEnviarResumen: {
    padding: "10px 22px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "700",
    letterSpacing: "0.3px",
    boxShadow: "0 4px 15px rgba(37, 99, 235, 0.3)",
    transition: "all 0.25s ease",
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
    padding: "24px",
    borderRadius: "10px",
    maxWidth: "480px",
    width: "100%",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  modalCardLarge: {
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "10px",
    maxWidth: "950px",
    width: "100%",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  checkboxDropdown: {
    position: "relative",
    width: "100%",
  },
  checkboxToggleBtn: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    backgroundColor: "#fff",
    fontSize: "0.85rem",
    width: "100%",
    textAlign: "left",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  checkboxList: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    marginTop: "4px",
    maxHeight: "150px",
    overflowY: "auto",
    zIndex: 10,
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    padding: "6px",
  },
  checkboxItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "4px",
    fontSize: "0.85rem",
    cursor: "pointer",
  },
};

export default function ResumenGeneral() {
  const [trabajos, setTrabajos] = useState([]);
  const [pagosClientes, setPagosClientes] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [campos, setCampos] = useState([]);
  const [lotes, setLotes] = useState([]);

  const [filtroCliente, setFiltroCliente] = useState("");
  const [busquedaCliente, setBusquedaCliente] = useState("");
  const [desplegableClienteAbierto, setDesplegableClienteAbierto] =
    useState(false);
  const [filtroCampo, setFiltroCampo] = useState("");
  const [filtroLote, setFiltroLote] = useState("");
  const [filtroTemporal, setFiltroTemporal] = useState("mes");
  const [valorFecha, setValorFecha] = useState(obtenerMesActual);
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  const [grupoAEliminar, setGrupoAEliminar] = useState(null);
  const [eliminandoGrupo, setEliminandoGrupo] = useState(false);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [dropdownClientesAbierto, setDropdownClientesAbierto] = useState(false);
  const [clientesSeleccionados, setClientesSeleccionados] = useState([]);

  const [modalTemporal, setModalTemporal] = useState("mes");
  const [modalValorFecha, setModalValorFecha] = useState(obtenerMesActual);
  const [modalFechaDesde, setModalFechaDesde] = useState("");
  const [modalFechaHasta, setModalFechaHasta] = useState("");

  const [modalDetalleAbierto, setModalDetalleAbierto] = useState(false);
  const [detallesGrupoSeleccionado, setDetallesGrupoSeleccionado] = useState(
    [],
  );

  const [modalEditarPrecioAbierto, setModalEditarPrecioAbierto] =
    useState(false);
  const [modoEdicion, setModoEdicion] = useState("individual");
  const [itemSeleccionadoEdicion, setItemSeleccionadoEdicion] = useState(null);
  const [nuevoPrecioHectarea, setNuevoPrecioHectarea] = useState("");
  const [modalConfirmacionAbierto, setModalConfirmacionAbierto] =
    useState(false);

  const dropdownRef = useRef(null);
  const filtroClienteRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownClientesAbierto(false);
      }
      if (
        filtroClienteRef.current &&
        !filtroClienteRef.current.contains(event.target)
      ) {
        setDesplegableClienteAbierto(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchData = async () => {
    try {
      const [resTrab, resPagos, resCli, resCam, resLot] = await Promise.all([
        api.get("/trabajos").catch(() => ({ data: [] })),
        api.get("/pagos-clientes").catch(() => ({ data: [] })),
        api.get("/clientes").catch(() => ({ data: [] })),
        api.get("/campos").catch(() => ({ data: [] })),
        api.get("/lotes").catch(() => ({ data: [] })),
      ]);
      setTrabajos(resTrab.data || []);
      setPagosClientes(resPagos.data || []);
      setClientes(resCli.data || []);
      setCampos(resCam.data || []);
      setLotes(resLot.data || []);
      setClientesSeleccionados((resCli.data || []).map((c) => Number(c.id)));
    } catch (error) {
      console.error("Error al cargar datos del resumen:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const clientesOrdenados = useMemo(() => {
    return [...clientes].sort((a, b) =>
      String(a.nombre || "").localeCompare(String(b.nombre || ""), "es", {
        sensitivity: "base",
      }),
    );
  }, [clientes]);

  const clientesFiltrados = useMemo(() => {
    const q = busquedaCliente.trim().toLowerCase();
    if (!q) return clientesOrdenados;
    return clientesOrdenados.filter((c) =>
      String(c.nombre || "")
        .toLowerCase()
        .includes(q),
    );
  }, [clientesOrdenados, busquedaCliente]);

  const handleBusquedaClienteChange = (e) => {
    const texto = e.target.value;
    setBusquedaCliente(texto);

    if (!texto.trim()) {
      setDesplegableClienteAbierto(false);
      return;
    }

    setDesplegableClienteAbierto(true);
  };

  const seleccionarClienteDesdeBuscador = (clienteObj) => {
    setFiltroCliente(String(clienteObj.id));
    setBusquedaCliente(clienteObj.nombre || "");
    setDesplegableClienteAbierto(false);
    setFiltroCampo("");
    setFiltroLote("");
  };

  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return "-";
    const partes = fechaStr.split("T")[0].split("-");
    if (partes.length === 3) {
      return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
    return fechaStr;
  };

  const obtenerFechaFormatoDDMMYYYY = () => {
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, "0");
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const anio = hoy.getFullYear();
    return `${dia}-${mes}-${anio}`;
  };

  const registrosCombinados = useMemo(() => {
    const listaExtendida = [];

    trabajos.forEach((t, idx) => {
      const loteObj = lotes.find((l) => Number(l.id) === Number(t.lote_id));
      const campoObj = campos.find(
        (c) => Number(c.id) === Number(loteObj?.campo_id),
      );
      const clienteObj = clientes.find(
        (cli) => Number(cli.id) === Number(campoObj?.cliente_id),
      );

      const pagoAsociado = pagosClientes.find(
        (p) => Number(p.trabajo_id) === Number(t.id),
      );

      const precioPorHectarea =
        Number(pagoAsociado?.precio_por_hectarea) ||
        Number(t.precio_por_hectarea) ||
        0;
      const subtotal =
        Number(pagoAsociado?.subtotal) || Number(t.subtotal) || 0;
      const iva =
        Number(pagoAsociado?.iva) || Number(t.iva) || subtotal * 0.105;
      const total =
        Number(pagoAsociado?.total) || Number(t.total) || subtotal + iva;
      const hectareas = Number(t.cantidad_hectareas) || 0;

      listaExtendida.push({
        id: `trabajo_${t.id || idx}`,
        trabajoId: t.id,
        pagoId: pagoAsociado?.id || null,
        fecha: t.fecha || "",
        clienteId: clienteObj?.id || "",
        clienteNombre: clienteObj?.nombre || "N/A",
        clienteCuil: clienteObj?.cuit || clienteObj?.cuil || "Sin CUIT/CUIL",
        campoId: campoObj?.id || "",
        campoNombre: campoObj?.nombre || "N/A",
        loteId: loteObj?.id || "",
        loteNombre: loteObj?.numero_lote || "N/A",
        tratamiento: t.tratamiento || "-",
        cultivo: t.tipo_cultivo || t.tipoCultivo || "-",
        cantidadHectareas: hectareas,
        precioPorHectarea,
        subtotal,
        iva,
        total,
      });
    });

    return listaExtendida;
  }, [trabajos, pagosClientes, lotes, campos, clientes]);

  const registrosFiltrados = useMemo(() => {
    return registrosCombinados.filter((r) => {
      if (filtroCliente && Number(r.clienteId) !== Number(filtroCliente))
        return false;
      if (filtroCampo && Number(r.campoId) !== Number(filtroCampo))
        return false;
      if (filtroLote && Number(r.loteId) !== Number(filtroLote)) return false;

      if (filtroTemporal !== "todos" && r.fecha) {
        const fechaTrabajoStr = r.fecha.split("T")[0];

        if (filtroTemporal === "dia" && valorFecha) {
          if (fechaTrabajoStr !== valorFecha) return false;
        } else if (filtroTemporal === "semana") {
          if (fechaDesde && fechaTrabajoStr < fechaDesde) return false;
          if (fechaHasta && fechaTrabajoStr > fechaHasta) return false;
        } else if (filtroTemporal === "mes" && valorFecha) {
          if (!fechaTrabajoStr.startsWith(valorFecha)) return false;
        } else if (filtroTemporal === "anio" && valorFecha) {
          if (!fechaTrabajoStr.startsWith(valorFecha)) return false;
        }
      }

      return true;
    });
  }, [
    registrosCombinados,
    filtroCliente,
    filtroCampo,
    filtroLote,
    filtroTemporal,
    valorFecha,
    fechaDesde,
    fechaHasta,
  ]);

  const registrosAgrupadosTabla = useMemo(() => {
    const mapa = {};
    registrosFiltrados.forEach((r) => {
      const fechaKey = r.fecha ? r.fecha.split("T")[0] : "";
      const clienteKey = r.clienteId;
      const campoKey = r.campoId;

      const claveUnica = `${fechaKey}_${clienteKey}_${campoKey}`;

      if (!mapa[claveUnica]) {
        mapa[claveUnica] = {
          claveUnica,
          fecha: r.fecha,
          clienteNombre: r.clienteNombre,
          campoNombre: r.campoNombre,
          cantidadLotes: 0,
          cantidadHectareas: 0,
          subtotal: 0,
          iva: 0,
          total: 0,
          itemsOriginales: [],
        };
      }

      mapa[claveUnica].cantidadLotes += 1;
      mapa[claveUnica].cantidadHectareas += r.cantidadHectareas;
      mapa[claveUnica].subtotal += r.subtotal;
      mapa[claveUnica].iva += r.iva;
      mapa[claveUnica].total += r.total;
      mapa[claveUnica].itemsOriginales.push(r);
    });

    const listaAgrupada = Object.values(mapa).filter((g) => g.total > 0);

    listaAgrupada.sort((a, b) => {
      const fechaA = a.fecha ? new Date(a.fecha) : new Date(0);
      const fechaB = b.fecha ? new Date(b.fecha) : new Date(0);
      return fechaB - fechaA;
    });

    return listaAgrupada;
  }, [registrosFiltrados]);

  const totalesGenerales = useMemo(() => {
    return registrosAgrupadosTabla.reduce(
      (acc, curr) => {
        acc.cantidadLotes += curr.cantidadLotes;
        acc.cantidadHectareas += curr.cantidadHectareas;
        acc.subtotal += curr.subtotal;
        acc.iva += curr.iva;
        acc.total += curr.total;
        return acc;
      },
      {
        cantidadLotes: 0,
        cantidadHectareas: 0,
        subtotal: 0,
        iva: 0,
        total: 0,
      },
    );
  }, [registrosAgrupadosTabla]);

  const limpiarFiltros = () => {
    setFiltroCliente("");
    setBusquedaCliente("");
    setDesplegableClienteAbierto(false);
    setFiltroCampo("");
    setFiltroLote("");
    setFiltroTemporal("todos");
    setValorFecha("");
    setFechaDesde("");
    setFechaHasta("");
  };

  const confirmarEliminarGrupo = async () => {
    if (!grupoAEliminar) return;
    try {
      setEliminandoGrupo(true);
      const trabajoIds = (grupoAEliminar.itemsOriginales || [])
        .map((it) => it.trabajoId)
        .filter(Boolean);

      await Promise.all(trabajoIds.map((id) => api.delete(`/trabajos/${id}`)));
      setGrupoAEliminar(null);
      await fetchData();
    } catch (error) {
      console.error("Error al eliminar grupo del resumen:", error);
      alert("No se pudo eliminar el registro agrupado.");
    } finally {
      setEliminandoGrupo(false);
    }
  };

  const abrirDetalle = (items) => {
    setDetallesGrupoSeleccionado(items);
    setModalDetalleAbierto(true);
  };

  const abrirEdicionIndividual = (item) => {
    setModoEdicion("individual");
    setItemSeleccionadoEdicion(item);
    setNuevoPrecioHectarea(item.precioPorHectarea);
    setModalEditarPrecioAbierto(true);
  };

  const abrirEdicionGeneral = () => {
    if (!detallesGrupoSeleccionado || detallesGrupoSeleccionado.length === 0)
      return;
    setModoEdicion("general");
    setNuevoPrecioHectarea(
      detallesGrupoSeleccionado[0].precioPorHectarea || "",
    );
    setModalEditarPrecioAbierto(true);
  };

  const solicitarConfirmacionCambio = () => {
    if (!nuevoPrecioHectarea && nuevoPrecioHectarea !== 0) return;
    setModalEditarPrecioAbierto(false);
    setModalConfirmacionAbierto(true);
  };

  const ejecutarGuardarPrecio = async () => {
    setModalConfirmacionAbierto(false);
    try {
      const precioNum = Number(nuevoPrecioHectarea) || 0;

      if (modoEdicion === "individual" && itemSeleccionadoEdicion) {
        let pagoId = itemSeleccionadoEdicion.pagoId;
        if (!pagoId) {
          const resCrear = await api.post("/pagos-clientes", {
            trabajo_id: itemSeleccionadoEdicion.trabajoId,
            fecha: itemSeleccionadoEdicion.fecha || new Date().toISOString(),
            monto_pendiente: itemSeleccionadoEdicion.total,
            subtotal: itemSeleccionadoEdicion.subtotal,
            iva: itemSeleccionadoEdicion.iva,
            total: itemSeleccionadoEdicion.total,
            precio_por_hectarea: precioNum,
          });
          pagoId = resCrear.data.id;
        }

        await api.put(`/pagos-clientes/${pagoId}/precio`, {
          precio_por_hectarea: precioNum,
        });
      } else if (modoEdicion === "general") {
        for (const item of detallesGrupoSeleccionado) {
          let pagoId = item.pagoId;
          if (!pagoId) {
            const resCrear = await api.post("/pagos-clientes", {
              trabajo_id: item.trabajoId,
              fecha: item.fecha || new Date().toISOString(),
              monto_pendiente: item.total,
              subtotal: item.subtotal,
              iva: item.iva,
              total: item.total,
              precio_por_hectarea: precioNum,
            });
            pagoId = resCrear.data.id;
          }

          await api.put(`/pagos-clientes/${pagoId}/precio`, {
            precio_por_hectarea: precioNum,
          });
        }
      }

      await fetchData();

      const nuevosItemsActualizados = (detallesGrupoSeleccionado || []).map(
        (it) => {
          const nuevaHectareas = it.cantidadHectareas;
          const nuevoSub = nuevaHectareas * precioNum;
          const nuevoI = nuevoSub * 0.105;
          const nuevoTot = nuevoSub + nuevoI;
          return {
            ...it,
            precioPorHectarea: precioNum,
            subtotal: nuevoSub,
            iva: nuevoI,
            total: nuevoTot,
          };
        },
      );
      setDetallesGrupoSeleccionado(nuevosItemsActualizados);

      alert("Precio actualizado correctamente.");
    } catch (error) {
      console.error("Error al actualizar el precio por hectárea:", error);
      alert("Ocurrió un error al actualizar el precio.");
    }
  };

  const generarPDFResumen = () => {
    if (clientesSeleccionados.length === 0) {
      alert("Debe seleccionar al menos un cliente.");
      return;
    }

    const registrosParaEnviar = registrosCombinados.filter((r) => {
      if (!clientesSeleccionados.includes(Number(r.clienteId))) return false;

      if (modalTemporal === "dia" && modalValorFecha && r.fecha) {
        if (r.fecha.split("T")[0] !== modalValorFecha) return false;
      } else if (modalTemporal === "semana" && r.fecha) {
        const fStr = r.fecha.split("T")[0];
        if (modalFechaDesde && fStr < modalFechaDesde) return false;
        if (modalFechaHasta && fStr > modalFechaHasta) return false;
      } else if (modalTemporal === "mes" && modalValorFecha && r.fecha) {
        if (!r.fecha.split("T")[0].startsWith(modalValorFecha)) return false;
      } else if (modalTemporal === "anio" && modalValorFecha && r.fecha) {
        if (!r.fecha.split("T")[0].startsWith(modalValorFecha)) return false;
      }
      return true;
    });

    if (registrosParaEnviar.length === 0) {
      alert(
        "No se encontraron registros válidos para los clientes y período seleccionados.",
      );
      return;
    }

    const registrosValidos = registrosParaEnviar.filter((r) => r.total > 0);

    if (registrosValidos.length === 0) {
      alert("No hay registros con Total mayor a 0 para exportar.");
      return;
    }

    const clientesMap = {};
    registrosValidos.forEach((r) => {
      const cId = r.clienteId || "sin_cliente";
      if (!clientesMap[cId]) {
        clientesMap[cId] = {
          clienteNombre: r.clienteNombre,
          clienteCuil: r.clienteCuil,
          registros: [],
        };
      }
      clientesMap[cId].registros.push(r);
    });

    const listaClientesPdf = Object.values(clientesMap);

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    let periodoTexto = "General";
    if (modalTemporal === "mes" && modalValorFecha) {
      const partes = modalValorFecha.split("-");
      if (partes.length === 2) {
        periodoTexto = `${partes[1]}/${partes[0]}`;
      }
    } else if (modalTemporal === "anio" && modalValorFecha) {
      periodoTexto = modalValorFecha;
    } else if (modalTemporal === "dia" && modalValorFecha) {
      periodoTexto = formatearFecha(modalValorFecha);
    } else if (modalTemporal === "semana") {
      periodoTexto = `Desde ${formatearFecha(modalFechaDesde)} Hasta ${formatearFecha(modalFechaHasta)}`;
    }

    listaClientesPdf.forEach((clienteData, indexCliente) => {
      if (indexCliente > 0) {
        doc.addPage();
      }

      doc.setFontSize(14);
      doc.setTextColor(15, 23, 42);
      doc.text("Pulverización Amanda - Resumen Contable", 14, 14);

      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      doc.text(`Período: ${periodoTexto}`, 14, 21);
      doc.text(
        `Fecha de Emisión: ${new Date().toLocaleDateString()}`,
        285,
        14,
        {
          align: "right",
        },
      );

      doc.setFontSize(13);
      doc.setTextColor(37, 99, 235);
      doc.text(
        `Cliente: ${clienteData.clienteNombre}   |   CUIT/CUIL: ${clienteData.clienteCuil}`,
        14,
        30,
      );

      const registrosOrdenados = [...clienteData.registros].sort((a, b) => {
        const fechaA = a.fecha ? new Date(a.fecha) : new Date(0);
        const fechaB = b.fecha ? new Date(b.fecha) : new Date(0);
        return fechaB - fechaA;
      });

      const tableRows = registrosOrdenados.map((r) => [
        formatearFecha(r.fecha),
        r.campoNombre,
        `Lote ${r.loteNombre}`,
        r.tratamiento,
        r.cultivo,
        `${r.cantidadHectareas} ha`,
        `$${r.subtotal.toLocaleString()}`,
        `$${r.iva.toLocaleString()}`,
        `$${r.total.toLocaleString()}`,
      ]);

      const totalHaCliente = registrosOrdenados.reduce(
        (acc, curr) => acc + curr.cantidadHectareas,
        0,
      );
      const subtotalCliente = registrosOrdenados.reduce(
        (acc, curr) => acc + curr.subtotal,
        0,
      );
      const ivaCliente = registrosOrdenados.reduce(
        (acc, curr) => acc + curr.iva,
        0,
      );
      const totalCliente = registrosOrdenados.reduce(
        (acc, curr) => acc + curr.total,
        0,
      );

      tableRows.push([
        "Totales del Cliente:",
        "",
        "",
        "",
        "",
        `${totalHaCliente.toLocaleString()} ha`,
        `$${subtotalCliente.toLocaleString()}`,
        `$${ivaCliente.toLocaleString()}`,
        `$${totalCliente.toLocaleString()}`,
      ]);

      autoTable(doc, {
        head: [
          [
            "Fecha",
            "Campo",
            "Lote",
            "Tratamiento",
            "Cultivo",
            "Hectáreas",
            "Subtotal",
            "IVA (10.5%)",
            "Total",
          ],
        ],
        body: tableRows,
        startY: 35,
        styles: { fontSize: 8, cellPadding: 2.5 },
        headStyles: { fillColor: [37, 99, 235], textColor: [255, 255, 255] },
        didParseCell: (data) => {
          if (data.row.index === tableRows.length - 1) {
            data.cell.styles.fillColor = [15, 23, 42];
            data.cell.styles.textColor = [255, 255, 255];
            data.cell.styles.fontStyle = "bold";
            data.cell.styles.fontSize = 9;
          }
        },
      });
    });

    doc.save(`Resumen_Contable_${obtenerFechaFormatoDDMMYYYY()}.pdf`);
    setModalAbierto(false);
  };

  const seleccionarTodosClientes = (e) => {
    if (e.target.checked) {
      setClientesSeleccionados(clientes.map((c) => Number(c.id)));
    } else {
      setClientesSeleccionados([]);
    }
  };

  const toggleCliente = (id) => {
    const numId = Number(id);
    if (clientesSeleccionados.includes(numId)) {
      setClientesSeleccionados(
        clientesSeleccionados.filter((item) => item !== numId),
      );
    } else {
      setClientesSeleccionados([...clientesSeleccionados, numId]);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <button
          onClick={() => setModalAbierto(true)}
          style={styles.btnEnviarResumen}
        >
          Crear Resumen / PDF
        </button>
      </div>

      <div style={styles.filtrosContainer}>
        <div style={styles.inputGroup} ref={filtroClienteRef}>
          <label style={styles.label}>Cliente</label>
          <input
            type="text"
            placeholder="🔍 Buscar cliente..."
            value={busquedaCliente}
            onChange={handleBusquedaClienteChange}
            onFocus={() => {
              if (busquedaCliente.trim()) {
                setDesplegableClienteAbierto(true);
              }
            }}
            style={styles.inputBuscador}
          />
          <select
            value={filtroCliente}
            onChange={(e) => {
              const val = e.target.value;
              setFiltroCliente(val);
              const cli = clientesOrdenados.find(
                (c) => String(c.id) === String(val),
              );
              setBusquedaCliente(cli ? cli.nombre || "" : "");
              setDesplegableClienteAbierto(false);
              setFiltroCampo("");
              setFiltroLote("");
            }}
            style={styles.select}
          >
            <option value="">Todos</option>
            {clientesFiltrados.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>

          {desplegableClienteAbierto && (
            <div style={styles.buscadorDropdownList}>
              {clientesFiltrados.length === 0 ? (
                <div style={styles.buscadorDropdownEmpty}>
                  Sin coincidencias
                </div>
              ) : (
                clientesFiltrados.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => seleccionarClienteDesdeBuscador(c)}
                    style={styles.buscadorDropdownItem(
                      String(filtroCliente) === String(c.id),
                    )}
                  >
                    {c.nombre}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Campo</label>
          <select
            value={filtroCampo}
            onChange={(e) => {
              setFiltroCampo(e.target.value);
              setFiltroLote("");
            }}
            style={styles.select}
          >
            <option value="">Todos</option>
            {campos
              .filter(
                (c) =>
                  !filtroCliente ||
                  Number(c.cliente_id) === Number(filtroCliente),
              )
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
          </select>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Lote</label>
          <select
            value={filtroLote}
            onChange={(e) => setFiltroLote(e.target.value)}
            disabled={!filtroCampo}
            style={{
              ...styles.select,
              backgroundColor: !filtroCampo ? "#f1f5f9" : "#fff",
              cursor: !filtroCampo ? "not-allowed" : "pointer",
            }}
          >
            <option value="">Todos</option>
            {lotes
              .filter(
                (l) =>
                  !filtroCampo || Number(l.campo_id) === Number(filtroCampo),
              )
              .map((l) => (
                <option key={l.id} value={l.id}>
                  {l.numero_lote}
                </option>
              ))}
          </select>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Fecha</label>
          <select
            value={filtroTemporal}
            onChange={(e) => {
              const nuevoTipo = e.target.value;
              setFiltroTemporal(nuevoTipo);
              setValorFecha(nuevoTipo === "mes" ? obtenerMesActual() : "");
              setFechaDesde("");
              setFechaHasta("");
            }}
            style={styles.select}
          >
            <option value="todos">Todo</option>
            <option value="dia">Día</option>
            <option value="semana">Semana (Desde / Hasta)</option>
            <option value="mes">Mes</option>
            <option value="anio">Año</option>
          </select>
        </div>

        {filtroTemporal === "dia" && (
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

        {filtroTemporal === "semana" && (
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

        {filtroTemporal === "mes" && (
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

        {filtroTemporal === "anio" && (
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

        <div style={styles.inputGroup}>
          <button onClick={limpiarFiltros} style={styles.btnReset}>
            Limpiar
          </button>
        </div>
      </div>

      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Fecha</th>
              <th style={styles.th}>Cliente</th>
              <th style={styles.th}>Campo</th>
              <th style={styles.th}>Lotes</th>
              <th style={styles.th}>Hectáreas</th>
              <th style={styles.th}>Subtotal</th>
              <th style={styles.th}>IVA (10.5%)</th>
              <th style={styles.th}>Total</th>
              <th style={{ ...styles.th, textAlign: "center" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {registrosAgrupadosTabla.length === 0 ? (
              <tr>
                <td
                  colSpan="9"
                  style={{
                    ...styles.td,
                    textAlign: "center",
                    color: "#64748b",
                    padding: "16px",
                  }}
                >
                  No se encontraron registros con los filtros seleccionados.
                </td>
              </tr>
            ) : (
              registrosAgrupadosTabla.map((g, index) => {
                const bgRow = index % 2 === 0 ? "#ffffff" : "#f8fafc";
                return (
                  <tr
                    key={g.claveUnica || index}
                    style={{ backgroundColor: bgRow }}
                  >
                    <td style={styles.td}>{formatearFecha(g.fecha)}</td>
                    <td style={styles.td}>{g.clienteNombre}</td>
                    <td style={styles.td}>{g.campoNombre}</td>
                    <td style={styles.td}>{g.cantidadLotes} lote</td>
                    <td style={styles.td}>{g.cantidadHectareas} ha</td>
                    <td style={styles.td}>${g.subtotal.toLocaleString()}</td>
                    <td style={styles.td}>${g.iva.toLocaleString()}</td>
                    <td style={{ ...styles.td, fontWeight: "bold" }}>
                      ${g.total.toLocaleString()}
                    </td>
                    <td style={{ ...styles.td, textAlign: "center" }}>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <button
                          onClick={() => abrirDetalle(g.itemsOriginales)}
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
                        <button
                          onClick={() => setGrupoAEliminar(g)}
                          style={styles.btnEliminarIcon}
                          title="Eliminar este registro agrupado"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
          {registrosAgrupadosTabla.length > 0 && (
            <tfoot>
              <tr style={styles.tfootTr}>
                <td
                  colSpan="3"
                  style={{
                    ...styles.td,
                    textAlign: "right",
                    fontWeight: "800",
                  }}
                >
                  Totales Generales:
                </td>
                <td style={{ ...styles.td, fontWeight: "800" }}>
                  {totalesGenerales.cantidadLotes} lotes
                </td>
                <td style={{ ...styles.td, fontWeight: "800" }}>
                  {totalesGenerales.cantidadHectareas.toLocaleString()} ha
                </td>
                <td style={{ ...styles.td, fontWeight: "800" }}>
                  ${totalesGenerales.subtotal.toLocaleString()}
                </td>
                <td style={{ ...styles.td, fontWeight: "800" }}>
                  ${totalesGenerales.iva.toLocaleString()}
                </td>
                <td
                  style={{
                    ...styles.td,
                    color: "#166534",
                    fontWeight: "900",
                    fontSize: "0.95rem",
                  }}
                  colSpan="2"
                >
                  ${totalesGenerales.total.toLocaleString()}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Modal de Alerta para Eliminar Grupo */}
      {grupoAEliminar && (
        <div style={styles.modalOverlay}>
          <div
            style={{
              ...styles.modalCard,
              maxWidth: "430px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "2.4rem", marginBottom: "10px" }}>⚠️</div>
            <h3
              style={{
                color: "#0f172a",
                fontSize: "1.15rem",
                fontWeight: "800",
                margin: "0 0 10px 0",
              }}
            >
              ¿Eliminar este registro del resumen?
            </h3>
            <p
              style={{
                color: "#475569",
                fontSize: "0.9rem",
                lineHeight: "1.5",
                margin: "0 0 20px 0",
              }}
            >
              Se eliminarán todos los trabajos y pagos asociados del{" "}
              <b>{formatearFecha(grupoAEliminar.fecha)}</b> para{" "}
              <b>
                {grupoAEliminar.clienteNombre} - {grupoAEliminar.campoNombre}
              </b>{" "}
              ({grupoAEliminar.cantidadLotes}{" "}
              {grupoAEliminar.cantidadLotes === 1 ? "lote" : "lotes"},{" "}
              {grupoAEliminar.cantidadHectareas} ha, Total: $
              {grupoAEliminar.total.toLocaleString()}).
            </p>
            <div
              style={{ display: "flex", justifyContent: "center", gap: "12px" }}
            >
              <button
                type="button"
                disabled={eliminandoGrupo}
                onClick={() => setGrupoAEliminar(null)}
                style={styles.btnReset}
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={eliminandoGrupo}
                onClick={confirmarEliminarGrupo}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#dc2626",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "0.9rem",
                  fontWeight: "700",
                  cursor: eliminandoGrupo ? "not-allowed" : "pointer",
                }}
              >
                {eliminandoGrupo ? "Eliminando..." : "Sí, Eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Detalle (Lotes) con Botón General */}
      {modalDetalleAbierto && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCardLarge}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <h3 style={{ color: "#1e293b", fontSize: "1.2rem", margin: 0 }}>
                  Detalle de Registros Agrupados (Lotes)
                </h3>
                <button
                  onClick={abrirEdicionGeneral}
                  style={styles.btnGeneralIcon}
                  title="Editar precio por hectárea para todos los lotes de este grupo"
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
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  General
                </button>
              </div>
              <button
                onClick={() => setModalDetalleAbierto(false)}
                style={{ ...styles.btnReset, height: "auto" }}
              >
                ✕ Cerrar
              </button>
            </div>

            <div style={{ maxHeight: "60vh", overflowY: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Fecha</th>
                    <th style={styles.th}>Lote</th>
                    <th style={styles.th}>Hectáreas</th>
                    <th style={styles.th}>Precio x Hectárea</th>
                    <th style={styles.th}>Subtotal</th>
                    <th style={styles.th}>IVA</th>
                    <th style={styles.th}>Total</th>
                    <th style={{ ...styles.th, textAlign: "center" }}>
                      Editar
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {detallesGrupoSeleccionado.map((item, i) => (
                    <tr key={i}>
                      <td style={styles.td}>{formatearFecha(item.fecha)}</td>
                      <td style={styles.td}>{item.loteNombre}</td>
                      <td style={styles.td}>{item.cantidadHectareas} ha</td>
                      <td style={styles.td}>
                        ${item.precioPorHectarea.toLocaleString()}
                      </td>
                      <td style={styles.td}>
                        ${item.subtotal.toLocaleString()}
                      </td>
                      <td style={styles.td}>${item.iva.toLocaleString()}</td>
                      <td style={{ ...styles.td, fontWeight: "bold" }}>
                        ${item.total.toLocaleString()}
                      </td>
                      <td style={{ ...styles.td, textAlign: "center" }}>
                        <button
                          onClick={() => abrirEdicionIndividual(item)}
                          style={styles.btnEditarIcon}
                          title="Editar precio por hectárea de este lote"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Editar Precio por Hectárea */}
      {modalEditarPrecioAbierto && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <h3
              style={{
                marginBottom: "16px",
                color: "#1e293b",
                fontSize: "1.1rem",
              }}
            >
              {modoEdicion === "individual"
                ? "Editar Precio por Hectárea (Lote)"
                : "Editar Precio por Hectárea (General - Todos los lotes)"}
            </h3>
            {modoEdicion === "individual" && itemSeleccionadoEdicion && (
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#64748b",
                  marginBottom: "14px",
                }}
              >
                Lote: <strong>{itemSeleccionadoEdicion.loteNombre}</strong> |
                Campo: <strong>{itemSeleccionadoEdicion.campoNombre}</strong>
              </p>
            )}
            {modoEdicion === "general" && (
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#64748b",
                  marginBottom: "14px",
                }}
              >
                Se actualizarán{" "}
                <strong>{detallesGrupoSeleccionado.length}</strong> registro(s)
                de este grupo.
              </p>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label style={styles.label}>Nuevo Precio por Hectárea ($)</label>
              <input
                type="number"
                value={nuevoPrecioHectarea}
                onChange={(e) => setNuevoPrecioHectarea(e.target.value)}
                style={styles.input}
                placeholder="Ej. 15000"
                autoFocus
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                borderTop: "1px solid #e2e8f0",
                paddingTop: "14px",
              }}
            >
              <button
                onClick={() => setModalEditarPrecioAbierto(false)}
                style={{ ...styles.btnReset, height: "38px" }}
              >
                Cancelar
              </button>
              <button
                onClick={solicitarConfirmacionCambio}
                style={{
                  ...styles.btnEnviarResumen,
                  padding: "8px 16px",
                  fontSize: "0.9rem",
                }}
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Personalizado de Confirmación */}
      {modalConfirmacionAbierto && (
        <div style={styles.modalOverlay}>
          <div
            style={{
              ...styles.modalCard,
              maxWidth: "400px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "10px" }}>⚠️</div>
            <h3
              style={{
                color: "#1e293b",
                fontSize: "1.2rem",
                marginBottom: "10px",
              }}
            >
              ¿Estás seguro?
            </h3>
            <p
              style={{
                color: "#64748b",
                fontSize: "0.9rem",
                marginBottom: "20px",
              }}
            >
              {modoEdicion === "individual"
                ? "¿Deseas aplicar este nuevo precio por hectárea al lote seleccionado?"
                : `¿Deseas aplicar este nuevo precio por hectárea a los ${detallesGrupoSeleccionado.length} registros del grupo?`}
            </p>
            <div
              style={{ display: "flex", justifyContent: "center", gap: "12px" }}
            >
              <button
                onClick={() => setModalConfirmacionAbierto(false)}
                style={styles.btnReset}
              >
                Cancelar
              </button>
              <button
                onClick={ejecutarGuardarPrecio}
                style={{
                  ...styles.btnEnviarResumen,
                  backgroundColor: "#059669",
                  boxShadow: "0 4px 12px rgba(5, 150, 105, 0.3)",
                  padding: "8px 16px",
                  fontSize: "0.9rem",
                }}
              >
                Sí, Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Principal: Crear Resumen / PDF */}
      {modalAbierto && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <h3
              style={{
                marginBottom: "16px",
                color: "#1e293b",
                fontSize: "1.2rem",
              }}
            >
              Crear Resumen / PDF
            </h3>

            <div style={{ marginBottom: "14px" }} ref={dropdownRef}>
              <label style={styles.label}>Clientes a incluir en el PDF</label>
              <div style={styles.checkboxDropdown}>
                <button
                  type="button"
                  onClick={() =>
                    setDropdownClientesAbierto(!dropdownClientesAbierto)
                  }
                  style={styles.checkboxToggleBtn}
                >
                  <span>
                    {clientesSeleccionados.length === clientes.length
                      ? "Todos los clientes seleccionados"
                      : `${clientesSeleccionados.length} cliente(s) seleccionado(s)`}
                  </span>
                  <span>▼</span>
                </button>

                {dropdownClientesAbierto && (
                  <div style={styles.checkboxList}>
                    <label
                      style={{
                        ...styles.checkboxItem,
                        fontWeight: "bold",
                        borderBottom: "1px solid #e2e8f0",
                        paddingBottom: "6px",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={
                          clientesSeleccionados.length === clientes.length
                        }
                        onChange={seleccionarTodosClientes}
                      />
                      Seleccionar Todos
                    </label>
                    {clientesOrdenados.map((c) => (
                      <label key={c.id} style={styles.checkboxItem}>
                        <input
                          type="checkbox"
                          checked={clientesSeleccionados.includes(Number(c.id))}
                          onChange={() => toggleCliente(c.id)}
                        />
                        {c.nombre}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={styles.label}>Filtrar por Período</label>
              <select
                value={modalTemporal}
                onChange={(e) => {
                  const nuevoTipo = e.target.value;
                  setModalTemporal(nuevoTipo);
                  setModalValorFecha(
                    nuevoTipo === "mes" ? obtenerMesActual() : "",
                  );
                  setModalFechaDesde("");
                  setModalFechaHasta("");
                }}
                style={styles.select}
              >
                <option value="todos">Todo</option>
                <option value="dia">Día</option>
                <option value="semana">Semana (Desde / Hasta)</option>
                <option value="mes">Mes</option>
                <option value="anio">Año</option>
              </select>
            </div>

            {modalTemporal === "dia" && (
              <div style={{ marginBottom: "14px" }}>
                <label style={styles.label}>Día</label>
                <input
                  type="date"
                  value={modalValorFecha}
                  onChange={(e) => setModalValorFecha(e.target.value)}
                  style={styles.input}
                />
              </div>
            )}

            {modalTemporal === "semana" && (
              <div
                style={{ display: "flex", gap: "10px", marginBottom: "14px" }}
              >
                <div style={{ flex: "1" }}>
                  <label style={styles.label}>Desde</label>
                  <input
                    type="date"
                    value={modalFechaDesde}
                    onChange={(e) => setModalFechaDesde(e.target.value)}
                    style={styles.input}
                  />
                </div>
                <div style={{ flex: "1" }}>
                  <label style={styles.label}>Hasta</label>
                  <input
                    type="date"
                    value={modalFechaHasta}
                    onChange={(e) => setModalFechaHasta(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>
            )}

            {modalTemporal === "mes" && (
              <div style={{ marginBottom: "14px" }}>
                <label style={styles.label}>Mes</label>
                <input
                  type="month"
                  value={modalValorFecha}
                  onChange={(e) => setModalValorFecha(e.target.value)}
                  style={styles.input}
                />
              </div>
            )}

            {modalTemporal === "anio" && (
              <div style={{ marginBottom: "14px" }}>
                <label style={styles.label}>Año</label>
                <input
                  type="number"
                  placeholder="2026"
                  value={modalValorFecha}
                  onChange={(e) => setModalValorFecha(e.target.value)}
                  style={styles.input}
                />
              </div>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                borderTop: "1px solid #e2e8f0",
                paddingTop: "14px",
              }}
            >
              <button
                onClick={() => setModalAbierto(false)}
                style={{ ...styles.btnReset, height: "38px" }}
              >
                Cancelar
              </button>
              <button
                onClick={generarPDFResumen}
                style={{
                  ...styles.btnEnviarResumen,
                  padding: "8px 16px",
                  fontSize: "0.9rem",
                }}
              >
                Generar PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
