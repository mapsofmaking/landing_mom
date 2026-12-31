{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // Hero map
  $("land").setAttribute("d", MOM_MAP.land);
  $("listed").setAttribute("d", MOM_MAP.listed);
  $("own").setAttribute("d", MOM_MAP.own);

  // Shapes shared by the drawings
  const person = (x, y) => `<circle cx="${x}" cy="${y - 13}" r="8"/><path d="M${x - 14} ${y + 16}a14 15 0 0 1 28 0z"/>`;
  const pod = (x, y) => `<g class="pod"><rect x="${x - 21}" y="${y - 24}" width="42" height="48" rx="3"/><circle cx="${x + 11}" cy="${y}" r="3.5"/><path d="M${x - 11} ${y - 12}h15M${x - 11} ${y - 5}h10"/></g>`;
  const line = (a, b, c, d) => `<path class="ln" d="M${a} ${b}L${c} ${d}"/>`;

  // The library
  const kinds = [
    { id: "edition", name: "Edition apps", text: "You edit what is in your own pod. Nobody else sees it unless you share it.",
      art: person(60, 60) + line(84, 60, 196, 60) + pod(220, 60) },
    { id: "collaborative", name: "Collaborative apps", text: "A group works in one shared pod. The group decides who may read and write.",
      art: person(40, 26) + person(84, 62) + person(40, 98) + line(62, 26, 196, 54) + line(106, 62, 196, 62) + line(62, 98, 196, 70) + pod(220, 62) },
    { id: "federation", name: "Federation apps", text: "One app reads what many pods choose to share, and shows what no single place could show alone.",
      art: pod(36, 28) + pod(92, 62) + pod(36, 98) + line(60, 28, 196, 54) + line(116, 62, 196, 62) + line(60, 98, 196, 70) + `<circle class="hub" cx="222" cy="62" r="25"/><path class="ln" d="M210 66l8 8 17-22"/>` }
  ];
  const status = { live: "Live", testing: "In testing", progress: "In progress", planned: "Planned", idea: "Idea" };
  const who = { person: "a person", space: "a space", network: "a network" };
  const list = (a) => a.length < 3 ? a.join(" or ") : `${a.slice(0, -1).join(", ")} or ${a[a.length - 1]}`;

  const row = (a) => `<li><h3>${esc(a.name)} <span class="tag ${a.status}">${status[a.status]}</span></h3><p>${esc(a.does)}</p>` +
    `<p class="for">For ${list(a.for.map((w) => who[w]))}${a.link ? ` · <a href="${esc(a.link)}">${esc(a.linkText)}</a>` : ""}</p></li>`;

  const draw = () => {
    const q = $("app-search").value.trim().toLowerCase(), w = $("app-for").value, s = $("app-status").value;
    const hit = MOM_APPS.filter((a) => (!w || a.for.includes(w)) && (!s || a.status === s) &&
      q.split(/\s+/).every((t) => `${a.name} ${a.does} ${a.type}`.toLowerCase().includes(t)));
    $("count").textContent = hit.length === MOM_APPS.length ? `${hit.length} apps, ${hit.filter((a) => a.status === "live").length} of them live` : `${hit.length} of ${MOM_APPS.length} apps`;
    const filtered = Boolean(q || w || s);
    $("kinds").innerHTML = kinds.map((k) => {
      const mine = hit.filter((a) => a.type === k.id);
      const now = mine.filter((a) => a.status !== "planned" && a.status !== "idea"), later = mine.length - now.length;
      const names = now.map((a) => esc(a.name)).join(", ");
      const short = !mine.length ? "No match" : [names, later ? `${later} ${names ? "more " : ""}to come` : ""].filter(Boolean).join(", and ");
      const isOpen = filtered ? mine.length > 0 : opened.has(k.id);
      return `<details class="kind ${k.id}" id="${k.id}"${isOpen ? " open" : ""}><summary><svg viewBox="0 0 260 124" aria-hidden="true">${k.art}</svg>` +
        `<span class="what"><strong>${k.name}</strong><span>${k.text}</span></span><span class="short"><b>${mine.length} ${mine.length === 1 ? "app" : "apps"}</b><span>${short}</span></span><i class="turn" aria-hidden="true"></i></summary>` +
        (mine.length ? `<ul>${mine.map(row).join("")}</ul>` : `<p class="none">No ${k.name.toLowerCase()} match these filters.</p>`) + `</details>`;
    }).join("");
  };
  // Remember which kinds the visitor opened, so that clearing a search brings them back.
  const opened = new Set();
  $("kinds").addEventListener("click", (e) => {
    const d = e.target.closest("summary")?.parentElement;
    if (d) d.open ? opened.delete(d.id) : opened.add(d.id);
  });
  $("filters").addEventListener("submit", (e) => e.preventDefault());
  $("filters").addEventListener("input", draw);
  draw();
}
