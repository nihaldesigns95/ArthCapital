"use strict";

const DATA = {
  indices: [
    { id: "nifty", name: "NIFTY 50", symbol: "NSE:NIFTY50", value: 24812.35, change: 0.76, points: 187.45, prev: 24624.9, open: 24679.2, high: 24867.15, low: 24643.3 },
    { id: "sensex", name: "SENSEX", symbol: "BSE:SENSEX", value: 81332.72, change: 0.58, points: 470.83, prev: 80861.89, open: 81042.18, high: 81411.6, low: 80920.42 },
    { id: "bank", name: "BANK NIFTY", symbol: "NSE:BANKNIFTY", value: 51744.65, change: -0.31, points: -161.2, prev: 51905.85, open: 51920.45, high: 52018.7, low: 51612.1 },
    { id: "it", name: "NIFTY IT", symbol: "NSE:CNXIT", value: 42816.9, change: 1.12, points: 474.4, prev: 42342.5, open: 42480.15, high: 42915.4, low: 42399.85 },
    { id: "next50", name: "NIFTY NEXT 50", symbol: "NSE:NIFTYNXT50", value: 73842.25, change: 0.44, points: 323.6, prev: 73518.65, open: 73562.2, high: 74011.8, low: 73450.1 },
    { id: "midcap", name: "NIFTY MIDCAP 100", symbol: "NSE:NIFTYMIDCAP", value: 58611.3, change: 0.92, points: 534.15, prev: 58077.15, open: 58150.5, high: 58720.4, low: 58092.75 },
    { id: "smallcap", name: "NIFTY SMALLCAP 100", symbol: "NSE:NIFTYSMLCAP", value: 18942.7, change: -0.18, points: -34.2, prev: 18976.9, open: 18984.3, high: 19042.65, low: 18861.1 }
  ],
  stocks: [
    ["Reliance Industries","RELIANCE","Energy",2987.4,0.82,2020000,20.5,4821600,52.8,3217,2220],
    ["HDFC Bank","HDFCBANK","Banking",1684.9,-0.25,1300000,18.7,7210400,45.2,1794,1363],
    ["ICICI Bank","ICICIBANK","Banking",1248.6,1.14,875000,19.1,8923400,51.4,1362,899],
    ["Infosys","INFY","Technology",1892.35,1.46,786000,28.3,4631200,64.1,1991,1351],
    ["Tata Consultancy Services","TCS","Technology",4218.8,0.73,1530000,31.7,1780600,121.2,4592,3311],
    ["ITC","ITC","FMCG",492.55,-0.42,775000,29.5,12240000,16.7,529,399],
    ["Larsen & Toubro","LT","Industrials",3642.7,0.94,510000,36.1,2180000,92.5,3919,2860],
    ["Bharti Airtel","BHARTIARTL","Telecom",1521.25,1.22,914000,68.9,4290000,18.4,1608,1011],
    ["State Bank of India","SBIN","Banking",823.4,-0.67,735000,10.4,9850000,74.8,912,543],
    ["Tata Motors","TATAMOTORS","Automobile",1084.65,-1.15,398000,11.2,8320000,83.1,1179,608],
    ["Hindustan Unilever","HINDUNILVR","FMCG",2782.1,0.19,611000,59.4,1340000,44.8,3035,2172],
    ["Asian Paints","ASIANPAINT","Consumer",3114.8,-0.84,299000,54.8,950000,39.2,3568,2671],
    ["Wipro","WIPRO","Technology",538.3,0.56,282000,24.9,4650000,13.6,580,375],
    ["Bajaj Finance","BAJFINANCE","Finance",7241.6,1.35,448000,31.5,1180000,238.4,8190,6190],
    ["Maruti Suzuki","MARUTI","Automobile",12684.5,-0.32,401000,27.4,438000,462.7,13680,9737]
  ].map((s, i) => ({ id: i + 1, name: s[0], ticker: s[1], sector: s[2], price: s[3], change: s[4], marketCap: s[5], pe: s[6], volume: s[7], eps: s[8], high52: s[9], low52: s[10] })),
  funds: [
    ["HDFC Top 100 Fund","HDFC MF","Large Cap",1148.42,26.4,18.7,16.2,1.05,"Very High"],
    ["Parag Parikh Flexi Cap","PPFAS MF","Flexi Cap",78.64,31.8,22.6,19.5,0.63,"Very High"],
    ["Nippon India Small Cap","Nippon India MF","Small Cap",182.17,39.2,31.4,27.8,0.67,"Very High"],
    ["Motilal Oswal Midcap","Motilal Oswal MF","Mid Cap",112.51,45.6,32.1,24.7,0.61,"Very High"],
    ["Mirae Asset ELSS Tax Saver","Mirae Asset MF","ELSS",52.88,28.1,20.9,18.4,0.58,"Very High"],
    ["UTI Nifty 50 Index","UTI MF","Index Funds",162.34,24.3,16.8,15.1,0.18,"Very High"],
    ["HDFC Corporate Bond","HDFC MF","Debt Funds",31.72,8.2,7.4,7.8,0.35,"Moderate"],
    ["ICICI Prudential Balanced Advantage","ICICI Prudential MF","Hybrid Funds",71.92,18.5,14.3,13.7,0.83,"High"]
  ].map((f, i) => ({ id: i + 1, name: f[0], amc: f[1], category: f[2], nav: f[3], y1: f[4], y3: f[5], y5: f[6], expense: f[7], risk: f[8] })),
  bonds: [
    ["Government Security","7.10% GS 2034","7.10%","08 Apr 2034","7.04%","Sovereign","Low"],
    ["Treasury Bill","364-Day T-Bill","Zero coupon","17 Jul 2025","6.78%","Sovereign","Low"],
    ["State Development Loan","Maharashtra SDL 2033","7.42%","15 Mar 2033","7.38%","Sovereign","Low"],
    ["Corporate Bond","HDFC Bank Tier II","7.95%","21 Sep 2034","7.82%","AAA","Moderate"],
    ["Corporate Bond","L&T Finance NCD","8.20%","12 Jun 2029","8.11%","AAA","Moderate"],
    ["Sovereign Gold Bond","SGB 2023-24 Series IV","2.50%","21 Feb 2032","Market-linked","Sovereign","Moderate"],
    ["Government Security","7.18% GS 2037","7.18%","14 Aug 2037","7.12%","Sovereign","Low"],
    ["Corporate Bond","REC Limited Bond","7.72%","28 Nov 2028","7.65%","AAA","Moderate"]
  ],
  ipos: [
    { status:"Upcoming IPOs", company:"Aether Grid Technologies", sector:"Clean technology", size:"₹1,240 Cr", band:"₹410–432", lot:"34 shares", dates:"12–14 Sep", listing:"19 Sep", sub:"Opens soon" },
    { status:"Upcoming IPOs", company:"Bharat Consumer Foods", sector:"FMCG", size:"₹860 Cr", band:"₹295–310", lot:"48 shares", dates:"18–20 Sep", listing:"25 Sep", sub:"Opens soon" },
    { status:"Open IPOs", company:"NeoLogistics India", sector:"Logistics", size:"₹1,525 Cr", band:"₹620–650", lot:"23 shares", dates:"05–09 Sep", listing:"13 Sep", sub:"4.8×" },
    { status:"Open IPOs", company:"Suryodaya Renewables", sector:"Renewable energy", size:"₹2,100 Cr", band:"₹348–366", lot:"40 shares", dates:"06–10 Sep", listing:"16 Sep", sub:"8.2×" },
    { status:"Recently Listed IPOs", company:"Indus Digital Systems", sector:"Enterprise technology", size:"₹975 Cr", band:"₹780–820", lot:"18 shares", dates:"21–23 Aug", listing:"28 Aug", sub:"31.6×" },
    { status:"Recently Listed IPOs", company:"Vardhan Healthcare", sector:"Healthcare", size:"₹1,180 Cr", band:"₹510–535", lot:"28 shares", dates:"14–16 Aug", listing:"22 Aug", sub:"18.4×" }
  ],
  services: [
    ["Mergers & Acquisitions","Buy-side and sell-side advice from strategic framing through negotiation and close."],
    ["Equity Capital Markets","Structured equity solutions for public and private growth ambitions."],
    ["Debt Capital Markets","Optimised financing across bank, bond and structured credit markets."],
    ["IPO Advisory","End-to-end readiness, valuation, positioning and execution guidance."],
    ["Private Equity Advisory","Capital partner identification and transaction support for growth companies."],
    ["Corporate Restructuring","Independent analysis and stakeholder solutions through complexity."],
    ["Business Valuation","Defensible valuation grounded in commercial reality and market evidence."],
    ["Financial Modelling","Decision-grade models for transactions, strategy and capital planning."],
    ["Strategic Advisory","Senior counsel on portfolio, growth and long-term shareholder value."]
  ],
  research: [
    ["The next capex cycle: India's industrial inflection","Aarav Mehta","02 Sep 2025","Indian Economy","Private investment is broadening beyond infrastructure, creating a multi-year opportunity across industrial value chains."],
    ["Private banks: quality meets a better credit cycle","Nisha Rao","29 Aug 2025","Banking and Finance","Balance sheet resilience and normalising deposit competition may support selective re-rating."],
    ["IT services: finding growth beyond the reset","Kabir Shah","26 Aug 2025","Sector Analysis","AI-led transformation budgets are changing revenue pools across India's technology leaders."],
    ["Monsoon, food prices and the RBI's policy path","Dr. Leena Iyer","22 Aug 2025","Monetary Policy","We assess inflation transmission and the conditions required for a durable easing cycle."],
    ["India consumer: premiumisation meets rural recovery","Meera Bhat","18 Aug 2025","Equity Research","A two-speed demand environment is beginning to converge as rural incomes improve."],
    ["Primary markets enter a quality-first phase","Rohan Sethi","12 Aug 2025","IPO Research","Investor selectivity is raising the bar for governance, profitability and offer pricing."],
    ["Global rates and the case for Indian duration","Ananya Bose","08 Aug 2025","Global Markets","Changing developed-market rate expectations could reopen a tactical opportunity in Indian bonds."]
  ].map((r, i) => ({ id:i+1, title:r[0], author:r[1], date:r[2], category:r[3], summary:r[4] })),
  indicators: [
    ["RBI Repo Rate","6.50%","Unchanged","%"],
    ["CPI Inflation","4.75%","−0.08%","%"],
    ["GDP Growth","7.20%","+0.40%","%"],
    ["USD / INR","83.92","+0.12","₹"],
    ["Forex Reserves","$674.9B","+$2.3B","B"],
    ["10Y G-Sec Yield","7.04%","−0.03%","%"],
    ["Industrial Production","5.90%","+0.70%","%"]
  ],
  calculators: {
    SIP: { label:"Estimated wealth", fields:[["monthly","Monthly investment (₹)",25000,1000,200000,1000],["rate","Expected annual return (%)",12,1,30,.5],["years","Duration (years)",10,1,40,1]] },
    Lumpsum: { label:"Maturity value", fields:[["principal","Initial investment (₹)",500000,10000,10000000,10000],["rate","Expected annual return (%)",12,1,30,.5],["years","Investment period (years)",10,1,40,1]] },
    EMI: { label:"Monthly EMI", fields:[["principal","Loan principal (₹)",5000000,100000,50000000,100000],["rate","Annual interest rate (%)",8.5,1,20,.1],["years","Loan tenure (years)",20,1,30,1]] },
    "Fixed Deposit": { label:"Maturity value", fields:[["principal","Deposit amount (₹)",500000,10000,10000000,10000],["rate","Interest rate (%)",7.25,1,12,.05],["years","Duration (years)",5,1,10,1],["frequency","Compounding frequency",4,1,12,1]] },
    CAGR: { label:"Calculated CAGR", fields:[["initial","Initial value (₹)",100000,1000,10000000,1000],["final","Final value (₹)",250000,1000,20000000,1000],["years","Number of years",5,1,40,1]] }
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const formatINR = value => new Intl.NumberFormat("en-IN", { style:"currency", currency:"INR", maximumFractionDigits:0 }).format(value);
const formatNumber = (value, decimals = 2) => new Intl.NumberFormat("en-IN", { minimumFractionDigits:decimals, maximumFractionDigits:decimals }).format(value);
const compactINR = value => value >= 10000000 ? `₹${(value / 10000000).toFixed(2)} Cr` : value >= 100000 ? `₹${(value / 100000).toFixed(2)} L` : formatINR(value);
const safeStore = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { showToast("Local storage is unavailable in this browser."); } }
};
const state = {
  marketIndex: "nifty", marketRange: "1D", watchlist: safeStore.get("arth_watchlist", [1,4,8]),
  holdings: safeStore.get("arth_holdings", [
    { id:1, name:"Reliance Industries", ticker:"RELIANCE", quantity:35, average:2680, current:2987.4, sector:"Energy" },
    { id:2, name:"HDFC Bank", ticker:"HDFCBANK", quantity:80, average:1512, current:1684.9, sector:"Banking" },
    { id:3, name:"Infosys", ticker:"INFY", quantity:55, average:1620, current:1892.35, sector:"Technology" },
    { id:4, name:"ITC", ticker:"ITC", quantity:250, average:418, current:492.55, sector:"FMCG" }
  ]),
  comparedFunds: [], calculator:"SIP", ipoTab:"Upcoming IPOs",
  session: safeStore.get("arth_session", null)
};
let resizeTimer;
const charts = {};

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function seededSeries(base, count, trend = .08, seed = 3) {
  let current = base * (1 - trend / 100 * count / 4);
  return Array.from({ length:count }, (_, i) => {
    const noise = Math.sin((i + seed) * 1.73) * base * .0017 + Math.cos((i + seed) * .53) * base * .0008;
    current += base * trend / 100 / 4 + noise;
    return current;
  });
}

