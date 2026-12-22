/* Builds LADDER_DATA.whatsNew for the home page "Updated" banner by comparing last week's listings with this week's.
   Usage (browser or node): whatsNew(beforeData, beforeArea, afterData, afterArea, "YYYY-MM-DD")
   where *Data is a LADDER_DATA object and *Area a LADDER_AREA object. Returns {date, summary, items, foot}. */
function whatsNew(b, bA, a, aA, date){
  const list = (xs, and = "and") => xs.length <= 1 ? (xs[0] || "") : xs.length === 2 ? xs.join(` ${and} `) : xs.slice(0, -1).join(", ") + `, ${and} ` + xs[xs.length - 1];
  const _unused = xs => xs.length <= 1 ? (xs[0] || "") : xs.length === 2 ? xs.join(" and ") : xs.slice(0, -1).join(", ") + ", and " + xs[xs.length - 1];
  const plural = (n, one, many) => `${n} ${n === 1 ? one : (many || one + "s")}`;
  const byId = xs => Object.fromEntries((xs || []).map(x => [x.id, x]));
  const full = j => j.type !== "part";
  const bJ = byId(b.jobs), aJ = byId(a.jobs);
  const newFull = a.jobs.filter(j => full(j) && !bJ[j.id]), newPart = a.jobs.filter(j => !full(j) && !bJ[j.id]);
  const goneFull = b.jobs.filter(j => full(j) && !aJ[j.id]).length, gonePart = b.jobs.filter(j => !full(j) && !aJ[j.id]).length;
  const areaName = (area, id) => ((area.rows || []).find(r => r[0] === id) || [id, id])[1];
  const hiring = (data, area) => { const s = new Set();
    (data.departments || []).forEach(d => { if(d.status === "open" || d.status === "rolling") s.add(d.id) });
    Object.entries(area.status || {}).forEach(([id, v]) => { if(v[0] === "open" || v[0] === "rolling") s.add(id) }); return s };
  const deptName = id => { const d = (a.departments || []).find(x => x.id === id) || (b.departments || []).find(x => x.id === id);
    return d ? d.city || d.name : areaName(aA, id) || areaName(bA, id) };
  const hB = hiring(b, bA), hA = hiring(a, aA);
  const started = [...hA].filter(id => !hB.has(id)).map(deptName), stopped = [...hB].filter(id => !hA.has(id)).map(deptName);
  const bP = byId(b.programs), newProg = a.programs.filter(p => !bP[p.id]);
  const opened = a.programs.filter(p => bP[p.id] && p.status === "open" && bP[p.id].status !== "open");
  const sessions = s => new Set((s.sessions || []).map(x => x.d || x.date || JSON.stringify(x)));
  const bC = byId((b.cpat || {}).sites || []); let cpatNew = 0;
  ((a.cpat || {}).sites || []).forEach(s => { const old = bC[s.id] ? sessions(bC[s.id]) : new Set(); sessions(s).forEach(d => { if(!old.has(d)) cpatNew++ }) });
  const ceKey = c => (c.provider || "") + "|" + (c.name || "") + "|" + (c.city || "");
  const bCE = new Set(((b.ce || {}).courses || []).map(ceKey)), ceNew = ((a.ce || {}).courses || []).filter(c => !bCE.has(ceKey(c))).length;
  const bF = byId(b.funding), fundNew = (a.funding || []).filter(f => !bF[f.id]);

  const items = [], sum = [], same = [];
  if(newFull.length){
    const named = newFull.slice(0, 3).map(j => j.dept);
    items.push({h: newFull.length === 1 ? "New Job" : "New Jobs", go: "jobs", link: "View on the Job Board",
      t: newFull.length === 1 ? `${newFull[0].dept} is hiring a ${newFull[0].title}.` : `${plural(newFull.length, "new full-time job")}, including ${list(named)}.`});
    sum.push(`<b>${plural(newFull.length, "new full-time job")}</b>`);
  }
  if(newPart.length){ items.push({h: "Part-Time", go: "jobs", link: "View on the Job Board", t: `${plural(newPart.length, "new part-time or paid-on-call job")}: ${newPart.length > 3 ? newPart.slice(0, 3).map(j => j.dept).join(", ") + ", and more" : list(newPart.map(j => j.dept))}.`});
    sum.push(`<b>${plural(newPart.length, "part-time job")}</b> added`) }
  if(started.length){ items.push({h: "Started Hiring", go: "depts", link: "See Departments", t: `${list(started)}.`});
    sum.push(`<b>${plural(started.length, "department")}</b> started hiring`) }
  if(newProg.length || opened.length){
    const bits = [];
    if(newProg.length) bits.push(`New: ${list(newProg.map(p => `${p.provider} ${p.name}`))}.`);
    if(opened.length) bits.push(`Now taking applications: ${list(opened.map(p => `${p.provider} ${p.name}`))}.`);
    items.push({h: "Classes", go: "classes", link: "Open Class Finder", t: bits.join(" ")});
    sum.push(`<b>${plural(newProg.length + opened.length, "class update")}</b>`);
  } else same.push("class dates");
  if(cpatNew){ items.push({h: "CPAT", go: "classes", link: "See CPAT Dates", t: `${plural(cpatNew, "new CPAT test date")} posted.`}); sum.push(`<b>${plural(cpatNew, "new CPAT date")}</b>`) } else same.push("CPAT dates");
  if(ceNew) items.push({h: "Continuing Education", go: "ce", link: "Browse Courses", t: `${plural(ceNew, "new continuing education class", "new continuing education classes")} added.`});
  if(fundNew.length){ items.push({h: "Funding", go: "funding", link: "See Funding", t: `New: ${list(fundNew.map(f => f.name))}.`}); sum.push(`<b>${plural(fundNew.length, "new funding source")}</b>`) } else same.push("funding");
  const closedBits = [];
  if(goneFull || gonePart) closedBits.push(`${goneFull + gonePart === 1 ? "Posting" : "Postings"} closed: ${[goneFull ? `${goneFull} full-time` : "", gonePart ? `${gonePart} part-time` : ""].filter(Boolean).join(" and ")}.`);
  if(stopped.length) closedBits.push(`${list(stopped)} no longer ${stopped.length === 1 ? "has" : "have"} an open posting.`);
  if(closedBits.length){ items.push({h: "Closed", t: closedBits.join(" ")}); if(goneFull + gonePart) sum.push(`<b>${plural(goneFull + gonePart, "posting")}</b> closed`) }

  const ceCount = ((a.ce || {}).courses || []).length;
  let foot = `Also rechecked this week: ${a.programs.length} training programs, every CPAT site, and ${ceCount} continuing education classes.`;
  if(same.length) foot += ` No changes to ${list(same, "or")}.`;
  return { date, summary: sum.length ? sum.slice(0, 3).join(" · ") : "Listings rechecked. No new jobs or class dates this week.", items, foot };
}
if(typeof module !== "undefined") module.exports = whatsNew;
