// "How it works": files in a pod, and the apps that use them.
//   machines: the example files.   apps: each names the lines of the file it uses ("reads").
//   wishes:   the buttons. Each one points to one or two apps in the graph.
{
  const lines = [["name", "Machine"], ["photo", "Photo"], ["size", "Work area"], ["materials", "Materials"], ["place", "Where"], ["training", "Training"], ["state", "Condition"], ["service", "Last service"]];
  const machines = {
    laser: {
      name: "Laser cutter", size: "600 × 400 mm", materials: "Wood, acrylic, card", place: "Workshop, room 2", training: "Needed, 2 hours", state: "Working", service: "3 November",
      photo: `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 26h104v32H8zM18 58v8M102 58v8M14 26l10-18h72l10 18"/><path class="hot" d="M60 20v22M52 42h16"/><circle cx="100" cy="36" r="3"/></svg>`,
      need: "cut wood", verb: "cut", part: "Side panel, plywood, 500 × 300 mm", next: "3 February", manual: "Lens cleaning, page 14", km: "1.2 km"
    },
    printer: {
      name: "3D printer", size: "220 × 220 × 250 mm", materials: "PLA, PETG, TPU", place: "Workshop, room 1", training: "Needed, 1 hour", state: "Working", service: "12 December",
      photo: `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M28 64V6h64v58M20 64h80M28 22h64M40 56h40"/><path d="M54 16h12v12H54z"/><path class="hot" d="M60 28v8M50 56V44h20v12"/></svg>`,
      need: "print a spare part", verb: "print", part: "Cable bracket, PETG, 80 × 40 × 30 mm", next: "12 March", manual: "Changing the nozzle, page 9", km: "1.2 km"
    }
  };
  const u = (t) => `<mark>${t}</mark>`; // text that comes straight from the file
  const low = (t) => t[0].toLowerCase() + t.slice(1);
  const apps = {
    map: { name: "The map", reads: ["name", "photo", "size", "materials"], why: (m) => `Someone nearby needs to ${m.need}. They search, and find you.`,
      art: (m) => `<div class="pinrow"><span class="pin"></span><div><b>Your space</b><br>${u(m.name)}<br>${u(m.size)}<br>${u(m.materials)}</div></div>` },
    finder: { name: "Machine finder", reads: ["name", "size", "materials", "state"], why: () => "Search every lab in a network by what a machine can do.",
      art: (m) => `<p>${u(m.name)} ${u(m.size)}</p><p>Your space, ${m.km} away, ${u(low(m.state))}</p>` },
    inventory: { name: "Inventory", reads: ["name", "photo", "place", "state"], why: () => "Every machine and tool, where it is and whether it works.",
      art: (m, o) => `<table><tr><td>${u(m.name)}</td><td>${u(m.place)}</td><td>${u(m.state)}</td></tr><tr class="dim"><td>${o.name}</td><td>${o.place}</td><td>${o.state}</td></tr></table>` },
    booking: { name: "Booking", reads: ["name", "place", "training", "state"], why: () => "Members see free slots. The app already knows who needs training first.",
      art: (m) => `<p><b>${u(m.name)}</b> ${u(m.place)}</p><div class="slots"><span>10:00</span><span class="full">12:00 taken</span><span>14:00</span></div><p>Training: ${u(low(m.training))}</p>` },
    netbooking: { name: "Network booking", reads: ["name", "place", "training"], why: () => "Members of other labs in your network can book it too, if you agree.",
      art: (m) => `<p>${u(m.name)} in your space</p><div class="slots"><span>Tue 14:00</span><span>Thu 9:00</span></div><p>Training: ${u(low(m.training))}</p>` },
    training: { name: "Training", reads: ["name", "photo", "materials", "training"], why: () => "A newcomer sees what they can make here, and what to learn first.",
      art: (m) => `<ul class="ticks"><li class="done">House rules signed</li><li>${u(m.name)} training: ${u(low(m.training))}</li><li>Then ${m.verb} ${u(m.materials)}</li></ul>` },
    access: { name: "Access", reads: ["name", "training", "state"], why: () => "Who may switch it on today, with a clear reason when the answer is no.",
      art: (m) => `<p><b>${u(m.name)}</b></p><p>Not yet. Training ${u(low(m.training))}</p>` },
    maintenance: { name: "Maintenance", reads: ["name", "place", "state", "service"], why: () => "The next service follows from the last one. A fault reported here also stops new bookings.",
      art: (m) => `<div class="line"><span>Serviced<br>${u(m.service)}</span><i></i><span>Next check<br><b>${m.next}</b></span></div><p>${u(m.name)} ${u(m.place)}</p>` },
    docs: { name: "Machine documentation", reads: ["name", "photo", "place"], why: () => "Manuals, settings and safety notes, next to the machine they belong to.",
      art: (m) => `<p><b>${u(m.name)}</b> ${u(m.place)}</p><p>${m.manual}</p>` },
    ohm: { name: "Open Hardware Manager", reads: ["name", "size", "materials", "state"], why: () => "A creator has a design to produce. The app looks for the places that can make each part.",
      art: (m) => `<p>${m.part}</p><p class="match">Fits your ${u(m.name)} ${u(m.size)}</p>` },
    yours: { name: "Your app", reads: [], why: () => "Energy use? Lending between labs? Machines a school class can use? The information is already in the pod.",
      art: () => `<p><a class="btn" href="#need">See how a new app gets made</a></p>` }
  };
  const wishes = [["Be found", "map", "finder"], ["Know what I have", "inventory"], ["Take bookings", "booking", "netbooking"], ["Welcome new members", "training", "access"], ["Look after it", "maintenance", "docs"], ["Join a supply chain", "ohm"], ["Something else", "yours"]];
  const sides = [["map", "finder", "inventory", "booking", "netbooking"], ["training", "access", "maintenance", "docs", "ohm"]];
  const labels = { live: "Live", testing: "In testing", progress: "In progress", planned: "Planned", idea: "Idea" };
  const el = (id) => document.getElementById(id);
  const inLibrary = (id) => MOM_APPS.find((a) => a.name === apps[id].name);
  let machine = "laser", app = "map";

  el("files").innerHTML = Object.entries(machines).map(([id, m]) => `<article class="file" data-file="${id}"><h3><button type="button" id="file-${id}">${m.name}</button></h3>` +
    `<dl>${lines.map(([k, l]) => `<div data-f="${k}"><dt>${l}</dt><dd>${m[k]}</dd></div>`).join("")}</dl></article>`).join("");
  el("wishes").innerHTML = wishes.map(([label, first], i) => `<button type="button" id="wish-${first}" data-wish="${i}">${label}</button>`).join("");
  const node = (id) => { const s = inLibrary(id)?.status; return `<button type="button" id="node-${id}" class="node ${s || "own"}" data-app="${id}">${apps[id].name}</button>`; };
  el("graph").innerHTML = `<svg id="links" aria-hidden="true"></svg><div class="side">${sides[0].map(node).join("")}</div>` +
    `<div class="hub-pod"><p>Your pod</p>${Object.entries(machines).map(([id, m]) => `<button type="button" class="leaf" id="leaf-${id}" data-file="${id}">${m.name}</button>`).join("")}</div>` +
    `<div class="side">${sides[1].map(node).join("")}</div>${node("yours")}<button type="button" id="more" class="more"></button>`;

  // Lines go from the chosen file to every app. They are drawn again whenever the layout changes.
  const draw = () => {
    const g = el("graph").getBoundingClientRect(), f = el(`leaf-${machine}`).getBoundingClientRect(), lit = litApps();
    const path = (id) => {
      const n = el(`node-${id}`).getBoundingClientRect(), fy = f.top + f.height / 2 - g.top, ny = n.top + n.height / 2 - g.top;
      if (n.left < f.right && n.right > f.left) { const x = f.left + f.width / 2 - g.left; return `M${x} ${f.bottom - g.top}V${n.top - g.top}`; }
      const left = n.right <= f.left, a = (left ? f.left : f.right) - g.left, b = (left ? n.right : n.left) - g.left, c = (a + b) / 2;
      return `M${a} ${fy}C${c} ${fy} ${c} ${ny} ${b} ${ny}`;
    };
    const ids = Object.keys(apps).filter((id) => el(`node-${id}`).offsetParent).sort((a, b) => lit.includes(a) - lit.includes(b));
    el("links").innerHTML = ids.map((id) => `<path class="${lit.includes(id) ? "lit" : ""}" d="${path(id)}"/>`).join("");
  };
  const litApps = () => wishes.find((w) => w.includes(app, 1)).slice(1);

  const show = () => {
    const m = machines[machine], other = machines[machine === "laser" ? "printer" : "laser"], a = apps[app], lib = inLibrary(app), lit = litApps();
    for (const c of document.querySelectorAll("#files .file")) {
      const mine = c.dataset.file === machine;
      c.classList.toggle("chosen", mine);
      c.querySelector("button").setAttribute("aria-pressed", String(mine));
      for (const l of c.querySelectorAll("[data-f]")) l.classList.toggle("on", mine && a.reads.includes(l.dataset.f));
    }
    for (const b of document.querySelectorAll("#graph .leaf")) b.setAttribute("aria-pressed", String(b.dataset.file === machine));
    for (const b of el("wishes").children) b.setAttribute("aria-pressed", String(wishes[b.dataset.wish].includes(app, 1)));
    for (const b of document.querySelectorAll("#graph .node")) { b.classList.toggle("lit", lit.includes(b.dataset.app)); b.setAttribute("aria-pressed", String(b.dataset.app === app)); }
    el("ask").textContent = `What do you want to do with your ${machine === "laser" ? "laser cutter" : "3D printer"}?`;
    el("view").className = `view ${app}`;
    el("view").innerHTML = `<h3>${a.name}${lib ? ` <span class="tag">${labels[lib.status]}</span>` : ""}</h3><p>${a.why(m)}</p><div class="screen">${a.art(m, other)}</div>` +
      (lib ? `<p class="go">${lib.link ? `<a href="${lib.link}">${lib.linkText}</a>` : ""}<a href="#apps" data-find="${lib.name}">See it in the library</a></p>` : "");
    more();
    draw();
  };
  // On a phone the graph shows only the apps that fit the wish. This button opens the full list.
  const more = () => {
    const all = el("graph").classList.contains("all");
    el("more").textContent = all ? "Show fewer apps" : `Show ${Object.keys(apps).length - litApps().length} more apps`;
    el("more").setAttribute("aria-expanded", String(all));
  };
  el("more").addEventListener("click", () => { el("graph").classList.toggle("all"); more(); draw(); });
  el("once").addEventListener("click", (e) => {
    const t = e.target.closest("[data-find],[data-wish],[data-app],[data-file]");
    if (!t) return;
    if (t.dataset.find) { const s = el("app-search"); s.value = t.dataset.find; s.dispatchEvent(new Event("input", { bubbles: true })); return; }
    if (t.dataset.wish) app = wishes[t.dataset.wish][1];
    if (t.dataset.app) app = t.dataset.app;
    if (t.dataset.file) machine = t.dataset.file;
    show();
    // On a narrow screen the app's view sits below the graph: bring it into sight.
    if (t.dataset.app && matchMedia("(max-width:1080px)").matches) el("view").scrollIntoView({ block: "nearest" });
  });
  // The example network: the same places as the big map, with a few of them picked out.
  const dots = MOM_MAP.listed.match(/M[^M]+/g);
  el("netmap").innerHTML = `<path class="land" d="${MOM_MAP.land}"/><path class="rest" d="${dots.join("")}"/><path class="members" d="${dots.filter((_, i) => i % 9 === 0).join("")}"/>`;

  show();
  new ResizeObserver(draw).observe(el("graph"));
  document.fonts?.ready.then(draw);
}
