/** A passkey sign-in with real keys: a P-256 pair made in this tab, a challenge, a signature, and the checks a server makes. Nothing leaves the page. */
import { buttons, readout } from "./ui";
const enc = new TextEncoder(), hex = (b: Uint8Array, n = 8) => [...b.slice(0, n)].map((x) => x.toString(16).padStart(2, "0")).join(" ") + " …", sha = async (b: BufferSource) => new Uint8Array(await crypto.subtle.digest("SHA-256", b));
type Note = { client: string; auth: Uint8Array; sig: ArrayBuffer };
export async function mount(el: HTMLElement) {
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]), pub = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  const HOME = "https://passless.example", rp = await sha(enc.encode("passless.example")); let count = 0, kept = 0, last: Note | undefined, busy = false;
  const view = document.createElement("div"); view.className = "duo"; view.innerHTML = `<div><p class="duo-name">Your device</p><p>Private key: <b>stays here</b></p><p>Signs: <code data-a>nothing yet</code></p><p>Signature: <code data-s>nothing yet</code></p></div><i aria-hidden="true"></i><div><p class="duo-name">The server</p><p>Has your public key: <code>${hex(pub, 6)}</code></p><p>Passwords stored: <b>0</b></p><ol class="checks"></ol></div>`; el.append(view);
  const wire = view.querySelector("i")!, list = view.querySelector("ol")!, say = readout(el);
  const sign = async (challenge: string, origin: string): Promise<Note> => { const client = JSON.stringify({ type: "webauthn.get", challenge, origin }), auth = new Uint8Array(37); auth.set(rp); auth[32] = 5; new DataView(auth.buffer).setUint32(33, ++count); const c = await sha(enc.encode(client)), msg = new Uint8Array(69); msg.set(auth); msg.set(c, 37); return { client, auth, sig: await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, pair.privateKey, msg) }; };
  const judge = async (n: Note, want: string) => { const c = JSON.parse(n.client), h = await sha(enc.encode(n.client)), msg = new Uint8Array(69); msg.set(n.auth); msg.set(h, 37); const num = new DataView(n.auth.buffer).getUint32(33); return [["The question is the one I just asked", c.challenge === want], ["It was answered on my site", c.origin === HOME], ["The signature matches the key", await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pair.publicKey, n.sig, msg)], ["The counter went up", num > kept]] as [string, boolean][]; };
  const go = async (how: "fair" | "replay" | "fake" | "bent") => {
    if (busy) return; busy = true; const want = hex(crypto.getRandomValues(new Uint8Array(32)), 12); let n = how === "replay" && last ? last : await sign(want, how === "fake" ? "https://passIess.example" : HOME);
    if (how === "bent") { const a = n.auth.slice(); a[35] ^= 1; n = { ...n, auth: a }; }
    view.querySelector("[data-a]")!.textContent = `${JSON.parse(n.client).origin.slice(8)}, ${JSON.parse(n.client).challenge.slice(0, 11)} …`; view.querySelector("[data-s]")!.textContent = hex(new Uint8Array(n.sig), 6);
    wire.classList.remove("send"); void wire.offsetWidth; wire.classList.add("send"); const r = await judge(n, want), ok = r.every((x) => x[1]); list.innerHTML = r.map(([t, y], i) => `<li data-ok="${y}" style="--i:${i}">${t}</li>`).join("");
    if (ok) { kept = new DataView(n.auth.buffer).getUint32(33); last = n; }
    say(ok ? "<b>You’re in.</b> A fresh question, a fresh signature. There was no password to steal." : how === "replay" ? "<b>Refused.</b> The signature is real, but it answers an old question." : how === "fake" ? "<b>Refused.</b> Look at the address again. One letter is a capital i. You might miss it. The signature can’t." : "<b>Refused.</b> One bit changed on the way, and the signature no longer fits."); busy = false;
  };
  buttons(el, [{ label: "Sign in", on: () => go("fair") }, { label: "Send the last one again", on: () => last ? go("replay") : go("fair") }, { label: "Sign in on a look-alike site", on: () => go("fake") }, { label: "Change one bit", on: () => go("bent") }], "Ways to sign in"); await go("fair");
}