function prepCanvas(canvas) {
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, rect.width * dpr);
  canvas.height = Math.max(1, rect.height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width:rect.width, height:rect.height };
}

function drawLineChart(canvas, values, options = {}) {
  const setup = prepCanvas(canvas);
  if (!setup || !values.length) return;
  const { ctx, width, height } = setup;
  const pad = { l:options.labels ? 48 : 12, r:14, t:18, b:options.labels ? 28 : 12 };
  const min = Math.min(...values), max = Math.max(...values), spread = max - min || 1;
  const x = i => pad.l + (i / (values.length - 1)) * (width - pad.l - pad.r);
  const y = v => pad.t + (1 - (v - min) / spread) * (height - pad.t - pad.b);
  ctx.clearRect(0, 0, width, height);
  if (options.grid) {
    ctx.strokeStyle = options.dark ? "rgba(255,255,255,.08)" : "#e6e9ed";
    ctx.lineWidth = 1;
    ctx.fillStyle = options.dark ? "#718095" : "#86909c";
    ctx.font = "9px Inter";
    for (let i = 0; i < 5; i++) {
      const gy = pad.t + i * (height - pad.t - pad.b) / 4;
      ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(width - pad.r, gy); ctx.stroke();
      if (options.labels) {
        const value = max - i * spread / 4;
        ctx.fillText(options.percent ? `${value.toFixed(1)}%` : formatNumber(value, value > 100 ? 0 : 1), 2, gy + 3);
      }
    }
  }
  const color = options.color || (values.at(-1) >= values[0] ? "#15966a" : "#d94b4b");
  if (options.fill) {
    const gradient = ctx.createLinearGradient(0, pad.t, 0, height - pad.b);
    gradient.addColorStop(0, `${color}45`); gradient.addColorStop(1, `${color}00`);
    ctx.beginPath(); values.forEach((v,i) => i ? ctx.lineTo(x(i),y(v)) : ctx.moveTo(x(i),y(v)));
    ctx.lineTo(x(values.length-1), height-pad.b); ctx.lineTo(x(0),height-pad.b); ctx.closePath();
    ctx.fillStyle = gradient; ctx.fill();
  }
  ctx.beginPath();
  values.forEach((v,i) => i ? ctx.lineTo(x(i),y(v)) : ctx.moveTo(x(i),y(v)));
  ctx.strokeStyle = color; ctx.lineWidth = options.lineWidth || 2; ctx.stroke();
  if (options.labels) {
    ctx.fillStyle = options.dark ? "#718095" : "#86909c";
    ctx.textAlign = "center";
    const range = options.range || "1D";
    const labels = range === "1D" ? ["09:15","10:30","11:45","13:00","15:30"] : ["Start","Q1","Mid","Q3","Latest"];
    labels.forEach((label,i) => ctx.fillText(label, pad.l + i*(width-pad.l-pad.r)/4, height-7));
  }
  charts[canvas.id] = { values, x, y, pad, options };
}

