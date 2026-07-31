'use strict';

const INITIAL_PRODUCTS = [
  { id: 1, sku: 'BEB-001', name: 'Agua mineral 600 ml', category: 'Bebidas', stock: 186, minStock: 80, price: 2800, movement: 24 },
  { id: 2, sku: 'ASE-014', name: 'Detergente líquido 1 L', category: 'Aseo', stock: 42, minStock: 50, price: 13800, movement: -8 },
  { id: 3, sku: 'ALI-103', name: 'Arroz premium 1 kg', category: 'Alimentos', stock: 73, minStock: 60, price: 6100, movement: 12 },
  { id: 4, sku: 'BEB-022', name: 'Jugo tropical 1 L', category: 'Bebidas', stock: 29, minStock: 45, price: 7200, movement: -14 },
  { id: 5, sku: 'SNK-040', name: 'Galletas surtidas x12', category: 'Snacks', stock: 118, minStock: 40, price: 11600, movement: 31 },
  { id: 6, sku: 'ASE-028', name: 'Papel higiénico x12', category: 'Aseo', stock: 8, minStock: 30, price: 29400, movement: -21 },
  { id: 7, sku: 'ALI-088', name: 'Aceite vegetal 900 ml', category: 'Alimentos', stock: 91, minStock: 55, price: 12900, movement: 7 },
  { id: 8, sku: 'SNK-072', name: 'Papas clásicas 150 g', category: 'Snacks', stock: 64, minStock: 35, price: 7400, movement: 18 },
];

const INITIAL_ORDERS = [
  { id: 'PV-1048', client: 'Supermercado El Prado', city: 'Cali', value: 2860000, status: 'En ruta', date: '2026-07-31', items: 18 },
  { id: 'PV-1047', client: 'Tienda La 14 Norte', city: 'Palmira', value: 1385000, status: 'Preparando', date: '2026-07-31', items: 11 },
  { id: 'PV-1046', client: 'Minimercado San Fernando', city: 'Cali', value: 942000, status: 'Confirmado', date: '2026-07-30', items: 8 },
  { id: 'PV-1045', client: 'Distribuciones J&M', city: 'Jamundí', value: 4220000, status: 'Entregado', date: '2026-07-30', items: 24 },
  { id: 'PV-1044', client: 'Autoservicio Versalles', city: 'Yumbo', value: 1750000, status: 'Entregado', date: '2026-07-29', items: 14 },
  { id: 'PV-1043', client: 'Mercar La Flora', city: 'Cali', value: 2180000, status: 'Entregado', date: '2026-07-29', items: 17 },
];

const CLIENTS = [
  { id: 1, name: 'Supermercado El Prado', city: 'Cali', segment: 'Mayorista', sales: 18400000, orders: 17, contact: 'Laura Méndez', health: 96 },
  { id: 2, name: 'Distribuciones J&M', city: 'Jamundí', segment: 'Distribuidor', sales: 14200000, orders: 12, contact: 'Carlos Jiménez', health: 91 },
  { id: 3, name: 'Mercar La Flora', city: 'Cali', segment: 'Retail', sales: 10900000, orders: 14, contact: 'Daniela Rojas', health: 87 },
  { id: 4, name: 'Autoservicio Versalles', city: 'Yumbo', segment: 'Retail', sales: 8250000, orders: 9, contact: 'Miguel Torres', health: 82 },
  { id: 5, name: 'Tienda La 14 Norte', city: 'Palmira', segment: 'Retail', sales: 6800000, orders: 11, contact: 'Sandra García', health: 78 },
  { id: 6, name: 'Minimercado San Fernando', city: 'Cali', segment: 'Retail', sales: 5900000, orders: 8, contact: 'Julián Paz', health: 74 },
];

const WEEKLY_SALES = [
  { day: 'Lun', value: 6.2 }, { day: 'Mar', value: 7.8 }, { day: 'Mié', value: 6.9 },
  { day: 'Jue', value: 9.4 }, { day: 'Vie', value: 11.2 }, { day: 'Sáb', value: 8.6 }, { day: 'Dom', value: 7.1 },
];

