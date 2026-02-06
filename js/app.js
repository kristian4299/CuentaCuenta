/**
 * Cuenta Cuentas - Divisor de gastos proporcional al ingreso.
 * Flujo: personas -> nombres -> sueldos -> servicios -> resultado.
 */

(function () {
  "use strict";

  const PASOS = {
    PERSONAS: 1,
    NOMBRES: 2,
    SUELDOS: 3,
    SERVICIOS: 4,
    RESULTADO: 5,
  };

  let cantidadPersonas = 0;
  let nombres = [];
  let sueldos = [];
  let servicios = [];

  const dom = {
    pasoPersonas: document.getElementById("paso-personas"),
    pasoNombres: document.getElementById("paso-nombres"),
    pasoSueldos: document.getElementById("paso-sueldos"),
    pasoServicios: document.getElementById("paso-servicios"),
    pasoResultado: document.getElementById("paso-resultado"),
    listaNombres: document.getElementById("lista-nombres"),
    formNombres: document.getElementById("form-nombres"),
    listaSueldos: document.getElementById("lista-sueldos"),
    formSueldos: document.getElementById("form-sueldos"),
    formServicios: document.getElementById("form-servicios"),
    nombreServicio: document.getElementById("nombre-servicio"),
    precioServicio: document.getElementById("precio-servicio"),
    listaServicios: document.getElementById("lista-servicios"),
    btnListadoTerminado: document.getElementById("btn-listado-terminado"),
    resumenTotal: document.getElementById("resumen-total"),
    listaResultados: document.getElementById("lista-resultados"),
    btnEmpezarOtra: document.getElementById("btn-empezar-otra"),
  };

  const todasLasSecciones = [
    dom.pasoPersonas,
    dom.pasoNombres,
    dom.pasoSueldos,
    dom.pasoServicios,
    dom.pasoResultado,
  ];

  function mostrarPaso(paso) {
    todasLasSecciones.forEach(function (el) {
      el.classList.remove("paso-activo");
    });
    const seccion =
      paso === PASOS.PERSONAS
        ? dom.pasoPersonas
        : paso === PASOS.NOMBRES
          ? dom.pasoNombres
          : paso === PASOS.SUELDOS
            ? dom.pasoSueldos
            : paso === PASOS.SERVICIOS
              ? dom.pasoServicios
              : dom.pasoResultado;
    if (seccion) seccion.classList.add("paso-activo");
  }

  function formatearMoneda(num) {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  }

  function nombreMostrar(i) {
    const n = nombres[i];
    return n && n.trim() ? n.trim() : "Persona " + (i + 1);
  }

  function renderNombres() {
    dom.listaNombres.innerHTML = "";
    for (let i = 0; i < cantidadPersonas; i++) {
      const div = document.createElement("div");
      div.className = "input-grupo";
      const label = document.createElement("label");
      label.htmlFor = "nombre-" + i;
      label.textContent = "Persona " + (i + 1);
      const input = document.createElement("input");
      input.type = "text";
      input.id = "nombre-" + i;
      input.placeholder = "Nombre";
      input.autocomplete = "off";
      div.appendChild(label);
      div.appendChild(input);
      dom.listaNombres.appendChild(div);
    }
  }

  function leerNombres() {
    const vals = [];
    for (let i = 0; i < cantidadPersonas; i++) {
      const input = document.getElementById("nombre-" + i);
      if (!input) continue;
      vals.push((input.value || "").trim());
    }
    return vals;
  }

  function renderSueldos() {
    dom.listaSueldos.innerHTML = "";
    for (let i = 0; i < cantidadPersonas; i++) {
      const div = document.createElement("div");
      div.className = "input-grupo";
      const label = document.createElement("label");
      label.htmlFor = "sueldo-" + i;
      label.textContent = nombreMostrar(i);
      const input = document.createElement("input");
      input.type = "number";
      input.id = "sueldo-" + i;
      input.placeholder = "0";
      input.min = "0";
      input.step = "0.01";
      input.inputMode = "decimal";
      input.required = true;
      div.appendChild(label);
      div.appendChild(input);
      dom.listaSueldos.appendChild(div);
    }
  }

  function leerSueldos() {
    const valores = [];
    for (let i = 0; i < cantidadPersonas; i++) {
      const input = document.getElementById("sueldo-" + i);
      if (!input) continue;
      const valor = parseFloat(input.value.replace(",", ".")) || 0;
      valores.push(Math.max(0, valor));
    }
    return valores;
  }

  function agregarServicio(nombre, precio) {
    const precioNum = parseFloat(String(precio).replace(",", ".")) || 0;
    if (!nombre.trim() || precioNum <= 0) return;
    servicios.push({ nombre: nombre.trim(), precio: precioNum });
    dom.nombreServicio.value = "";
    dom.precioServicio.value = "";
    dom.nombreServicio.focus();
    renderListaServicios();
  }

  function renderListaServicios() {
    dom.listaServicios.innerHTML = "";
    servicios.forEach(function (s) {
      const li = document.createElement("li");
      li.className = "item-servicio";
      const spanNombre = document.createElement("span");
      spanNombre.className = "item-servicio-nombre";
      spanNombre.textContent = s.nombre;
      const spanPrecio = document.createElement("span");
      spanPrecio.className = "item-servicio-precio";
      spanPrecio.textContent = formatearMoneda(s.precio);
      li.appendChild(spanNombre);
      li.appendChild(spanPrecio);
      dom.listaServicios.appendChild(li);
    });
  }

  function calcularResultado() {
    const totalGastos = servicios.reduce(function (sum, s) {
      return sum + s.precio;
    }, 0);
    const totalIngresos = sueldos.reduce(function (sum, s) {
      return sum + s;
    }, 0);

    if (totalIngresos <= 0) {
      dom.resumenTotal.innerHTML =
        '<span class="resumen-total-numero">' +
        formatearMoneda(0) +
        '</span><p class="resumen-total-texto">Total a repartir (ingresá sueldos mayores a 0)</p>';
      dom.listaResultados.innerHTML = "";
      return;
    }

    dom.resumenTotal.innerHTML =
      '<span class="resumen-total-numero">' +
      formatearMoneda(totalGastos) +
      '</span><p class="resumen-total-texto">Total en gastos</p>';

    dom.listaResultados.innerHTML = "";
    for (let i = 0; i < sueldos.length; i++) {
      const proporcion = sueldos[i] / totalIngresos;
      const aPagar = totalGastos * proporcion;
      const li = document.createElement("li");
      li.className = "item-resultado";
      const spanNombre = document.createElement("span");
      spanNombre.className = "item-resultado-nombre";
      spanNombre.textContent = nombreMostrar(i);
      const spanMonto = document.createElement("span");
      spanMonto.className = "item-resultado-monto";
      spanMonto.textContent = formatearMoneda(aPagar);
      li.appendChild(spanNombre);
      li.appendChild(spanMonto);
      dom.listaResultados.appendChild(li);
    }
  }

  document.querySelectorAll(".btn-opcion").forEach(function (btn) {
    btn.addEventListener("click", function () {
      cantidadPersonas = parseInt(btn.getAttribute("data-personas"), 10);
      nombres = [];
      sueldos = [];
      servicios = [];
      renderNombres();
      mostrarPaso(PASOS.NOMBRES);
    });
  });

  dom.formNombres.addEventListener("submit", function (e) {
    e.preventDefault();
    nombres = leerNombres();
    renderSueldos();
    mostrarPaso(PASOS.SUELDOS);
  });

  dom.formSueldos.addEventListener("submit", function (e) {
    e.preventDefault();
    sueldos = leerSueldos();
    mostrarPaso(PASOS.SERVICIOS);
    renderListaServicios();
  });

  dom.formServicios.addEventListener("submit", function (e) {
    e.preventDefault();
    agregarServicio(dom.nombreServicio.value, dom.precioServicio.value);
  });

  dom.btnListadoTerminado.addEventListener("click", function () {
    if (servicios.length === 0) return;
    calcularResultado();
    mostrarPaso(PASOS.RESULTADO);
  });

  dom.btnEmpezarOtra.addEventListener("click", function () {
    cantidadPersonas = 0;
    nombres = [];
    sueldos = [];
    servicios = [];
    mostrarPaso(PASOS.PERSONAS);
  });

  document.getElementById("btn-volver-nombres").addEventListener("click", function () {
    mostrarPaso(PASOS.PERSONAS);
  });

  document.getElementById("btn-volver-sueldos").addEventListener("click", function () {
    mostrarPaso(PASOS.NOMBRES);
  });

  document.getElementById("btn-volver-servicios").addEventListener("click", function () {
    mostrarPaso(PASOS.SUELDOS);
  });

  document.getElementById("btn-volver-resultado").addEventListener("click", function () {
    mostrarPaso(PASOS.SERVICIOS);
  });
})();