function drawDonut(canvas, segments) {
  const setup = prepCanvas(canvas); if (!setup) return;
  const {ctx,width,height} = setup, cx=width/2, cy=height/2, radius=Math.min(width,height)*.36;
  const total=segments.reduce((sum,s)=>sum+s.value,0) || 1;
  let angle=-Math.PI/2;
  ctx.clearRect(0,0,width,height);
  segments.forEach(segment => {
    const end=angle+segment.value/total*Math.PI*2;
    ctx.beginPath(); ctx.arc(cx,cy,radius,angle,end); ctx.arc(cx,cy,radius*.64,end,angle,true); ctx.closePath();
    ctx.fillStyle=segment.color; ctx.fill(); angle=end;
  });
  ctx.fillStyle="#101d32"; ctx.textAlign="center"; ctx.font="700 15px Inter"; ctx.fillText("100%",cx,cy);
  ctx.fillStyle="#778291"; ctx.font="8px Inter"; ctx.fillText("ALLOCATED",cx,cy+16);
}

function initHome() {
  const homeItems = [...DATA.indices.slice(0,4), { name:"USD / INR", value:83.92, points:.12, change:.14 }];
  $("#homeIndices").innerHTML = homeItems.map(item => `<div class="ticker-item"><span>${item.name}</span><strong>${formatNumber(item.value)}</strong><small class="${item.change >= 0 ? "positive":"negative"}">${item.points >= 0 ? "+":""}${formatNumber(item.points)} · ${item.change >= 0 ? "+":""}${item.change.toFixed(2)}%</small></div>`).join("");
  drawLineChart($("#heroChart"), seededSeries(24600, 45, .055, 6), { color:"#c5a46d", fill:true });
}