const CATEGORY_SALES = [
  { name: 'Bebidas', value: 36 }, { name: 'Alimentos', value: 29 },
  { name: 'Aseo', value: 21 }, { name: 'Snacks', value: 14 },
];

const ACTIVITY = [
  { type: 'order', icon: '↗', title: 'Pedido PV-1048 despachado', detail: 'Ruta Cali Norte · hace 12 min' },
  { type: 'stock', icon: '!', title: 'Inventario bajo en Papel higiénico', detail: '8 unidades disponibles · hace 28 min' },
  { type: 'client', icon: '+', title: 'Nuevo cliente prospecto registrado', detail: 'Mercado Central del Valle · hace 1 h' },
  { type: 'payment', icon: '$', title: 'Pago conciliado', detail: 'Factura FV-8821 · $1.750.000 · hace 2 h' },
];

const STATUS_ORDER = ['Confirmado', 'Preparando', 'En ruta', 'Entregado'];
const TITLES = { dashboard: 'Resumen', inventory: 'Inventario', orders: 'Pedidos', clients: 'Clientes', analytics: 'Analítica' };

const state = {
  view: 'dashboard',
  products: readStorage('distribuflow-products', INITIAL_PRODUCTS),
  orders: readStorage('distribuflow-orders', INITIAL_ORDERS),
  theme: readStorage('distribuflow-theme', 'dark'),
  inventoryQuery: '', inventoryCategory: 'Todos',
  ordersQuery: '', ordersStatus: 'Todos', clientsQuery: '',
};

