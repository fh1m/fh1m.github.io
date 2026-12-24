/** Normalize authored evidence without moving it or changing its native semantics. */
export default function rehypeReading() {
  const element = (tagName, properties, children) => ({ type:"element", tagName, properties, children });
  const text = (node) => node?.type === "text" ? node.value : (node?.children ?? []).map(text).join(" ");
  const tagOf = (node) => node.type === "element" ? node.tagName : node.type === "mdxJsxFlowElement" ? node.name : undefined;
  return (tree) => {
    let codes = 0;
    const visit = (node, section) => {
      const tag = tagOf(node);
      if (tag === "pre" && node.type === "element") {
        node.properties = { ...node.properties, tabIndex:0, role:"region", ariaLabel:`Code ${++codes}${section ? `, in ${section}` : ""}; scroll horizontally if needed` };
        return node;
      }
      if (tag === "table" && node.type === "element") {
        const head = node.children.find((child) => tagOf(child) === "thead");
        const row = head?.children.find((child) => tagOf(child) === "tr");
        const cells = row?.children.filter((child) => tagOf(child) === "th") ?? [];
        for (const cell of cells) { if (text(cell).trim()) cell.properties = { scope:"col", ...cell.properties }; else cell.tagName = "td"; /* an empty corner heads nothing */ }
        const wide = cells.length >= 4;
        const caption = node.children.find((child) => tagOf(child) === "caption"), label = caption ? text(caption).trim() : cells.map((cell) => text(cell).trim()).filter(Boolean).join(", "); /* its own columns name it, so two tables in one section differ */
        return element("div", {
          className:["data-region", ...(wide ? ["data-region--wide"] : [])],
          role:"region", ariaLabel:label || `Data table${section ? `: ${section}` : ""}`, dataColumns:cells.length,
          ...(wide ? { tabIndex:0, style:`--table-columns:${cells.length}` } : {}),
        }, [node]);
      }
      if (tag === "svg") {
        const viewBox = node.properties?.viewBox ?? node.properties?.viewbox ?? node.attributes?.find((a) => a.name === "viewBox")?.value;
        const [, , width, height] = String(viewBox ?? "").trim().split(/[ ,]+/).map(Number);
        const at = (n, name) => n.attributes?.find((a) => a.name === name);
        const fold = at(node, "data-fold")?.value; /* the parts a phone stacks; the whole drawing stays for wide screens and screen readers */
        const parts = fold ? String(fold).split("|").map((view) => {
          const copy = structuredClone({ ...node, position: undefined }); at(copy, "viewBox").value = view.trim();
          copy.attributes = copy.attributes.filter((a) => !["role", "aria-labelledby", "data-fold"].includes(a.name)).concat({ type:"mdxJsxAttribute", name:"aria-hidden", value:"true" });
          copy.children = copy.children.filter((c) => !["title", "desc", "defs"].includes(tagOf(c)) && !(c.name && ["title", "desc", "defs", "style"].includes(c.name)));
          return copy;
        }) : [];
        return element("div", {
          className:["diagram-region", ...(fold ? ["diagram-fold"] : [])], tabIndex:0, role:"region",
          ariaLabel:`Technical diagram${section ? `: ${section}` : ""}; scroll horizontally if needed`,
          ...(width > 0 && height > 0 ? { style:`--diagram-width:${width / 16}rem;--diagram-aspect:${width / height}` } : {}),
        }, [node, ...parts]);
      }
      if (node.children) {
        let heading = section;
        node.children = node.children.map((child) => {
          if (/^h[1-6]$/.test(tagOf(child) ?? "")) heading = text(child).trim();
          return visit(child, heading);
        });
      }
      return node;
    };
    visit(tree, "");
  };
}