function renderMarkets() {
  $("#marketIndexList").innerHTML = DATA.indices.map(i => `<button type="button" class="index-button ${i.id===state.marketIndex?"active":""}" data-index="${i.id}"><span>${i.name}</span><strong>${formatNumber(i.value)}</strong><em class="${i.change>=0?"positive":"negative"}">${i.change>=0?"+":""}${i.change.toFixed(2)}%</em></button>`).join("");
  $("#marketRanges").innerHTML = ["1D","1W","1M","3M","6M","1Y","5Y"].map(r => `<button type="button" class="${r===state.marketRange?"active":""}" data-range="${r}">${r}</button>`).join("");
  $$("[data-index]").forEach(button => button.addEventListener("click", () => { state.marketIndex=button.dataset.index; renderMarkets(); }));
  $$("[data-range]").forEach(button => button.addEventListener("click", () => { state.marketRange=button.dataset.range; renderMarkets(); }));
  const index = DATA.indices.find(i => i.id===state.marketIndex);
  $("#chartSymbol").textContent=index.symbol; $("#chartIndexName").textContent=index.name; $("#chartValue").textContent=formatNumber(index.value);
  $("#chartChange").textContent=`${index.change>=0?"+":""}${index.change.toFixed(2)}%`;
  $("#chartChange").className=index.change>=0?"positive":"negative";
  $("#ohlcGrid").innerHTML=[["Previous close",index.prev],["Open",index.open],["Day high",index.high],["Day low",index.low]].map(v=>`<div><span>${v[0]}</span><strong>${formatNumber(v[1])}</strong></div>`).join("");
  const count={ "1D":46,"1W":35,"1M":31,"3M":48,"6M":52,"1Y":60,"5Y":72 }[state.marketRange];
  const multiplier={ "1D":1,"1W":1.8,"1M":2.6,"3M":3.2,"6M":4.2,"1Y":5.2,"5Y":8 }[state.marketRange];
  const trend=index.change >= 0 ? .045*multiplier : -.035*multiplier;
  const values=seededSeries(index.value*(1-trend/8),count,trend,index.id.length+state.marketRange.length);
  values[values.length-1]=index.value;
  drawLineChart($("#marketChart"),values,{ grid:true,labels:true,dark:true,fill:true,range:state.marketRange,color:index.change>=0?"#15966a":"#d94b4b" });
}

function initChartHover() {
  const canvas=$("#marketChart"), tooltip=$("#marketTooltip");
  canvas.addEventListener("mousemove", event => {
    const chart=charts.marketChart; if (!chart) return;
    const rect=canvas.getBoundingClientRect(), mouseX=event.clientX-rect.left;
    const idx=Math.max(0,Math.min(chart.values.length-1,Math.round((mouseX-chart.pad.l)/(rect.width-chart.pad.l-chart.pad.r)*(chart.values.length-1))));
    drawLineChart(canvas,chart.values,chart.options);
    const current=charts.marketChart, ctx=canvas.getContext("2d"), px=current.x(idx), py=current.y(current.values[idx]);
    ctx.strokeStyle="rgba(197,164,109,.65)"; ctx.setLineDash([3,3]); ctx.beginPath(); ctx.moveTo(px,current.pad.t); ctx.lineTo(px,rect.height-current.pad.b); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle="#c5a46d"; ctx.beginPath(); ctx.arc(px,py,4,0,Math.PI*2); ctx.fill();
    tooltip.style.display="block"; tooltip.style.left=`${px}px`; tooltip.style.top=`${py}px`;
    tooltip.textContent=`${state.marketRange} · ${formatNumber(current.values[idx])}`;
  });
  canvas.addEventListener("mouseleave",()=>{ tooltip.style.display="none"; const c=charts.marketChart; if(c) drawLineChart(canvas,c.values,c.options); });
}

function renderStocks() {
  const sectors=[...new Set(DATA.stocks.map(s=>s.sector))].sort(), sectorSelect=$("#sectorFilter");
  if (sectorSelect.options.length===1) sectorSelect.insertAdjacentHTML("beforeend",sectors.map(s=>`<option>${s}</option>`).join(""));
  const query=$("#stockSearch").value.toLowerCase(), sector=sectorSelect.value, sort=$("#stockSort").value;
  let items=DATA.stocks.filter(s=>(s.name.toLowerCase().includes(query)||s.ticker.toLowerCase().includes(query))&&(!sector||s.sector===sector));
  items.sort((a,b)=>sort==="price"?b.price-a.price:sort==="change"?b.change-a.change:b.marketCap-a.marketCap);
  $("#stockTableBody").innerHTML=items.length?items.map(s=>`<tr>
    <td><button type="button" class="company-link" data-stock="${s.id}">${s.name}<small>NSE: ${s.ticker} · ${s.sector}</small></button></td>
    <td><strong>₹${formatNumber(s.price)}</strong></td><td class="${s.change>=0?"positive":"negative"}">${s.change>=0?"+":""}${s.change.toFixed(2)}%</td>
    <td>${compactINR(s.marketCap*10000000)}</td><td>${s.pe.toFixed(1)}×</td><td>${formatNumber(s.volume/100000,1)}L</td>
    <td><button type="button" class="star-button ${state.watchlist.includes(s.id)?"active":""}" data-watch="${s.id}" aria-label="${state.watchlist.includes(s.id)?"Remove from":"Add to"} watchlist">★</button></td></tr>`).join(""):`<tr><td colspan="7">No stocks match your filters.</td></tr>`;
  $("#watchCount").textContent=state.watchlist.length;
  $$("[data-watch]").forEach(b=>b.addEventListener("click",()=>toggleWatch(Number(b.dataset.watch))));
  $$("[data-stock]").forEach(b=>b.addEventListener("click",()=>openStock(Number(b.dataset.stock))));
}

function toggleWatch(id) {
  state.watchlist=state.watchlist.includes(id)?state.watchlist.filter(item=>item!==id):[...state.watchlist,id];
  safeStore.set("arth_watchlist",state.watchlist); renderStocks(); renderWatchlist();
  showToast(state.watchlist.includes(id)?"Added to your watchlist.":"Removed from your watchlist.");
}

function renderWatchlist() {
  const query=$("#watchSearch").value.toLowerCase();
  const items=DATA.stocks.filter(s=>state.watchlist.includes(s.id)&&(s.name.toLowerCase().includes(query)||s.ticker.toLowerCase().includes(query)));
  $("#watchGrid").innerHTML=items.map(s=>`<article class="watch-card"><div class="watch-card-top"><div><small>NSE: ${s.ticker}</small><h3>${s.name}</h3></div><button class="star-button active" type="button" data-remove-watch="${s.id}" aria-label="Remove ${s.name}">★</button></div><p>₹${formatNumber(s.price)}</p><small class="${s.change>=0?"positive":"negative"}">${s.change>=0?"+":""}${s.change.toFixed(2)}% today</small></article>`).join("");
  $("#watchEmpty").hidden=items.length>0;
  $$("[data-remove-watch]").forEach(b=>b.addEventListener("click",()=>toggleWatch(Number(b.dataset.removeWatch))));
}