const root = document.getElementById('view-root');
const title = document.getElementById('view-title');
const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');
const modal = document.getElementById('order-modal');
const toast = document.getElementById('toast');
let toastTimer;

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function readStorage(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : clone(fallback); }
  catch { return clone(fallback); }
}
function writeStorage(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* La demo continúa aunque el navegador bloquee el almacenamiento. */ } }
function money(value) { return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value); }
function compactMoney(value) { return new Intl.NumberFormat('es-CO', { notation: 'compact', style: 'currency', currency: 'COP', maximumFractionDigits: 1 }).format(value); }
function dateLabel(value) { return new Intl.DateTimeFormat('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${value}T12:00:00`)); }
function safe(value) { return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }
function statusClass(status) { return `status--${status.toLowerCase().replaceAll(' ', '-')}`; }

function showToast(message) {
  clearTimeout(toastTimer);
  document.getElementById('toast-message').textContent = message;
  toast.classList.add('toast--visible');
  toastTimer = setTimeout(() => toast.classList.remove('toast--visible'), 2600);
}

function setView(view) {
  state.view = view;
  title.textContent = TITLES[view];
  document.querySelectorAll('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === view));
  closeSidebar();
  render();
}

function metricCard(label, value, change, detail, icon, tone = 'primary') {
  const positive = change >= 0;
  return `<article class="metric-card"><div class="metric-icon metric-icon--${tone}">${icon}</div><div class="metric-copy"><span>${label}</span><strong>${value}</strong><div class="metric-footer"><span class="${positive ? 'trend-positive' : 'trend-negative'}">${positive ? '↗' : '↘'} ${Math.abs(change)}%</span><span>${detail}</span></div></div></article>`;
}

function salesChart() {
  const max = Math.max(...WEEKLY_SALES.map(item => item.value));
  return `<div class="sales-chart" role="img" aria-label="Ventas de la última semana">${WEEKLY_SALES.map((item, index) => `<div class="bar-column"><span class="bar-value">$${item.value}M</span><div class="bar-track"><div class="bar-fill ${index === 4 ? 'bar-fill--highlight' : ''}" style="height:${Math.max(18, item.value / max * 100)}%"></div></div><span class="bar-label">${item.day}</span></div>`).join('')}</div>`;
}

function renderDashboard() {
  const totalSales = state.orders.reduce((sum, order) => sum + order.value, 0);
  const lowStock = state.products.filter(item => item.stock <= item.minStock).length;
  const inProgress = state.orders.filter(order => !['Entregado', 'Cancelado'].includes(order.status)).length;
  return `<div class="view-stack">
    <section class="welcome-banner"><div><span class="eyebrow">VIERNES, 31 DE JULIO</span><h2>La operación está bajo control.</h2><p>Revisa ventas, disponibilidad y entregas desde un solo lugar.</p></div><div class="banner-signal"><span>Estado operativo</span><strong><i></i>96% saludable</strong></div></section>
    <section class="metrics-grid">
      ${metricCard('Ventas registradas', compactMoney(totalSales), 12.4, 'vs. semana anterior', '$')}
      ${metricCard('Pedidos activos', inProgress, 8.1, '3 requieren despacho', '▣', 'blue')}
      ${metricCard('Alertas de stock', lowStock, -6.2, 'productos por reponer', '!', 'amber')}
      ${metricCard('Clientes activos', '126', 4.7, '8 nuevos este mes', '◎', 'purple')}
    </section>
    <section class="dashboard-grid dashboard-grid--main">
      <article class="panel sales-panel"><div class="panel-heading"><div><span>RENDIMIENTO</span><h3>Ventas de la semana</h3></div><div class="chart-total"><strong>$57,2 M</strong><span>+12,4%</span></div></div>${salesChart()}</article>
      <article class="panel"><div class="panel-heading"><div><span>PORTAFOLIO</span><h3>Ventas por categoría</h3></div></div><div class="category-list">${CATEGORY_SALES.map((item, i) => `<div class="category-row"><div class="category-label"><i class="category-dot category-dot--${i + 1}"></i><span>${item.name}</span></div><div class="category-progress"><span style="width:${item.value}%"></span></div><strong>${item.value}%</strong></div>`).join('')}</div><button class="text-button" data-go="analytics">Ver análisis completo →</button></article>
    </section>
    <section class="dashboard-grid dashboard-grid--bottom">
      <article class="panel"><div class="panel-heading"><div><span>ÚLTIMOS MOVIMIENTOS</span><h3>Actividad reciente</h3></div><button class="text-button">Ver todo</button></div><div class="activity-list">${ACTIVITY.map(item => `<div class="activity-row"><div class="activity-icon activity-icon--${item.type}">${item.icon}</div><div><strong>${item.title}</strong><span>${item.detail}</span></div></div>`).join('')}</div></article>
      <article class="panel orders-preview"><div class="panel-heading"><div><span>DESPACHOS</span><h3>Pedidos recientes</h3></div><button class="text-button" data-go="orders">Gestionar</button></div><div class="mini-order-list">${state.orders.slice(0, 4).map(order => `<div class="mini-order"><div><strong>${safe(order.id)}</strong><span>${safe(order.client)}</span></div><div class="mini-order-value"><strong>${money(order.value)}</strong><span class="status ${statusClass(order.status)}">${safe(order.status)}</span></div></div>`).join('')}</div></article>
    </section>
  </div>`;
}

function inventoryState(product) {
  const ratio = product.stock / product.minStock;
  return ratio < .5 ? 'Crítico' : ratio < 1 ? 'Bajo' : 'Disponible';
}

function renderInventory() {
  const categories = ['Todos', ...new Set(state.products.map(product => product.category))];
  const visible = state.products.filter(product => {
    const matchQuery = `${product.name} ${product.sku}`.toLowerCase().includes(state.inventoryQuery.toLowerCase());
    return matchQuery && (state.inventoryCategory === 'Todos' || product.category === state.inventoryCategory);
  });
  return `<div class="view-stack">
    <section class="section-intro"><div><span class="eyebrow">CONTROL DE EXISTENCIAS</span><h2>Inventario</h2><p>Consulta disponibilidad, detecta riesgos y simula reposiciones.</p></div><button class="secondary-button" data-action="export-inventory">⇩ Exportar CSV</button></section>
    <section class="inventory-summary"><div><span>Productos activos</span><strong>${state.products.length}</strong></div><div><span>Unidades disponibles</span><strong>${state.products.reduce((sum, item) => sum + item.stock, 0)}</strong></div><div><span>Valor estimado</span><strong>${money(state.products.reduce((sum, item) => sum + item.stock * item.price, 0))}</strong></div><div><span>Reposición urgente</span><strong>${state.products.filter(item => item.stock < item.minStock * .5).length}</strong></div></section>
    <section class="panel table-panel"><div class="table-toolbar"><label class="table-search"><span>⌕</span><input id="inventory-query" value="${safe(state.inventoryQuery)}" placeholder="Buscar por producto o SKU" /></label><label class="select-control"><span>≡</span><select id="inventory-category">${categories.map(category => `<option ${category === state.inventoryCategory ? 'selected' : ''}>${category}</option>`).join('')}</select></label></div><div class="table-scroll"><table><thead><tr><th>Producto</th><th>Categoría</th><th>Disponibilidad</th><th>Movimiento</th><th>Precio</th><th></th></tr></thead><tbody>${visible.map(product => { const ratio = product.stock / product.minStock; const productState = inventoryState(product); return `<tr><td><div class="product-cell"><div class="product-thumbnail">${safe(product.name.slice(0, 2).toUpperCase())}</div><div><strong>${safe(product.name)}</strong><span>${safe(product.sku)}</span></div></div></td><td><span class="soft-badge">${safe(product.category)}</span></td><td><div class="stock-cell"><div><strong>${product.stock} und.</strong><span class="stock-state stock-state--${productState.toLowerCase()}">${productState}</span></div><div class="stock-track"><span style="width:${Math.min(100, ratio * 70)}%"></span></div><small>Mínimo: ${product.minStock}</small></div></td><td><span class="${product.movement >= 0 ? 'movement-positive' : 'movement-negative'}">${product.movement >= 0 ? '↑' : '↓'} ${Math.abs(product.movement)}%</span></td><td><strong>${money(product.price)}</strong></td><td><button class="small-button" data-restock="${product.id}">＋ Reponer</button></td></tr>`; }).join('')}</tbody></table>${visible.length ? '' : '<div class="empty-state">No se encontraron productos con esos filtros.</div>'}</div></section>
  </div>`;
}

function renderOrders() {
  const visible = state.orders.filter(order => {
    const matchQuery = `${order.id} ${order.client} ${order.city}`.toLowerCase().includes(state.ordersQuery.toLowerCase());
    return matchQuery && (state.ordersStatus === 'Todos' || order.status === state.ordersStatus);
  });
  return `<div class="view-stack">
    <section class="section-intro"><div><span class="eyebrow">FLUJO COMERCIAL</span><h2>Pedidos</h2><p>Haz seguimiento desde la confirmación hasta la entrega.</p></div><button class="secondary-button" data-action="export-orders">⇩ Exportar</button></section>
    <section class="order-pipeline">${STATUS_ORDER.map(status => `<div><span>${status}</span><strong>${state.orders.filter(order => order.status === status).length}</strong><i></i></div>`).join('')}</section>
    <section class="panel table-panel"><div class="table-toolbar"><label class="table-search"><span>⌕</span><input id="orders-query" value="${safe(state.ordersQuery)}" placeholder="Buscar pedido, cliente o ciudad" /></label><label class="select-control"><span>≡</span><select id="orders-status"><option>Todos</option>${STATUS_ORDER.map(status => `<option ${status === state.ordersStatus ? 'selected' : ''}>${status}</option>`).join('')}</select></label></div><div class="orders-list">${visible.map(order => `<article class="order-card"><div class="order-icon">▣</div><div class="order-main"><div class="order-title"><strong>${safe(order.id)}</strong><span class="status ${statusClass(order.status)}">${safe(order.status)}</span></div><h3>${safe(order.client)}</h3><div class="order-meta"><span>⌖ ${safe(order.city)}</span><span>${order.items} referencias</span><span>${dateLabel(order.date)}</span></div></div><div class="order-amount"><span>Total</span><strong>${money(order.value)}</strong></div><button class="advance-button" data-advance="${safe(order.id)}" ${order.status === 'Entregado' ? 'disabled' : ''}>${order.status === 'Entregado' ? '✓ Completado' : '› Avanzar'}</button></article>`).join('')}${visible.length ? '' : '<div class="empty-state">No se encontraron pedidos con esos filtros.</div>'}</div></section>
  </div>`;
}

function renderClients() {
  const visible = CLIENTS.filter(client => `${client.name} ${client.city} ${client.contact}`.toLowerCase().includes(state.clientsQuery.toLowerCase()));
  return `<div class="view-stack">
    <section class="section-intro"><div><span class="eyebrow">RELACIONES COMERCIALES</span><h2>Clientes</h2><p>Una vista comercial para priorizar cuentas y oportunidades.</p></div></section>
    <section class="client-toolbar panel"><label class="table-search"><span>⌕</span><input id="clients-query" value="${safe(state.clientsQuery)}" placeholder="Buscar cliente, ciudad o contacto" /></label><div class="client-summary"><span><strong>126</strong> activos</span><span><strong>18</strong> prospectos</span><span><strong>92%</strong> retención</span></div></section>
    <section class="clients-grid">${visible.map((client, index) => `<article class="client-card"><div class="client-card-top"><div class="client-logo client-logo--${index % 4 + 1}">▰</div><span class="soft-badge">${safe(client.segment)}</span></div><h3>${safe(client.name)}</h3><p>⌖ ${safe(client.city)}</p><div class="client-metrics"><div><span>Ventas acumuladas</span><strong>${compactMoney(client.sales)}</strong></div><div><span>Pedidos</span><strong>${client.orders}</strong></div></div><div class="health-row"><span>Salud comercial</span><div><i><b style="width:${client.health}%"></b></i><strong>${client.health}%</strong></div></div><div class="client-contact"><div class="avatar avatar--small">${client.contact.split(' ').map(part => part[0]).join('').slice(0, 2)}</div><div><strong>${safe(client.contact)}</strong><span>Contacto principal</span></div><button class="icon-button" aria-label="Contactar">✉</button></div></article>`).join('')}</section>
    <section class="insight-strip"><span class="insight-icon">★</span><div><strong>Oportunidad detectada</strong><span>Los clientes de Cali compran 18% más en Bebidas durante la última semana del mes.</span></div><button class="text-button">Crear campaña</button></section>
  </div>`;
}

function renderAnalytics() {
  return `<div class="view-stack">
    <section class="section-intro"><div><span class="eyebrow">INTELIGENCIA OPERATIVA</span><h2>Analítica</h2><p>Indicadores simulados para tomar decisiones comerciales con rapidez.</p></div><span class="live-badge"><i></i>Datos actualizados</span></section>
    <section class="analytics-kpis"><div class="analytics-kpi"><span class="kpi-icon">$</span><div><span>Ticket promedio</span><strong>$2,04 M</strong><small>↗ 8,7%</small></div></div><div class="analytics-kpi"><span class="kpi-icon">◎</span><div><span>Cumplimiento meta</span><strong>84%</strong><small>↗ 5,2%</small></div></div><div class="analytics-kpi"><span class="kpi-icon">◷</span><div><span>Tiempo de despacho</span><strong>3,6 h</strong><small>−42 min</small></div></div><div class="analytics-kpi"><span class="kpi-icon">▦</span><div><span>Rotación inventario</span><strong>5,2x</strong><small>↗ 0,4x</small></div></div></section>
    <section class="analytics-layout"><article class="panel analytics-main"><div class="panel-heading"><div><span>VENTAS DIARIAS</span><h3>Comparativo semanal</h3></div><span class="soft-badge">Últimos 7 días</span></div><div class="line-chart"><svg viewBox="0 0 700 260" preserveAspectRatio="none" role="img" aria-label="Tendencia semanal de ventas"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs><g class="grid-lines"><line x1="0" y1="50" x2="700" y2="50"/><line x1="0" y1="110" x2="700" y2="110"/><line x1="0" y1="170" x2="700" y2="170"/><line x1="0" y1="230" x2="700" y2="230"/></g><path class="area-path" d="M0,190 C70,180 80,135 120,145 S200,185 240,165 S310,80 360,95 S430,125 480,70 S560,35 600,88 S655,120 700,95 L700,260 L0,260 Z"/><path class="line-path" d="M0,190 C70,180 80,135 120,145 S200,185 240,165 S310,80 360,95 S430,125 480,70 S560,35 600,88 S655,120 700,95"/></svg><div class="line-labels">${WEEKLY_SALES.map(item => `<span>${item.day}</span>`).join('')}</div></div></article><article class="panel"><div class="panel-heading"><div><span>CONTRIBUCIÓN</span><h3>Categorías</h3></div></div><div class="donut-wrap"><div class="donut"><div><strong>57,2M</strong><span>Total ventas</span></div></div><div class="donut-legend">${CATEGORY_SALES.map((item, i) => `<div><i class="category-dot category-dot--${i + 1}"></i><span>${item.name}</span><strong>${item.value}%</strong></div>`).join('')}</div></div></article></section>
    <section class="panel insight-table"><div class="panel-heading"><div><span>RECOMENDACIONES</span><h3>Acciones sugeridas</h3></div></div><div class="recommendations"><div><span class="recommendation-number">01</span><div><strong>Reponer productos de aseo</strong><p>Dos referencias están por debajo del 50% de su mínimo operativo.</p></div><button class="small-button" data-go="inventory">Revisar</button></div><div><span class="recommendation-number">02</span><div><strong>Priorizar ruta Cali Norte</strong><p>Concentra el 38% del valor pendiente de entrega de hoy.</p></div><button class="small-button" data-go="orders">Planificar</button></div><div><span class="recommendation-number">03</span><div><strong>Activar recompra de clientes</strong><p>Seis cuentas cumplen más de 21 días sin un nuevo pedido.</p></div><button class="small-button" data-go="clients">Segmentar</button></div></div></section>
  </div>`;
}

function render() {
  const renders = { dashboard: renderDashboard, inventory: renderInventory, orders: renderOrders, clients: renderClients, analytics: renderAnalytics };
  root.innerHTML = renders[state.view]();
  bindViewEvents();
}

function bindViewEvents() {
  root.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => setView(button.dataset.go)));
  root.querySelectorAll('[data-restock]').forEach(button => button.addEventListener('click', () => {
    const id = Number(button.dataset.restock);
    state.products = state.products.map(product => product.id === id ? { ...product, stock: product.stock + 50, movement: 50 } : product);
    writeStorage('distribuflow-products', state.products); render(); showToast('Se agregaron 50 unidades al inventario.');
  }));
  root.querySelectorAll('[data-advance]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.advance;
    state.orders = state.orders.map(order => { if (order.id !== id) return order; const index = STATUS_ORDER.indexOf(order.status); return { ...order, status: STATUS_ORDER[Math.min(index + 1, STATUS_ORDER.length - 1)] }; });
    writeStorage('distribuflow-orders', state.orders); render(); showToast('El estado del pedido fue actualizado.');
  }));
  root.querySelector('[data-action="export-inventory"]')?.addEventListener('click', exportInventory);
  root.querySelector('[data-action="export-orders"]')?.addEventListener('click', exportOrders);
  root.querySelector('#inventory-query')?.addEventListener('input', event => { state.inventoryQuery = event.target.value; render(); requestAnimationFrame(() => { const input = root.querySelector('#inventory-query'); input?.focus(); input?.setSelectionRange(input.value.length, input.value.length); }); });
  root.querySelector('#inventory-category')?.addEventListener('change', event => { state.inventoryCategory = event.target.value; render(); });
  root.querySelector('#orders-query')?.addEventListener('input', event => { state.ordersQuery = event.target.value; render(); requestAnimationFrame(() => { const input = root.querySelector('#orders-query'); input?.focus(); input?.setSelectionRange(input.value.length, input.value.length); }); });
  root.querySelector('#orders-status')?.addEventListener('change', event => { state.ordersStatus = event.target.value; render(); });
  root.querySelector('#clients-query')?.addEventListener('input', event => { state.clientsQuery = event.target.value; render(); requestAnimationFrame(() => { const input = root.querySelector('#clients-query'); input?.focus(); input?.setSelectionRange(input.value.length, input.value.length); }); });
}

