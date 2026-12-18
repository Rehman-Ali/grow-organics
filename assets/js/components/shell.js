function appIcon(key){const paths={
'⌂':'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
'▣':'<path d="M5 3h14l2 3v15H3V6l2-3Z"/><path d="M3 8h18M8 12h8M8 16h5"/>',
'♙':'<circle cx="12" cy="8" r="3.5"/><path d="M4 21a8 8 0 0 1 16 0M18 4.5a3.5 3.5 0 0 1 0 7M20 15a6 6 0 0 1 3 5"/>',
'◈':'<path d="m12 2 8 4.5v11L12 22l-8-4.5v-11L12 2Z"/><path d="m4.5 6.8 7.5 4.4 7.5-4.4M12 21v-9.8"/>',
'♻':'<path d="m7 7 2-3 3 0 2 3M17 7h3l1.5 3-1.5 2M17 17l-2 3h-4l-2-3M7 17H4l-1.5-3 1.5-2"/><path d="m7 7 2 3M17 7l-2 3M17 17l-3-1M7 17l3-1"/>',
'₨':'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M7 15h4"/><path d="M8 2h8"/>',
'▤':'<path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/>',
'♧':'<path d="M3 7h11v11H3zM14 11h4l3 3v4h-7"/><circle cx="7" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
'◫':'<path d="M4 20V4h16v16H4Z"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
'⚙':'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.8Z"/>',
'✓':'<path d="m5 12 4 4L19 6"/>','↗':'<path d="M4 17 10 11l4 4 6-8M14 7h6v6"/>','↘':'<path d="M4 7 10 13l4-4 6 8M14 17h6v-6"/>','◷':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>','●':'<circle cx="12" cy="12" r="7"/>','•':'<circle cx="12" cy="12" r="3"/>'
};return `<svg class="app-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[key]||paths['•']}</svg>`}

function layout(){app.innerHTML=`<div class="layout"><aside class="sidebar"><div class="brand"><div class="logo"><img src="./assets/images/grow-organics-logo.png" alt="Grow Organics logo"></div><div><b>Grow Organics</b><span>Vermicompost ERP</span></div></div><div class="nav">${nav.map(n=>`<button class="${page===n[0]?'active':''}" onclick="go('${n[0]}')"><span class="nav-icon">${appIcon(n[1])}</span>${n[2]}</button>`).join('')}</div><div class="sidebar-bottom">Local-first • Your data stays on this device</div></aside><main class="main"><div class="topbar"><div class="title"><h1>${nav.find(n=>n[0]===page)?.[2]||'Dashboard'}</h1><p>${page==='dashboard'?'Business overview and live performance':`Manage your ${nav.find(n=>n[0]===page)?.[2].toLowerCase()}`}</p></div><div class="actions">${page==='dashboard'||page==='settings'?`<button class="btn secondary" onclick="exportData()">↓ Backup</button>`:page==='sales'?`<button class="btn" onclick="downloadSalesExcel()">↓ Download Excel</button>`:page==='customers'?`<button class="btn" onclick="downloadCustomersExcel()">↓ Download Excel</button>`:''}</div></div><div id="content"></div></main><div class="mobile-nav">${nav.slice(0,5).map(n=>`<button class="${page===n[0]?'active':''}" onclick="go('${n[0]}')"><b class="nav-icon">${appIcon(n[1])}</b><span>${n[2]}</span></button>`).join('')}</div></div><div id="modal" class="modal-back"></div><div id="toast" class="toast"></div>`}

function go(p){page=p;render()}

function render(){layout();const c=document.getElementById('content');c.innerHTML=pages[page]();}