function openModal(content) {
  $("#modalContent").innerHTML=content; $("#detailModal").hidden=false; document.body.classList.add("modal-open");
}
function closeModal(id="#detailModal") { $(id).hidden=true; document.body.classList.remove("modal-open"); }

function openStock(id) {
  const s=DATA.stocks.find(item=>item.id===id);
  openModal(`<div class="modal-hero"><span class="demo-pill">NSE · SIMULATED</span><h2 id="modalTitle">${s.name}</h2><div class="modal-quote"><strong>₹${formatNumber(s.price)}</strong><span class="${s.change>=0?"positive":"negative"}">${s.change>=0?"+":""}${s.change.toFixed(2)}%</span></div></div>
    <div class="detail-grid"><div><p class="eyebrow">Company overview</p><p>${s.name} is a leading Indian ${s.sector.toLowerCase()} company in this educational demo universe. This profile demonstrates how company fundamentals and market performance could be presented when connected to a licensed data provider.</p><div class="detail-chart"><canvas id="detailChart"></canvas></div></div>
    <div><p class="eyebrow">Financial ratios</p><div class="ratio-grid"><div><span>Market cap</span><strong>${compactINR(s.marketCap*10000000)}</strong></div><div><span>P/E ratio</span><strong>${s.pe}×</strong></div><div><span>EPS</span><strong>₹${s.eps}</strong></div><div><span>52W high</span><strong>₹${formatNumber(s.high52,0)}</strong></div><div><span>52W low</span><strong>₹${formatNumber(s.low52,0)}</strong></div><div><span>Volume</span><strong>${formatNumber(s.volume/100000,1)}L</strong></div></div></div></div>
    <div class="quarter-table table-wrap"><table><thead><tr><th>Quarter</th><th>Revenue</th><th>Net profit</th><th>YoY growth</th></tr></thead><tbody><tr><td>Q1 FY26</td><td>₹${formatNumber(s.marketCap/21,0)} Cr</td><td>₹${formatNumber(s.marketCap/165,0)} Cr</td><td class="positive">+8.4%</td></tr><tr><td>Q4 FY25</td><td>₹${formatNumber(s.marketCap/22,0)} Cr</td><td>₹${formatNumber(s.marketCap/178,0)} Cr</td><td class="positive">+6.1%</td></tr></tbody></table></div>`);
  requestAnimationFrame(()=>drawLineChart($("#detailChart"),seededSeries(s.price*.82,42,.34,id),{grid:true,fill:true,color:s.change>=0?"#15966a":"#d94b4b"}));
}

function portfolioTotals() {
  const invested=state.holdings.reduce((sum,h)=>sum+h.quantity*h.average,0), current=state.holdings.reduce((sum,h)=>sum+h.quantity*h.current,0);
  return { invested,current,pnl:current-invested,returns:invested?(current-invested)/invested*100:0,daily:current*.0042 };
}
function renderPortfolio() {
  const t=portfolioTotals();
  const metrics=[["Portfolio value",formatINR(t.current),"+0.42% today",""],["Total invested",formatINR(t.invested),"Cost basis",""],["Unrealised P/L",formatINR(t.pnl),`${t.returns>=0?"+":""}${t.returns.toFixed(2)}%`,t.pnl>=0?"positive":"negative"],["Realised P/L",formatINR(18420),"FY 2025–26","positive"],["Daily change",formatINR(t.daily),"+0.42%","positive"]];
  $("#portfolioMetrics").innerHTML=metrics.map(m=>`<div class="metric-card"><span>${m[0]}</span><strong class="${m[3]}">${m[1]}</strong><small class="${m[3]}">${m[2]}</small></div>`).join("");
  $("#holdingsBody").innerHTML=state.holdings.map(h=>{const invested=h.quantity*h.average,current=h.quantity*h.current,pnl=current-invested,pct=invested?pnl/invested*100:0;return `<tr><td><strong>${h.name}</strong><small>NSE: ${h.ticker} · ${h.sector}</small></td><td>${h.quantity}</td><td>₹${formatNumber(h.average)}</td><td>₹${formatNumber(h.current)}</td><td>${formatINR(invested)}</td><td>${formatINR(current)}</td><td class="${pnl>=0?"positive":"negative"}">${formatINR(pnl)}<small>${pct>=0?"+":""}${pct.toFixed(2)}%</small></td><td><button type="button" class="row-action" data-edit-holding="${h.id}">Edit</button><button type="button" class="row-action negative" data-delete-holding="${h.id}">Delete</button></td></tr>`}).join("");
  $("#holdingsEmpty").hidden=state.holdings.length>0;
  $$("[data-edit-holding]").forEach(b=>b.addEventListener("click",()=>openHolding(Number(b.dataset.editHolding))));
  $$("[data-delete-holding]").forEach(b=>b.addEventListener("click",()=>{ if(confirm("Remove this demo holding?")) { state.holdings=state.holdings.filter(h=>h.id!==Number(b.dataset.deleteHolding)); savePortfolio(); } }));
  const sectors={}; state.holdings.forEach(h=>sectors[h.sector]=(sectors[h.sector]||0)+h.quantity*h.current);
  const colors=["#c5a46d","#172943","#15966a","#718095","#8c6f45","#43617f","#d94b4b"];
  const segments=Object.entries(sectors).map(([name,value],i)=>({name,value,color:colors[i%colors.length]}));
  drawDonut($("#allocationChart"),segments);
  $("#allocationLegend").innerHTML=segments.map(s=>`<div class="legend-item"><i style="background:${s.color}"></i><span>${s.name}</span><strong>${t.current?Math.round(s.value/t.current*100):0}%</strong></div>`).join("");
  drawLineChart($("#portfolioChart"),seededSeries(Math.max(t.current*.77,1),50,.42,9),{grid:true,labels:true,fill:true,color:"#172943",range:"1Y"});
}
function savePortfolio(){ safeStore.set("arth_holdings",state.holdings); renderPortfolio(); showToast("Demo portfolio updated."); }
function openHolding(id) {
  const form=$("#holdingForm"), item=state.holdings.find(h=>h.id===id);
  form.reset(); $("#holdingTitle").textContent=item?"Edit holding":"Add holding";
  if(item) Object.keys(item).forEach(key=>{ if(form.elements[key]) form.elements[key].value=item[key]; });
  $("#holdingModal").hidden=false; document.body.classList.add("modal-open");
}