function downloadCsv(filename, rows) {
  const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = filename; link.click(); URL.revokeObjectURL(url);
}
function exportInventory() { downloadCsv('inventario-distribuflow.csv', [['SKU','Producto','Categoría','Stock','Stock mínimo','Precio'], ...state.products.map(p => [p.sku,p.name,p.category,p.stock,p.minStock,p.price])]); showToast('Inventario exportado en formato CSV.'); }
function exportOrders() { downloadCsv('pedidos-distribuflow.csv', [['Pedido','Cliente','Ciudad','Valor','Estado','Fecha'], ...state.orders.map(o => [o.id,o.client,o.city,o.value,o.status,o.date])]); showToast('Pedidos exportados en formato CSV.'); }

function openSidebar() { sidebar.classList.add('sidebar--open'); sidebarBackdrop.classList.add('sidebar-backdrop--visible'); }
function closeSidebar() { sidebar.classList.remove('sidebar--open'); sidebarBackdrop.classList.remove('sidebar-backdrop--visible'); }
function openModal() { modal.classList.remove('hidden'); document.getElementById('order-client').focus(); }
function closeModal() { modal.classList.add('hidden'); }

function configureModal() {
  const clientSelect = document.getElementById('order-client');
  clientSelect.innerHTML = CLIENTS.map(client => `<option value="${safe(client.name)}">${safe(client.name)}</option>`).join('');
  document.getElementById('order-city').value = CLIENTS[0].city;
  clientSelect.addEventListener('change', event => { const client = CLIENTS.find(item => item.name === event.target.value); document.getElementById('order-city').value = client?.city || ''; });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.getElementById('theme-toggle').textContent = state.theme === 'dark' ? '☀' : '☾';
  document.querySelector('meta[name="theme-color"]').content = state.theme === 'dark' ? '#07101d' : '#f4f7fb';
}

