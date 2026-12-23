/** What someone on the same network sees: your sentence, or AES-256-GCM. Real encryption, done in this tab. */
import { buttons, readout } from "./ui";
export async function mount(el: HTMLElement) {
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]), enc = new TextEncoder(); let sealed = true, bent = false, turn = 0;
  const label = document.createElement("label"); label.className = "say-it"; label.innerHTML = `Say something<input type="text" maxlength="60" value="Meet me at the pool at nine" autocomplete="off" spellcheck="false">`; el.append(label); const input = label.querySelector("input")!;
  const wire = document.createElement("pre"); wire.className = "bytes"; wire.setAttribute("aria-label", "The bytes on the wire"); el.append(wire); const say = readout(el);
  const draw = async () => {
    const my = ++turn, plain = enc.encode(input.value || " "); let bytes = plain, got = input.value;
    if (sealed) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain)); bytes = new Uint8Array(12 + c.length); bytes.set(iv); bytes.set(c, 12); if (bent) bytes[14] ^= 1; try { got = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, bytes.slice(12))); } catch { got = ""; } }
    else if (bent) { bytes = plain.slice(); bytes[0] ^= 1; got = new TextDecoder().decode(bytes); }
    if (my !== turn) return; const rows: string[] = []; for (let i = 0; i < bytes.length; i += 12) { const r = [...bytes.slice(i, i + 12)]; rows.push(`<span>${r.map((b, k) => { const t = b.toString(16).padStart(2, "0"); return bent && i + k === (sealed ? 14 : 0) ? `<mark>${t}</mark>` : t; }).join(" ").replace(/$/, "   ".repeat(12 - r.length))}</span>  <b>${r.map((b) => b > 31 && b < 127 ? String.fromCharCode(b).replace("&", "&amp;").replace("<", "&lt;") : "·").join("")}</b>`); }
    wire.innerHTML = rows.join("\n"); const safe = got.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    say(sealed ? bent ? "<b>The other side refuses it.</b> One bit changed on the way, so the whole message is thrown out." : `The other side reads: <b>${safe}</b>. On the wire it’s noise, plus 28 bytes that prove nobody touched it.` : bent ? `The other side reads: <b>${safe}</b>. Somebody changed your message and nothing noticed.` : "Anyone on the same Wi-Fi reads that. So did I, in Wireshark.");
  };
  input.addEventListener("input", draw); buttons(el, [{ label: "In the clear", pressed: false, on: () => { sealed = false; draw(); } }, { label: "Encrypted", pressed: true, on: () => { sealed = true; draw(); } }], "How it is sent");
  const [b] = buttons(el, [{ label: "Change one bit on the way", on: () => { bent = !bent; b.textContent = bent ? "Leave it alone" : "Change one bit on the way"; draw(); } }]); await draw();
}