function renderFunds() {
  const category=$("#fundCategory"); if(category.options.length===1) category.insertAdjacentHTML("beforeend",[...new Set(DATA.funds.map(f=>f.category))].map(c=>`<option>${c}</option>`).join(""));
  const query=$("#fundSearch").value.toLowerCase(), selected=category.value;
  const funds=DATA.funds.filter(f=>(f.name.toLowerCase().includes(query)||f.amc.toLowerCase().includes(query))&&(!selected||f.category===selected));
  $("#fundGrid").innerHTML=funds.map(f=>`<article class="fund-card"><div class="fund-meta"><span>${f.category}</span><span>NAV ₹${f.nav}</span></div><h3>${f.name}</h3><p>${f.amc} · Direct Growth</p><div class="fund-returns"><div><span>1Y RETURN</span><strong>${f.y1}%</strong></div><div><span>3Y CAGR</span><strong>${f.y3}%</strong></div><div><span>5Y CAGR</span><strong>${f.y5}%</strong></div></div><div class="fund-bottom"><label class="check-control"><input type="checkbox" data-compare="${f.id}" ${state.comparedFunds.includes(f.id)?"checked":""}> Compare</label><button type="button" class="row-action" data-fund="${f.id}">Details →</button></div></article>`).join("");
  $("#compareCount").textContent=state.comparedFunds.length;
  $$("[data-compare]").forEach(input=>input.addEventListener("change",()=>{const id=Number(input.dataset.compare); if(input.checked&&state.comparedFunds.length>=3){input.checked=false;showToast("Select up to three funds.");return;} state.comparedFunds=input.checked?[...state.comparedFunds,id]:state.comparedFunds.filter(i=>i!==id);renderFunds();}));
  $$("[data-fund]").forEach(b=>b.addEventListener("click",()=>openFund(Number(b.dataset.fund))));
}
function openFund(id) {
  const f=DATA.funds.find(item=>item.id===id);
  openModal(`<div class="modal-hero"><span class="demo-pill">${f.category}</span><h2 id="modalTitle">${f.name}</h2><p>${f.amc} · Direct Growth · Demo data</p></div><div class="detail-grid"><div><p class="eyebrow">Historical performance</p><div class="detail-chart"><canvas id="detailChart"></canvas></div></div><div><p class="eyebrow">Fund details</p><div class="ratio-grid"><div><span>NAV</span><strong>₹${f.nav}</strong></div><div><span>Expense ratio</span><strong>${f.expense}%</strong></div><div><span>3Y CAGR</span><strong>${f.y3}%</strong></div><div><span>5Y CAGR</span><strong>${f.y5}%</strong></div><div><span>Risk</span><strong>${f.risk}</strong></div><div><span>Plan</span><strong>Direct</strong></div></div></div></div>`);
  requestAnimationFrame(()=>drawLineChart($("#detailChart"),seededSeries(100,48,.48,id),{grid:true,fill:true,color:"#15966a"}));
}
function compareFunds() {
  if(state.comparedFunds.length<2){showToast("Select at least two funds to compare.");return;}
  const selected=DATA.funds.filter(f=>state.comparedFunds.includes(f.id));
  openModal(`<p class="eyebrow">Fund comparison</p><h2 id="modalTitle">Side-by-side performance.</h2><div class="table-wrap"><table><thead><tr><th>Fund</th><th>NAV</th><th>1Y</th><th>3Y CAGR</th><th>5Y CAGR</th><th>Expense</th></tr></thead><tbody>${selected.map(f=>`<tr><td>${f.name}<small>${f.category}</small></td><td>₹${f.nav}</td><td class="positive">${f.y1}%</td><td>${f.y3}%</td><td>${f.y5}%</td><td>${f.expense}%</td></tr>`).join("")}</tbody></table></div><div class="detail-chart"><canvas id="detailChart"></canvas></div>`);
  requestAnimationFrame(()=>drawLineChart($("#detailChart"),seededSeries(100,50,.55,5),{grid:true,fill:true,color:"#c5a46d"}));
}

function renderCalculators() {
  $("#calculatorTabs").innerHTML=Object.keys(DATA.calculators).map(name=>`<button type="button" class="${name===state.calculator?"active":""}" data-calculator="${name}">${name}</button>`).join("");
  const config=DATA.calculators[state.calculator]; $("#calculatorResultLabel").textContent=config.label;
  $("#calculatorForm").innerHTML=config.fields.map(f=>`<label class="range-field"><header><span>${f[1]}</span><output id="out-${f[0]}">${f[2]}</output></header><input type="range" name="${f[0]}" value="${f[2]}" min="${f[3]}" max="${f[4]}" step="${f[5]}"></label>`).join("");
  $$("[data-calculator]").forEach(b=>b.addEventListener("click",()=>{state.calculator=b.dataset.calculator;renderCalculators();}));
  $$("input",$("#calculatorForm")).forEach(input=>input.addEventListener("input",()=>{ $(`#out-${input.name}`).textContent=Number(input.value).toLocaleString("en-IN"); calculate(); }));
  calculate();
}
function calculate() {
  const form=new FormData($("#calculatorForm")), val=name=>Number(form.get(name)), type=state.calculator;
  let result=0, invested=0, extra=0, label1="Invested",label2="Estimated returns";
  if(type==="SIP"){const m=val("rate")/1200,n=val("years")*12; invested=val("monthly")*n; result=m?val("monthly")*((Math.pow(1+m,n)-1)/m)*(1+m):invested;extra=result-invested;}
  if(type==="Lumpsum"){invested=val("principal");result=invested*Math.pow(1+val("rate")/100,val("years"));extra=result-invested;}
  if(type==="EMI"){const p=val("principal"),r=val("rate")/1200,n=val("years")*12;result=r?p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):p/n;invested=p;extra=result*n-p;label1="Principal";label2="Total interest";}
  if(type==="Fixed Deposit"){invested=val("principal");const n=val("frequency");result=invested*Math.pow(1+val("rate")/100/n,n*val("years"));extra=result-invested;}
  if(type==="CAGR"){invested=val("initial");extra=val("final")-invested;result=(Math.pow(val("final")/Math.max(invested,1),1/val("years"))-1)*100;}
  $("#calculatorResult").textContent=type==="CAGR"?`${result.toFixed(2)}%`:formatINR(result);
  $("#calculatorBreakdown").innerHTML=`<div>${label1}<strong>${formatINR(invested)}</strong></div><div>${label2}<strong>${formatINR(extra)}</strong></div>`;
  drawBarChart($("#calculatorChart"),[invested,Math.max(extra,0)],[label1,label2]);
}
function drawBarChart(canvas,values,labels) {
  const setup=prepCanvas(canvas); if(!setup)return; const {ctx,width,height}=setup,max=Math.max(...values,1),colors=["#172943","#c5a46d"];
  ctx.clearRect(0,0,width,height);
  values.forEach((v,i)=>{const w=(width-50)/2,x=10+i*(w+30),h=v/max*(height-28);ctx.fillStyle=colors[i];ctx.fillRect(x,height-h-18,w,h);ctx.fillStyle="#718095";ctx.font="8px Inter";ctx.fillText(labels[i],x,height-5);});
}