function resetDemo() {
  state.products = clone(INITIAL_PRODUCTS); state.orders = clone(INITIAL_ORDERS); state.inventoryQuery = ''; state.ordersQuery = ''; state.clientsQuery = '';
  writeStorage('distribuflow-products', state.products); writeStorage('distribuflow-orders', state.orders); setView('dashboard'); showToast('Los datos de demostración fueron restablecidos.');
}

function init() {
  applyTheme(); configureModal(); render();
  document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
  document.getElementById('open-sidebar').addEventListener('click', openSidebar);
  document.getElementById('close-sidebar').addEventListener('click', closeSidebar);
  sidebarBackdrop.addEventListener('click', closeSidebar);
  document.getElementById('new-order').addEventListener('click', openModal);
  document.getElementById('close-modal').addEventListener('click', closeModal);
  document.getElementById('cancel-modal').addEventListener('click', closeModal);
  modal.addEventListener('mousedown', event => { if (event.target === modal) closeModal(); });
  document.getElementById('theme-toggle').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; writeStorage('distribuflow-theme', state.theme); applyTheme(); });
  document.getElementById('reset-demo').addEventListener('click', resetDemo);
  document.getElementById('global-search').addEventListener('input', event => {
    const query = event.target.value.trim(); if (!query) return;
    if (/PV-|pedido/i.test(query)) { state.ordersQuery = query; setView('orders'); }
    else if (state.products.some(product => `${product.name} ${product.sku}`.toLowerCase().includes(query.toLowerCase()))) { state.inventoryQuery = query; setView('inventory'); }
    else { state.clientsQuery = query; setView('clients'); }
  });
  document.getElementById('order-form').addEventListener('submit', event => {
    event.preventDefault();
    const client = document.getElementById('order-client').value;
    const city = document.getElementById('order-city').value.trim();
    const items = Number(document.getElementById('order-items').value);
    const value = Number(document.getElementById('order-value').value);
    const maxId = Math.max(...state.orders.map(order => Number(order.id.replace(/\D/g, '')) || 0), 1048);
    const order = { id: `PV-${maxId + 1}`, client, city, items, value, status: 'Confirmado', date: new Date().toISOString().slice(0, 10) };
    state.orders = [order, ...state.orders]; writeStorage('distribuflow-orders', state.orders); closeModal(); setView('orders'); showToast(`Pedido ${order.id} creado correctamente.`); event.target.reset(); configureModal();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeModal(); closeSidebar(); } });
}

init();
