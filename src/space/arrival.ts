export const arrivals = [
  { id: "duburi", chapter: "Underwater · team", title: "How Duburi learned to see", href: "/notes/duburi/", image: "/media/archive/duburi-dry-land.webp", alt: "The Duburi team vehicle on dry land", caption: "Duburi, on dry land. A team vehicle." },
  { id: "aerd", chapter: "Air · team", title: "Before the water, a rocket", href: "/notes/rockets/", image: "/media/aerd/cover.webp", alt: "The AERD team with a weather balloon", caption: "The AERD team and a weather balloon." },
  { id: "e-bhapa", chapter: "Land · experiment", title: "A robot named E-Bhapa", href: "/notes/e-bhapa/", image: "/media/e-bhapa/robot-preview.webp", alt: "E-Bhapa, an experimental robot", caption: "E-Bhapa: a small robot, revisited honestly." },
  { id: "den", chapter: "The workshop · daily tools", title: "The machines behind the machines", href: "/notes/workshop/", image: "/media/den/arete-main.webp", alt: "Code and project documentation on the Den workstation", caption: "The Den: a place to build and investigate." },
  { id: "teahouse", chapter: "The person behind the work", title: "A life, so far", href: "/log/", image: "/media/own/fahim.webp", alt: "Fahim outdoors by the coast", caption: "A moment away from the workbench." },
] as const;

/** Keep a subject stable within the tab; avoid its immediate predecessor on a new visit. */
export function chooseArrival() {
  try {
    const current = sessionStorage.getItem("fh1m-arrival");
    const saved = arrivals.find((subject) => subject.id === current);
    if (saved) return saved;
    const last = localStorage.getItem("fh1m-last-arrival");
    const choices = arrivals.filter((subject) => subject.id !== last);
    const subject = choices[Math.floor(Math.random() * choices.length)];
    sessionStorage.setItem("fh1m-arrival", subject.id);
    localStorage.setItem("fh1m-last-arrival", subject.id);
    return subject;
  } catch {
    return arrivals[Math.floor(Math.random() * arrivals.length)];
  }
}