function renderStaticSections() {
  $("#bondGrid").innerHTML=DATA.bonds.map(b=>`<article class="bond-card"><span class="bond-type">${b[0]}</span><h3>${b[1]}</h3><div class="bond-stats"><div><span>Coupon</span><strong>${b[2]}</strong></div><div><span>Maturity</span><strong>${b[3]}</strong></div><div><span>YTM</span><strong>${b[4]}</strong></div><div><span>Rating / Risk</span><strong>${b[5]} · ${b[6]}</strong></div></div></article>`).join("");
  $("#servicesGrid").innerHTML=DATA.services.map((s,i)=>`<article><span>${String(i+1).padStart(2,"0")}</span><h3>${s[0]}</h3><p>${s[1]}</p><button type="button" class="inline-button" data-service="${s[0]}">Enquire →</button></article>`).join("");
  $$("[data-service]").forEach(b=>b.addEventListener("click",()=>{document.querySelector('[name="service"]').value=b.dataset.service.includes("Mergers")?"Mergers & Acquisitions":b.dataset.service.includes("IPO")?"IPO Advisory":b.dataset.service.includes("Valuation")?"Valuation":"Strategic Advisory";$("#contact").scrollIntoView();}));
}
function renderIpos() {
  const tabs=["Upcoming IPOs","Open IPOs","Recently Listed IPOs"];
  $("#ipoTabs").innerHTML=tabs.map(t=>`<button type="button" class="${t===state.ipoTab?"active":""}" data-ipo-tab="${t}">${t}</button>`).join("");
  $("#ipoList").innerHTML=DATA.ipos.filter(i=>i.status===state.ipoTab).map((i,index)=>`<article class="ipo-card"><div><h3>${i.company}</h3><p>${i.sector} · Simulated offer</p></div><div><span>Issue size</span><strong>${i.size}</strong></div><div><span>Price band / Lot</span><strong>${i.band} · ${i.lot}</strong></div><div><span>Open / Close</span><strong>${i.dates}</strong></div><div><span>Listing / Subscription</span><strong>${i.listing} · ${i.sub}</strong></div><button type="button" class="row-action" data-ipo="${state.ipoTab}-${index}">View profile →</button></article>`).join("");
  $$("[data-ipo-tab]").forEach(b=>b.addEventListener("click",()=>{state.ipoTab=b.dataset.ipoTab;renderIpos();}));
  $$("[data-ipo]").forEach((b,index)=>b.addEventListener("click",()=>openIpo(DATA.ipos.filter(i=>i.status===state.ipoTab)[index])));
}
function openIpo(i){openModal(`<div class="modal-hero"><span class="demo-pill">SIMULATED IPO</span><h2 id="modalTitle">${i.company}</h2><p>${i.sector} · ${i.size} issue size</p></div><div class="detail-grid"><div><p class="eyebrow">Company information</p><p>${i.company} is a demonstration issuer created solely to illustrate the ArthCapital IPO research experience. It does not represent a live offer or investment opportunity.</p><h3>Financial highlights</h3><p>Illustrative revenue growth of 18.4% CAGR, improving operating margins and a diversified customer base.</p></div><div><p class="eyebrow">Offer details</p><div class="ratio-grid"><div><span>Price band</span><strong>${i.band}</strong></div><div><span>Lot size</span><strong>${i.lot}</strong></div><div><span>Dates</span><strong>${i.dates}</strong></div><div><span>Listing</span><strong>${i.listing}</strong></div></div></div></div><div class="quarter-table"><p class="eyebrow">Key risk factors</p><p>Customer concentration, execution risk, industry cyclicality and dependence on market conditions. This is educational sample content, not an offer document.</p></div>`);}

function renderResearch() {
  const select=$("#researchCategory"); if(select.options.length===1) select.insertAdjacentHTML("beforeend",[...new Set(DATA.research.map(r=>r.category))].map(c=>`<option>${c}</option>`).join(""));
  const q=$("#researchSearch").value.toLowerCase(),category=select.value,items=DATA.research.filter(r=>(r.title.toLowerCase().includes(q)||r.summary.toLowerCase().includes(q))&&(!category||r.category===category));
  $("#researchGrid").innerHTML=items.map(r=>`<article class="research-card"><span class="category">${r.category}</span><h3>${r.title}</h3><p>${r.summary}</p><footer><span>${r.author} · ${r.date}</span><button type="button" data-research="${r.id}">Read more →</button></footer></article>`).join("");
  $$("[data-research]").forEach(b=>b.addEventListener("click",()=>{const r=DATA.research.find(i=>i.id===Number(b.dataset.research));openModal(`<p class="eyebrow">${r.category}</p><h2 id="modalTitle">${r.title}</h2><p><strong>${r.author}</strong> · ${r.date}</p><div class="detail-grid"><div><p>${r.summary}</p><p>Our base case points to a gradual broadening of growth, but company-level outcomes will remain differentiated. Investors should prioritise balance-sheet quality, execution visibility and valuation discipline rather than extrapolating near-term momentum.</p><p>Policy, commodity prices and global liquidity remain the principal variables to monitor over the coming quarters.</p></div><div><div class="ratio-grid"><div><span>Horizon</span><strong>12–18 months</strong></div><div><span>Region</span><strong>India</strong></div><div><span>Format</span><strong>Insight note</strong></div><div><span>Data</span><strong>Simulated</strong></div></div></div></div>`);}));
}

