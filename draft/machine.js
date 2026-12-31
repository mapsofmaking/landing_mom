// The "one record, many uses" example. Each use names the fields of the record it reads.
{
  const record = [
    ["name", "Machine", "Laser cutter"],
    ["photo", "Photo", ""],
    ["size", "Work area", "600 × 400 mm"],
    ["materials", "Materials", "Wood, acrylic, card"],
    ["place", "Where", "Workshop, room 2"],
    ["training", "Training", "Needed, 2 hours"],
    ["state", "Condition", "Working"],
    ["service", "Last service", "3 November"]
  ];
  const laser = `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 26h104v32H8zM18 58v8M102 58v8M14 26l10-18h72l10 18"/><path d="M30 20h60"/><path class="hot" d="M60 20v22M52 42h16"/><circle cx="100" cy="36" r="3"/></svg>`;
  const v = Object.fromEntries(record.map(([k, , t]) => [k, t]));
  const u = (t) => `<mark>${t}</mark>`; // text that comes straight from the record
  const uses = [
    { id: "map", label: "Be found on the map", app: "The map", status: "Live", reads: ["name", "photo", "size", "materials"],
      why: "Someone nearby needs to cut wood. They search, and find you.",
      art: `<div class="pinrow"><span class="pin"></span><div><b>Your space</b><br>${u(v.name)}, ${u(v.size)}<br>${u(v.materials)}</div></div>` },
    { id: "inventory", label: "Know what I have", app: "Inventory", status: "In testing", reads: ["name", "photo", "place", "state"],
      why: "Every machine and tool, where it is and whether it works.",
      art: `<table><tr><td>${u(v.name)}</td><td>${u(v.place)}</td><td>${u(v.state)}</td></tr><tr class="dim"><td>3D printer</td><td>Workshop, room 1</td><td>Working</td></tr><tr class="dim"><td>Drill press</td><td>Wood shop</td><td>Broken belt</td></tr></table>` },
    { id: "booking", label: "Take bookings", app: "Booking", status: "Planned", reads: ["name", "place", "training", "state"],
      why: "Members see free slots. The app already knows who needs training first.",
      art: `<p><b>${u(v.name)}</b>, ${u(v.place)}</p><div class="slots"><span>10:00</span><span class="full">12:00 taken</span><span>14:00</span><span>16:00</span></div><p>Training: ${u(v.training)}</p>` },
    { id: "members", label: "Welcome new members", app: "Training", status: "Planned", reads: ["name", "photo", "materials", "training"],
      why: "A newcomer sees what they can make here, and what to learn first.",
      art: `<ul class="ticks"><li class="done">House rules signed</li><li>${u(v.name)}: training ${u(v.training.toLowerCase())}</li><li>Then cut ${u(v.materials.toLowerCase())}</li></ul>` },
    { id: "maintenance", label: "Plan maintenance", app: "Maintenance", status: "Planned", reads: ["name", "place", "state", "service"],
      why: "The next service follows from the last one. A fault reported here also stops new bookings.",
      art: `<div class="line"><span>Serviced<br>${u(v.service)}</span><i></i><span>Next check<br><b>3 February</b></span></div><p>${u(v.name)}, ${u(v.place)}</p>` },
    { id: "ohm", label: "Join a supply chain", app: "Open Hardware Manager", status: "In progress", reads: ["name", "size", "materials", "state"],
      why: "A creator has a design to produce. The app looks for the places that can make each part.",
      art: `<p>Part: side panel, plywood, 500 × 300 mm</p><p class="match">Fits your ${u(v.name.toLowerCase())}, ${u(v.size)}</p>` },
    { id: "yours", label: "Your idea", app: "A view nobody has made yet", status: "", reads: [],
      why: "Energy use? Lending between labs? Machines a school class can use? The data is already there.",
      art: `<p><a href="#need">See how a new app gets made</a></p>` }
  ];
  const el = (id) => document.getElementById(id);
  el("record").innerHTML = `<p class="hand">One file</p><dl>${record.map(([k, l, t]) => `<div data-f="${k}"><dt>${l}</dt><dd>${k === "photo" ? laser : t}</dd></div>`).join("")}</dl><p class="where">Documented one time, kept in your pod</p>`;
  el("pick").innerHTML = uses.map((x) => `<button type="button" id="use-${x.id}" data-use="${x.id}">${x.label}</button>`).join("");
  const show = (id) => {
    const x = uses.find((y) => y.id === id);
    for (const b of el("pick").children) b.setAttribute("aria-pressed", String(b.dataset.use === id));
    for (const f of el("record").querySelectorAll("[data-f]")) f.classList.toggle("on", x.reads.includes(f.dataset.f));
    el("view").className = `view ${id}`;
    el("view").innerHTML = `<h3>${x.app}${x.status ? ` <span class="tag ${{ Live: "live", "In testing": "testing", "In progress": "progress", Planned: "planned" }[x.status]}">${x.status}</span>` : ""}</h3><p>${x.why}</p><div class="screen">${x.art}</div>` +
      (x.reads.length ? `<p class="reads">Reads ${x.reads.length} lines of the same file. No data re-entry.</p>` : "");
  };
  el("pick").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.use); });
  show("map");
}
