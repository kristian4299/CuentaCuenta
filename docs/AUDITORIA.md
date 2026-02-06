# Auditoría del proyecto Cuenta Cuentas

Documento de auditoría: propósito, problema que resuelve, alcance y análisis de fortalezas y debilidades.

---

## 1. Para qué sirve el proyecto

**Cuenta Cuentas** es una aplicación web de una sola página que permite:

- Definir **cuántas personas** dividen gastos (1 a 4).
- Asignar **nombres** a cada persona.
- Ingresar el **sueldo** de cada una.
- Cargar una **lista de servicios/gastos** (nombre y precio total).
- Obtener **cuánto debe aportar cada uno** de forma **proporcional al ingreso**, no a partes iguales.

Está pensada para **viviendas compartidas** (por ejemplo con familia o roommates) que necesitan repartir facturas (luz, gas, alquiler, etc.) de forma justa cuando los ingresos son distintos.

---

## 2. Por qué se inventó (problema que resuelve)

### Problema principal

Cuando varias personas comparten gastos fijos (alquiler, servicios, expensas), suele usarse **reparto 50/50** o **en partes iguales**. Eso es **injusto** si los ingresos son muy distintos:

- Una persona gana 100 y otra 50.
- Si reparten 60 de gastos a la mitad, cada uno pone 30.
- Para quien gana 50, 30 es el **60% de su ingreso**.
- Para quien gana 100, 30 es el **30% de su ingreso**.

El proyecto existe para **evitar ese reparto igualitario** y reemplazarlo por un reparto **proporcional al sueldo**: quien más gana, más aporta en términos absolutos; en términos relativos (porcentaje del ingreso) todos aportan lo mismo.

### Problemas secundarios que aborda

- **Falta de claridad:** “¿Cuánto me toca a mí?” — La app da un número concreto por persona.
- **Momentos de pago:** Al inicio del mes hay que decidir quién paga qué; tener el monto por persona facilita organizarse.
- **Simplicidad:** No requiere planillas ni fórmulas; el flujo guiado (personas → nombres → sueldos → servicios → resultado) reduce errores de cálculo.

---

## 3. Alcance actual

| Incluido | No incluido |
|----------|--------------|
| 1 a 4 personas | Más de 4 personas |
| Nombres opcionales | Guardado entre sesiones |
| División proporcional por ingreso | Historial de cuentas o meses |
| Lista de servicios con precio total | Desglose por servicio por persona |
| Navegación “Volver atrás” | Exportar o imprimir resultado |
| Una sola sesión (todo en memoria) | Backend, base de datos, usuarios |
| Moneda ARS (formato Argentina) | Otras monedas configurables |

---

## 4. Stack y arquitectura

- **Frontend:** HTML5, CSS3, JavaScript vanilla (sin frameworks).
- **Estilos:** Un archivo CSS (variables, clamp, sin estilos inline).
- **Estado:** Solo en memoria (variables en `app.js`); al recargar la página se pierde todo.
- **Despliegue:** Estático; basta con abrir `index.html` o servir la carpeta por cualquier servidor web.
- **Dependencias externas:** Solo Google Fonts (Outfit, DM Sans).

---

## 5. Fortalezas

- **Propósito claro:** Resuelve un solo problema (reparto proporcional) de forma directa.
- **Sin instalación:** Funciona en el navegador; no hay backend ni registro.
- **Fórmula correcta:** La proporción `(sueldo_i / total_sueldos) * total_gastos` asegura que la suma de lo que pone cada uno iguale el total de gastos.
- **UX guiada:** Pasos ordenados y botón “Volver atrás” en cada paso con anterior.
- **Código acotado:** Un HTML, un CSS, un JS; fácil de leer y modificar.
- **Responsive:** Uso de `clamp()` y estructura que se adapta a pantallas chicas.
- **Accesibilidad básica:** Labels en inputs, botones con texto, `focus-visible` en estilos.

---

## 6. Debilidades y riesgos

| Área | Situación | Riesgo |
|------|-----------|--------|
| **Persistencia** | Nada se guarda; todo se pierde al cerrar o recargar. | El usuario debe anotar o capturar el resultado si lo necesita después. |
| **Validación** | Sueldos y precios se normalizan (ej. negativos → 0) pero no hay mensajes de error explícitos. | Valores raros o vacíos pueden dar resultados confusos (ej. todo 0). |
| **Un solo cálculo** | No hay historial ni “mes anterior”; cada uso es desde cero. | No sirve como registro histórico de quién pagó qué. |
| **Límite de 4 personas** | Hardcodeado en HTML y lógica. | Quien necesite 5+ personas no puede usar la app sin cambiar código. |
| **Moneda** | ARS fija en `Intl.NumberFormat`. | Usuarios en otros países ven símbolo $ y “ARS” aunque usen otra moneda. |
| **Seguridad/privacidad** | Los datos no salen del navegador. | No hay riesgo de fuga en servidor; el único “riesgo” es quien use una PC compartida y deje la pestaña abierta. |
| **Testing** | No hay tests automatizados. | Cambios en la fórmula o en el flujo pueden introducir errores sin detectarlos. |
| **Documentación** | Solo este documento y comentarios en código. | Mantenimiento futuro depende de quien conozca el contexto. |

---

## 7. Resumen ejecutivo

- **Para qué sirve:** Calcular cuánto debe poner cada persona en gastos compartidos, en proporción a su sueldo.
- **Por qué se inventó:** Porque repartir a medias cuando los ingresos son distintos es injusto; la app aplica un reparto proporcional y da un número claro por persona.
- **Estado:** Aplicación estática, funcional para 1–4 personas, una sesión, sin persistencia. Adecuada para uso personal o en hogar compartido.
- **Principales limitaciones:** No guarda datos, máximo 4 personas, una moneda (ARS), sin historial ni exportación.

Si se quisiera evolucionar el producto, los siguientes pasos más útiles serían: persistencia local (localStorage) o exportar resultado (texto/PDF), y opcionalmente permitir más de 4 personas y moneda configurable.