function renderEconomy(selected=0) {
  $("#indicatorGrid").innerHTML=DATA.indicators.map((i,index)=>`<button type="button" class="indicator-card ${index===selected?"active":""}" data-indicator="${index}"><span>${i[0]}</span><strong>${i[1]}</strong><small>${i[2]}</small></button>`).join("");
  $("#economyChartTitle").textContent=DATA.indicators[selected][0];
  const base=parseFloat(DATA.indicators[selected][1].replace(/[^0-9.]/g,""))||10;
  drawLineChart($("#economyChart"),seededSeries(base*.82,40,.22,selected+2),{grid:true,labels:true,fill:true,color:"#c5a46d",range:"5Y"});
  $$("[data-indicator]").forEach(b=>b.addEventListener("click",()=>renderEconomy(Number(b.dataset.indicator))));
}

function initForms() {
  $("#holdingForm").addEventListener("submit",event=>{event.preventDefault();const fd=new FormData(event.currentTarget),id=Number(fd.get("id"))||Date.now();const holding={id,name:fd.get("name").trim(),ticker:fd.get("ticker").trim().toUpperCase(),quantity:Number(fd.get("quantity")),average:Number(fd.get("average")),current:Number(fd.get("current")),sector:fd.get("sector")};const index=state.holdings.findIndex(h=>h.id===id);if(index>=0)state.holdings[index]=holding;else state.holdings.push(holding);closeModal("#holdingModal");savePortfolio();});
  $("#contactForm").addEventListener("submit",event=>{event.preventDefault();const form=event.currentTarget,fd=new FormData(form),phone=String(fd.get("phone")).replace(/\D/g,"");if(!form.checkValidity()){form.reportValidity();return;}if(!/^[6-9]\d{9}$/.test(phone)){ $("#contactStatus").textContent="Enter a valid 10-digit Indian mobile number.";$("#contactStatus").className="negative";return;}$("#contactStatus").textContent="Thank you. Your demo enquiry has been recorded.";$("#contactStatus").className="positive";form.reset();});
  $("#authForm").addEventListener("submit",event=>{event.preventDefault();const fd=new FormData(event.currentTarget),register=$("[data-auth-tab='register']").classList.contains("active"),name=register?(fd.get("name")||"Investor").trim():"Investor";state.session={name:name||"Investor",email:fd.get("email")};safeStore.set("arth_session",state.session);renderAuth();showToast(register?"Demo profile created.":"Welcome back.");});
  $("#demoLogin").addEventListener("click",()=>{state.session={name:"Demo Investor",email:"demo@arthcapital.in"};safeStore.set("arth_session",state.session);renderAuth();});
  $("#logoutButton").addEventListener("click",()=>{state.session=null;safeStore.set("arth_session",null);renderAuth();});
}
function renderAuth(){
  $("#authGuest").hidden=!!state.session;$("#authProfile").hidden=!state.session;
  if(state.session){$("#profileName").textContent=state.session.name.split(" ")[0];$("#profileEmail").textContent=state.session.email;$("#profileInitial").textContent=state.session.name[0].toUpperCase();}
}
function toggleAuthTab(tab){
  $$("[data-auth-tab]").forEach(b=>b.classList.toggle("active",b.dataset.authTab===tab));
  $(".register-only").hidden=tab!=="register";$(".register-only input").required=tab==="register";
  $("#authTitle").textContent=tab==="register"?"Create your demo profile.":"Welcome back.";
  $("#authForm button[type='submit']").textContent=tab==="register"?"Create demo account":"Secure login";
}

function initEvents() {
  $(".menu-toggle").addEventListener("click",event=>{const open=$(".main-nav").classList.toggle("open");event.currentTarget.setAttribute("aria-expanded",open);});
  $$(".main-nav a").forEach(a=>a.addEventListener("click",()=>$(".main-nav").classList.remove("open")));
  $$("[data-scroll]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.scroll)?.scrollIntoView({behavior:"smooth"})));
  $("#stockSearch").addEventListener("input",renderStocks);$("#sectorFilter").addEventListener("change",renderStocks);$("#stockSort").addEventListener("change",renderStocks);
  $("#watchSearch").addEventListener("input",renderWatchlist);
  $("#fundSearch").addEventListener("input",renderFunds);$("#fundCategory").addEventListener("change",renderFunds);$("#compareFundsButton").addEventListener("click",compareFunds);
  $("#researchSearch").addEventListener("input",renderResearch);$("#researchCategory").addEventListener("change",renderResearch);
  $("#addHoldingButton").addEventListener("click",()=>openHolding());
  $$("[data-close-modal]").forEach(b=>b.addEventListener("click",()=>closeModal()));
  $$("[data-close-holding]").forEach(b=>b.addEventListener("click",()=>closeModal("#holdingModal")));
  $$("[data-open-auth]").forEach(b=>b.addEventListener("click",()=>{$("#authModal").hidden=false;document.body.classList.add("modal-open");}));
  $$("[data-close-auth]").forEach(b=>b.addEventListener("click",()=>closeModal("#authModal")));
  $$("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>toggleAuthTab(b.dataset.authTab)));
  $$("[data-scroll-auth]").forEach(b=>b.addEventListener("click",()=>{closeModal("#authModal");$(b.dataset.scrollAuth).scrollIntoView({behavior:"smooth"});}));
  $$("[data-policy]").forEach(b=>b.addEventListener("click",()=>openModal(`<p class="eyebrow">ArthCapital</p><h2 id="modalTitle">${b.dataset.policy}</h2><p>This demonstration website does not collect or transmit personal financial information. Portfolio, watchlist and demo session data are stored only in your browser using localStorage.</p><p>All market, fund, bond and IPO information shown is simulated for educational and interface demonstration purposes. It is not investment advice or a solicitation to transact.</p>`)));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){$$(".modal:not([hidden])").forEach(m=>closeModal(`#${m.id}`));}});
  window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(redrawCharts,120);});
}
function redrawCharts(){
  const market=charts.marketChart,hero=charts.heroChart,portfolio=charts.portfolioChart,economy=charts.economyChart;
  if(hero)drawLineChart($("#heroChart"),hero.values,hero.options);
  if(market)drawLineChart($("#marketChart"),market.values,market.options);
  if(portfolio)drawLineChart($("#portfolioChart"),portfolio.values,portfolio.options);
  if(economy)drawLineChart($("#economyChart"),economy.values,economy.options);
  renderPortfolio(); calculate();
}

function init() {
  initHome(); renderMarkets(); initChartHover(); renderStocks(); renderWatchlist(); renderPortfolio(); renderFunds(); renderCalculators();
  renderStaticSections(); renderIpos(); renderResearch(); renderEconomy(); initForms(); renderAuth(); initEvents();
}
document.addEventListener("DOMContentLoaded",init);
