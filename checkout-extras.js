/* =====================================================
   CHECKOUT EXTRAS: delivery address + mapa + Cash/GCash
   Load after script.js (see cart.html)
===================================================== */

/* ---- PALITAN ITO ---- */
const KF_GCASH = {
    name: "DENMART P.",
    number: "0927 642 1234",
    qr: "gcash-qr.png.jpg"
};
const KF_DOWNPAYMENT_PERCENT = 50; // dapat pareho ng KF_DOWNPAYMENT_PERCENT sa API/db.php
const KF_MAP_CENTER = [14.8864, 120.8560]; // lokasyon ng bakery
/* --------------------- */

const KF_ADDR_KEY = "kf_addresses";

const kfEsc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

function kfLoadAddrs() {
    try {
        const a = JSON.parse(localStorage.getItem(KF_ADDR_KEY));
        return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
}

function kfSaveAddrs(a) {
    try { localStorage.setItem(KF_ADDR_KEY, JSON.stringify(a)); } catch (e) {}
}

let kfLeafletPromise = null;
function kfLoadLeaflet() {
    if (window.L) return Promise.resolve();
    if (kfLeafletPromise) return kfLeafletPromise;
    kfLeafletPromise = new Promise((resolve, reject) => {
        const css = document.createElement("link");
        css.rel = "stylesheet";
        css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
        document.head.appendChild(css);
        const js = document.createElement("script");
        js.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
        js.onload = resolve;
        js.onerror = () => { kfLeafletPromise = null; reject(); };
        document.head.appendChild(js);
    });
    return kfLeafletPromise;
}

/* Dagdag sa resibo: address at payment */
function kfInjectReceipt(order) {
    const c = document.getElementById("receipt-container");
    if (!c || !c.children[1]) return;
    const row = (l, v) => `
        <div style="display:flex;justify-content:space-between;gap:15px;">
            <span>${l}</span>
            <span style="text-align:right;max-width:210px;word-break:break-word;">${v}</span>
        </div>`;
    let html = row("DELIVER TO", kfEsc(order.street) + (order.unit ? ", " + kfEsc(order.unit) : ""));
    if (order.deliveryInstruction) html += row("INSTRUCTION", kfEsc(order.deliveryInstruction));
    html += row("CONTACT NO.", kfEsc(order.contactNumber));
    html += row("PAYMENT", order.paymentMethod === "GCash" ? "GCash (full payment)" : "Cash (downpayment)");
    if (order.gcashReference) html += row("REFERENCE NO.", kfEsc(order.gcashReference));
    c.children[1].insertAdjacentHTML("beforeend", html);
}

/* Pinapalitan nito ang openCheckoutModal ng script.js */
function openCheckoutModal() {

    const old = document.getElementById("checkout-modal");
    if (old) old.remove();

    const total = cart.reduce(
        (t, i) => t + Number(i.price || 0) * Number(i.quantity || 1), 0
    );

    const downpayment = Math.round(total * KF_DOWNPAYMENT_PERCENT) / 100;
    const balance = Math.round((total - downpayment) * 100) / 100;

    const S = {
        addrs: kfLoadAddrs(), sel: null,
        last: "", first: "", middle: "", suffix: "", ref: "",
        notes: "", contact: "", pin: null, receipt: null, method: null
    };
    if (S.addrs.length) S.sel = S.addrs.length - 1;

    const modal = document.createElement("div");
    modal.id = "checkout-modal";
    document.body.appendChild(modal);

    let map = null, marker = null;
    const $id = id => document.getElementById(id);

    const LABEL = "display:block;color:#3E3028;font-size:13px;font-weight:600;margin:14px 0 7px;";
    const FIELD = "width:100%;padding:12px;border:1px solid #E5DBCE;border-radius:5px;background:#FFF;color:#3E3028;font-family:inherit;outline:none;box-sizing:border-box;";
    const GHOST = "flex:1;padding:13px;background:#E9DFD0;color:#3E3028;border:1px solid #E5DBCE;border-radius:5px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;";
    const BOX = "display:flex;gap:10px;align-items:flex-start;padding:12px;border:1px solid #E5DBCE;border-radius:8px;background:#FFF;margin-bottom:10px;cursor:pointer;";

    function shell(inner) {
        modal.innerHTML = `
            <div style="position:fixed;inset:0;background:rgba(62,48,40,.60);display:flex;align-items:flex-start;justify-content:center;padding:20px;z-index:9998;overflow-y:auto;">
                <div style="width:470px;max-width:100%;margin:auto;background:#F8F5EF;border:1px solid #E5DBCE;border-radius:10px;padding:28px;box-shadow:0 20px 60px rgba(0,0,0,.22);">
                    ${inner}
                </div>
            </div>`;
    }

    const title = t => `<h2 style="font-family:Georgia,serif;font-size:26px;color:#3E3028;margin:0 0 6px;">${t}</h2>`;

    /* ---------- 1. LISTAHAN NG ADDRESS ---------- */
    function viewList() {
        const list = S.addrs.map((a, i) => `
            <label style="${BOX}${i === S.sel ? "border-color:#795548;" : ""}">
                <input type="radio" name="kf-addr" value="${i}" ${i === S.sel ? "checked" : ""} style="margin-top:4px;">
                <span style="flex:1;color:#3E3028;font-size:13px;line-height:1.5;">
                    <strong>${kfEsc(a.street)}</strong>
                    ${a.unit ? `<br>${kfEsc(a.unit)}` : ""}
                    ${a.note ? `<br><span style="color:#89796B;">Note: ${kfEsc(a.note)}</span>` : ""}
                </span>
                <button type="button" class="kf-remove" data-i="${i}" style="border:none;background:none;color:#89796B;font-size:11px;cursor:pointer;">Remove</button>
            </label>`).join("");

        shell(`
            ${title("Delivery Address")}
            <p style="color:#89796B;font-size:13px;margin:0 0 16px;">Where should we deliver your cake?</p>
            ${list || `<p style="color:#89796B;font-size:13px;">No saved address yet.</p>`}
            <button type="button" id="kf-add" style="${GHOST}width:100%;margin-bottom:18px;">+ Add a new address</button>
            <div style="display:flex;gap:10px;">
                ${S.addrs.length ? `<button type="button" id="kf-next" class="btn" style="flex:1;margin-top:0;">Save and continue</button>` : ""}
                <button type="button" id="kf-cancel" style="${GHOST}">Cancel</button>
            </div>`);

        modal.querySelectorAll('input[name="kf-addr"]').forEach(r =>
            r.addEventListener("change", () => { S.sel = Number(r.value); viewList(); }));
        modal.querySelectorAll(".kf-remove").forEach(b =>
            b.addEventListener("click", e => {
                e.preventDefault();
                S.addrs.splice(Number(b.dataset.i), 1);
                kfSaveAddrs(S.addrs);
                S.sel = S.addrs.length ? S.addrs.length - 1 : null;
                viewList();
            }));
        $id("kf-add").addEventListener("click", () => viewForm(true));
        $id("kf-cancel").addEventListener("click", () => modal.remove());
        const next = $id("kf-next");
        if (next) next.addEventListener("click", () => viewPay());
    }

    /* ---------- 2. BAGONG ADDRESS + MAPA ---------- */
    function status(t, color) {
        const s = $id("kf-status");
        if (s) { s.textContent = t; s.style.color = color || "#89796B"; }
    }

    async function fillFrom(lat, lon) {
        S.pin = { lat, lng: lon };
        status("Getting address…");
        try {
            const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&lat=${lat}&lon=${lon}`,
                { headers: { "Accept-Language": "en" } });
            const j = await r.json();
            const a = j.address || {};
            const line = [a.house_number, a.road, a.neighbourhood || a.suburb || a.village,
                a.city || a.town || a.municipality, a.state].filter(Boolean).join(", ");
            if ($id("kf-street")) $id("kf-street").value = line || j.display_name || "";
            status("Address filled in. Please check it and edit if needed.", "#2f7d4f");
        } catch (e) {
            if ($id("kf-street")) $id("kf-street").value = lat.toFixed(5) + ", " + lon.toFixed(5);
            status("Could not get the address name. Please type it in.", "#b3261e");
        }
    }

    function setPin(lat, lon) {
        if (!map) return;
        marker.setLatLng([lat, lon]);
        map.setView([lat, lon], 17);
        fillFrom(lat, lon);
    }

    function useLocation() {
        if (!navigator.geolocation) { status("Your device does not support location.", "#b3261e"); return; }
        status("Finding your location…");
        navigator.geolocation.getCurrentPosition(
            p => setPin(p.coords.latitude, p.coords.longitude),
            err => status(err.code === 1
                ? "Location permission was denied. Tap the map or type your address."
                : "Could not get your location. Please try again.", "#b3261e"),
            { enableHighAccuracy: true, timeout: 12000 }
        );
    }

    function viewForm(autoLocate) {
        S.pin = null; map = null; marker = null;
        shell(`
            ${title("New Address")}
            <button type="button" id="kf-loc" style="${GHOST}width:100%;margin-top:12px;">Use my current location</button>
            <div id="kf-status" role="status" style="font-size:12px;margin-top:6px;min-height:16px;color:#89796B;"></div>
            <div id="kf-map" style="height:230px;margin-top:8px;border:1px solid #E5DBCE;border-radius:8px;position:relative;z-index:0;"></div>
            <p style="font-size:11px;color:#89796B;margin:6px 0 0;">Tap the map or drag the pin to adjust the location.</p>

            <label style="${LABEL}">Street / House number *</label>
            <input id="kf-street" type="text" maxlength="255" placeholder="e.g. 123 Rizal St., Brgy. Banga 1st" style="${FIELD}">

            <label style="${LABEL}">Floor / Unit / Room number</label>
            <input id="kf-unit" type="text" maxlength="100" placeholder="e.g. 2nd floor, Unit 4B" style="${FIELD}">

            <label style="${LABEL}">Delivery instruction <span style="color:#89796B;font-weight:400;">(Optional)</span></label>
            <textarea id="kf-note" rows="3" placeholder="e.g. In front of the sari-sari store, please call when you arrive" style="${FIELD}resize:vertical;"></textarea>

            <div style="display:flex;gap:10px;margin-top:20px;">
                <button type="button" id="kf-save" class="btn" style="flex:1;margin-top:0;">Save and continue</button>
                <button type="button" id="kf-back" style="${GHOST}">Back</button>
            </div>`);

        kfLoadLeaflet().then(() => {
            if (!$id("kf-map")) return;
            map = L.map("kf-map").setView(KF_MAP_CENTER, 15);
            L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
                maxZoom: 19, attribution: "&copy; OpenStreetMap contributors"
            }).addTo(map);
            marker = L.marker(KF_MAP_CENTER, { draggable: true }).addTo(map);
            marker.on("dragend", () => { const p = marker.getLatLng(); fillFrom(p.lat, p.lng); });
            map.on("click", e => setPin(e.latlng.lat, e.latlng.lng));
            setTimeout(() => map.invalidateSize(), 50);
            if (autoLocate) useLocation();
        }).catch(() => {
            if ($id("kf-map")) $id("kf-map").textContent = "Could not load the map. Please type your address.";
        });

        $id("kf-loc").addEventListener("click", useLocation);
        $id("kf-back").addEventListener("click", viewList);
        $id("kf-save").addEventListener("click", () => {
            const street = $id("kf-street").value.trim();
            if (!street) { status("Please enter the street / house number.", "#b3261e"); $id("kf-street").focus(); return; }
            S.addrs.push({
                street,
                unit: $id("kf-unit").value.trim(),
                note: $id("kf-note").value.trim(),
                lat: S.pin ? S.pin.lat : null,
                lng: S.pin ? S.pin.lng : null
            });
            kfSaveAddrs(S.addrs);
            S.sel = S.addrs.length - 1;
            viewPay();
        });
    }

    /* ---------- 3. REVIEW + PAYMENT ---------- */
    function amountDue(method) {
        return method === "GCash" ? total : downpayment;
    }

    function viewPay() {
        const a = S.addrs[S.sel];
        if (!a) { viewList(); return; }

        const summary = cart.map(item => `
            <div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:9px;">
                <span>${kfEsc(item.name || "Cake")} × ${item.quantity || 1}</span>
                <strong style="color:#3E3028;">₱${(Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2)}</strong>
            </div>`).join("");

        const OPT = (m, on) => `border:2px solid ${on ? "#795548" : "#E5DBCE"};background:${on ? "#F3EBE0" : "#FFF"};`;

        shell(`
            ${title("Review My Order")}

            <label style="${LABEL}">Last Name *</label>
            <input id="kf-last" type="text" placeholder="Last name" value="${kfEsc(S.last)}" style="${FIELD}">

            <label style="${LABEL}">First Name *</label>
            <input id="kf-first" type="text" placeholder="First name" value="${kfEsc(S.first)}" style="${FIELD}">

            <div style="display:flex;gap:10px;">
                <div style="width:130px;">
                    <label style="${LABEL}">M.I. <span style="color:#89796B;font-weight:400;">(Optional)</span></label>
                    <input id="kf-middle" type="text" maxlength="2" placeholder="M." value="${kfEsc(S.middle)}" style="${FIELD}text-transform:uppercase;">
                </div>
                <div style="flex:1;">
                    <label style="${LABEL}">Suffix <span style="color:#89796B;font-weight:400;">(Optional)</span></label>
                    <select id="kf-suffix" style="${FIELD}">
                        ${["", "Jr.", "Sr.", "II", "III", "IV", "V"].map(x =>
                            `<option value="${x}" ${S.suffix === x ? "selected" : ""}>${x || "None"}</option>`).join("")}
                    </select>
                </div>
            </div>

            <label style="${LABEL}">Contact Number *</label>
            <input id="kf-contact" type="tel" inputmode="numeric" maxlength="13" placeholder="e.g. 09171234567" value="${kfEsc(S.contact)}" style="${FIELD}">
            <div style="font-size:11px;color:#89796B;margin-top:5px;">We will use this number to contact you about your order.</div>

            <label style="${LABEL}">Message / Request / Order Notes <span style="color:#89796B;font-weight:400;">(Optional)</span></label>
            <textarea id="kf-notes" rows="3" placeholder="Any special request?" style="${FIELD}resize:vertical;">${kfEsc(S.notes)}</textarea>

            <label style="${LABEL}">Deliver to</label>
            <div style="${BOX}cursor:default;">
                <span style="flex:1;color:#3E3028;font-size:13px;line-height:1.5;">
                    <strong>${kfEsc(a.street)}</strong>
                    ${a.unit ? `<br>${kfEsc(a.unit)}` : ""}
                    ${a.note ? `<br><span style="color:#89796B;">Note: ${kfEsc(a.note)}</span>` : ""}
                </span>
                <button type="button" id="kf-change" style="border:none;background:none;color:#795548;font-size:12px;font-weight:600;cursor:pointer;">Change</button>
            </div>

            <label style="${LABEL}">Payment Method *</label>
            <label id="kf-opt-Cash" style="${BOX}${OPT("Cash", S.method === "Cash")}">
                <input type="radio" name="kf-method" value="Cash" ${S.method === "Cash" ? "checked" : ""} style="margin-top:4px;">
                <span style="flex:1;color:#3E3028;font-size:13px;line-height:1.5;">
                    <strong>Cash</strong><br>
                    <span style="color:#89796B;">Pay a ${KF_DOWNPAYMENT_PERCENT}% downpayment now. Pay the balance in cash on delivery.</span>
                </span>
            </label>
            <label id="kf-opt-GCash" style="${BOX}${OPT("GCash", S.method === "GCash")}">
                <input type="radio" name="kf-method" value="GCash" ${S.method === "GCash" ? "checked" : ""} style="margin-top:4px;">
                <span style="flex:1;color:#3E3028;font-size:13px;line-height:1.5;">
                    <strong>GCash</strong><br>
                    <span style="color:#89796B;">Pay the full amount now via GCash.</span>
                </span>
            </label>

            <div id="kf-pay-detail"></div>

            <div style="border-top:1px solid #E5DBCE;padding-top:16px;margin-top:16px;">
                <div style="font-family:Georgia,serif;font-size:18px;color:#3E3028;margin-bottom:12px;">Order Summary</div>
                <div style="max-height:170px;overflow-y:auto;font-size:12px;color:#89796B;">${summary}</div>
                <div style="border-top:1px solid #E5DBCE;margin-top:12px;padding-top:14px;display:flex;justify-content:space-between;color:#3E3028;font-size:17px;font-weight:bold;">
                    <span>Total</span><span>₱${total.toFixed(2)}</span>
                </div>
                <div id="kf-sum-pay"></div>
                <div style="font-size:11px;color:#89796B;margin-top:10px;line-height:1.5;">Your order will only be processed after the admin approves your payment.</div>
            </div>

            <div style="display:flex;gap:10px;margin-top:22px;">
                <button type="button" id="place-order-btn" class="btn" style="flex:1;margin-top:0;">Place Order</button>
                <button type="button" id="kf-cancel2" style="${GHOST}">Cancel</button>
            </div>`);

        const keep = () => {
            S.last = $id("kf-last").value; S.first = $id("kf-first").value;
            S.middle = $id("kf-middle").value; S.suffix = $id("kf-suffix").value;
            S.notes = $id("kf-notes").value;
            S.contact = $id("kf-contact").value;
            const r = $id("kf-ref"); if (r) S.ref = r.value;
        };

        /* Place Order stays disabled until a method is chosen AND a receipt is uploaded */
        const refreshButton = () => {
            const btn = $id("place-order-btn");
            const ready = !!S.method && !!S.receipt;
            btn.disabled = !ready;
            btn.style.opacity = ready ? "1" : "0.5";
            btn.style.cursor = ready ? "pointer" : "not-allowed";
            btn.textContent = !S.method ? "Choose a payment method"
                : !S.receipt ? "Upload receipt to place order"
                : "Place Order";
        };

        const showReceipt = () => {
            const msg = $id("kf-receipt-msg"), img = $id("kf-receipt-preview");
            if (!msg || !img) return;
            if (!S.receipt) { img.style.display = "none"; return; }
            msg.textContent = "Selected: " + S.receipt.name;
            msg.style.color = "#2f7d4f";
            img.src = URL.createObjectURL(S.receipt);
            img.style.display = "block";
        };

        const renderPayment = () => {
            const box = $id("kf-pay-detail"), sum = $id("kf-sum-pay");
            ["Cash", "GCash"].forEach(m => {
                const el = $id("kf-opt-" + m);
                if (el) el.style.cssText = BOX + OPT(m, S.method === m);
            });

            if (!S.method) {
                box.innerHTML = `<div style="font-size:12px;color:#89796B;margin-bottom:10px;">Please choose Cash or GCash to continue.</div>`;
                sum.innerHTML = "";
                refreshButton();
                return;
            }

            const due = amountDue(S.method);
            const isCash = S.method === "Cash";

            box.innerHTML = `
                <div style="background:#FFF;border:1px solid #E5DBCE;border-radius:8px;padding:14px;text-align:center;margin-bottom:10px;">
                    <div style="font-size:12px;color:#89796B;margin-bottom:8px;">
                        ${isCash
                            ? `A ${KF_DOWNPAYMENT_PERCENT}% downpayment is required before your order is processed. Send it via GCash, then upload your receipt below. The balance is paid in cash on delivery.`
                            : `Full payment is required before your order is processed. Send the full amount via GCash, then upload your receipt below.`}
                    </div>
                    <img src="${kfEsc(KF_GCASH.qr)}" alt="GCash QR" style="width:180px;max-width:100%;display:block;margin:0 auto 8px;" onerror="this.style.display='none'">
                    <div style="font-size:13px;color:#3E3028;"><strong>${kfEsc(KF_GCASH.name)}</strong><br>${kfEsc(KF_GCASH.number)}</div>
                    <div style="font-size:14px;color:#795548;margin:8px 0 12px;">Amount to pay now: <strong>₱${due.toFixed(2)}</strong></div>

                    <input id="kf-ref" type="text" maxlength="20" placeholder="GCash reference number (optional)" value="${kfEsc(S.ref)}" style="${FIELD}text-align:center;">

                    <label style="${LABEL}text-align:left;">Upload receipt (screenshot) *</label>
                    <input id="kf-receipt" type="file" accept="image/jpeg,image/png,image/webp" style="${FIELD}background:#F8F5EF;font-size:12px;">
                    <div id="kf-receipt-msg" style="font-size:12px;color:#89796B;margin-top:6px;text-align:left;min-height:16px;">JPG, PNG or WEBP only. Up to 5 MB.</div>
                    <img id="kf-receipt-preview" alt="Receipt preview" style="display:none;max-width:100%;max-height:200px;margin:8px auto 0;border:1px solid #E5DBCE;border-radius:6px;">
                </div>`;

            sum.innerHTML = isCash ? `
                <div style="display:flex;justify-content:space-between;color:#795548;font-size:13px;margin-top:10px;">
                    <span>Downpayment (${KF_DOWNPAYMENT_PERCENT}%) — pay now</span><strong>₱${downpayment.toFixed(2)}</strong>
                </div>
                <div style="display:flex;justify-content:space-between;color:#89796B;font-size:13px;margin-top:6px;">
                    <span>Balance — pay in cash on delivery</span><span>₱${balance.toFixed(2)}</span>
                </div>` : `
                <div style="display:flex;justify-content:space-between;color:#795548;font-size:13px;margin-top:10px;">
                    <span>Full payment — pay now</span><strong>₱${total.toFixed(2)}</strong>
                </div>`;

            $id("kf-receipt").addEventListener("change", e => {
                const f = e.target.files[0];
                const msg = $id("kf-receipt-msg");
                if (!f) { S.receipt = null; showReceipt(); refreshButton(); return; }
                if (!/^image\/(jpeg|png|webp)$/.test(f.type)) {
                    S.receipt = null; e.target.value = "";
                    msg.textContent = "Only JPG, PNG or WEBP images are allowed.";
                    msg.style.color = "#b3261e";
                    $id("kf-receipt-preview").style.display = "none";
                    refreshButton();
                    return;
                }
                if (f.size > 5 * 1024 * 1024) {
                    S.receipt = null; e.target.value = "";
                    msg.textContent = "File is too large. Maximum is 5 MB.";
                    msg.style.color = "#b3261e";
                    $id("kf-receipt-preview").style.display = "none";
                    refreshButton();
                    return;
                }
                S.receipt = f;
                showReceipt();
                refreshButton();
            });
            $id("kf-ref").addEventListener("input", e => { S.ref = e.target.value; });

            showReceipt();
            refreshButton();
        };

        modal.querySelectorAll('input[name="kf-method"]').forEach(r =>
            r.addEventListener("change", () => {
                S.method = r.value;
                S.receipt = null;   /* amount changed, so a new receipt is needed */
                renderPayment();
            }));

        renderPayment();

        $id("kf-change").addEventListener("click", () => { keep(); viewList(); });
        $id("kf-cancel2").addEventListener("click", () => modal.remove());
        $id("place-order-btn").addEventListener("click", function () { keep(); placeOrder(this, a); });
    }

    /* ---------- 4. PLACE ORDER ---------- */
    async function placeOrder(button, a) {

        const last = S.last.trim(), first = S.first.trim();
        const middleRaw = S.middle.trim(), suffix = S.suffix.trim();
        const orderNotes = S.notes.trim();
        const ref = S.ref.trim();
        const method = S.method;
        const contact = S.contact.trim().replace(/[\s-]/g, "");

        const NAME_OK = /^[\p{L} .'\-]+$/u;

        if (!last || !first) { alert("Please enter your last name and first name."); return; }
        if (![last, first].every(p => NAME_OK.test(p))) {
            alert("Names may only contain letters, spaces, periods, hyphens and apostrophes.");
            return;
        }
        if (middleRaw !== "" && !/^\p{L}\.?$/u.test(middleRaw)) {
            alert("M.I. should be a single letter, for example: M");
            return;
        }
        const middle = middleRaw ? middleRaw.charAt(0).toUpperCase() + "." : "";

        if (!/^(09\d{9}|\+639\d{9})$/.test(contact)) {
            alert("Please enter a valid contact number, for example 09171234567.");
            return;
        }
        if (method !== "Cash" && method !== "GCash") {
            alert("Please choose a payment method.");
            return;
        }
        if (ref !== "" && !/^[A-Za-z0-9]{8,20}$/.test(ref)) {
            alert("The GCash reference number should be 8 to 20 letters or numbers, or leave it blank.");
            return;
        }
        if (!S.receipt) {
            alert(method === "GCash"
                ? "Please upload your full payment receipt before placing the order."
                : "Please upload your downpayment receipt before placing the order.");
            return;
        }

        const paidNow = amountDue(method);
        const balanceDue = method === "GCash" ? 0 : balance;

        const customerName = last + ", " + first + (middle ? " " + middle : "") + (suffix ? " " + suffix : "");

        const orderNumber = "KF-" + Date.now();

        const order = {
            orderNumber, customerName, lastName: last, firstName: first,
            middleName: middle, suffix, orderNotes, contactNumber: contact,
            details: "Customer order",
            items: [...cart],
            total,
            date: new Date().toLocaleString("en-PH"),
            status: "Pending",
            street: a.street,
            unit: a.unit || "",
            deliveryInstruction: a.note || "",
            latitude: a.lat,
            longitude: a.lng,
            paymentMethod: method,
            gcashReference: ref,
            paymentStatus: "For Verification",
            approvalStatus: "Pending Approval",
            downpayment: paidNow,
            balance: balanceDue
        };

        const fd = new FormData();
        fd.append("order_number", order.orderNumber);
        fd.append("last_name", last);
        fd.append("first_name", first);
        fd.append("middle_name", middle);
        fd.append("suffix", suffix);
        fd.append("contact_number", contact);
        fd.append("order_notes", order.orderNotes);
        fd.append("items", JSON.stringify(order.items));
        fd.append("total", order.total);
        fd.append("street", order.street);
        fd.append("unit", order.unit);
        fd.append("delivery_instruction", order.deliveryInstruction);
        fd.append("latitude", a.lat ?? "");
        fd.append("longitude", a.lng ?? "");
        fd.append("payment_method", method);
        fd.append("gcash_reference", order.gcashReference);
        fd.append("receipt", S.receipt);

        const reset = () => {
            button.disabled = false;
            button.textContent = "Place Order";
            button.style.opacity = "1";
            button.style.cursor = "pointer";
        };

        button.disabled = true;
        button.textContent = "Placing Order...";
        button.style.opacity = "0.7";
        button.style.cursor = "not-allowed";

        try {
            const response = await fetch("API/save_order.php", { method: "POST", body: fd });
            const text = await response.text();
            console.log("SAVE ORDER RESPONSE:", text);

            let result;
            try { result = JSON.parse(text); }
            catch (e) {
                alert("The server returned an invalid response.\n\n" + text);
                reset(); return;
            }

            if (!result.success) {
                alert(result.message || "Failed to save order.");
                reset(); return;
            }

            let orders = [];
            try { orders = JSON.parse(localStorage.getItem("orders")) || []; } catch (e) {}
            orders.push(order);
            try { localStorage.setItem("orders", JSON.stringify(orders)); }
            catch (e) { console.error("Could not save order locally:", e); }

            cart = [];
            saveCart();
            updateCartCount();
            displayCart();
            modal.remove();

            kfSuccessEffect(() => {
                showOrderSuccessModal(orderNumber, customerName, orderNotes);
                kfInjectReceipt(order);
            });

        } catch (error) {
            console.error("Order save error:", error);
            alert("Unable to connect to the server. Please try again.");
            reset();
        }
    }

    /* Simula: kung may naka-save na address, ipakita; kung wala, diretso sa bagong address */
    if (S.addrs.length) viewList(); else viewForm(true);
}

function kfSuccessEffect(done) {
    if (!document.getElementById("kf-fx-style")) {
        const st = document.createElement("style");
        st.id = "kf-fx-style";
        st.textContent = `
        @keyframes kfFade{from{opacity:0}to{opacity:1}}
        @keyframes kfPop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.08);opacity:1}100%{transform:scale(1)}}
        @keyframes kfDraw{to{stroke-dashoffset:0}}
        @keyframes kfFall{0%{transform:translateY(-20px) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(720deg);opacity:.9}}`;
        document.head.appendChild(st);
    }

    const colors = ["#795548", "#C9A66B", "#E9DFD0", "#6B8E6B", "#B85C5C"];
    let confetti = "";
    for (let i = 0; i < 40; i++) {
        confetti += `<span style="position:absolute;top:0;left:${Math.random() * 100}%;width:8px;height:12px;background:${colors[i % colors.length]};opacity:0;animation:kfFall ${1.4 + Math.random()}s ${Math.random() * 0.5}s ease-in forwards;"></span>`;
    }

    const o = document.createElement("div");
    o.style.cssText = "position:fixed;inset:0;background:rgba(62,48,40,.65);display:flex;align-items:center;justify-content:center;z-index:10000;animation:kfFade .25s;overflow:hidden;";
        o.innerHTML = `
        ${confetti}
        <div style="background:#F8F5EF;border-radius:12px;padding:34px 46px;text-align:center;animation:kfPop .5s;box-shadow:0 20px 60px rgba(0,0,0,.25);">
            <svg width="90" height="90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#6B8E6B" stroke-width="5"
                    stroke-dasharray="214" stroke-dashoffset="214" style="animation:kfDraw .6s .2s forwards;"></circle>
                <path d="M26 41 l10 10 l19 -21" fill="none" stroke="#6B8E6B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"
                    stroke-dasharray="60" stroke-dashoffset="60" style="animation:kfDraw .4s .7s forwards;"></path>
            </svg>
            <div style="font-family:Georgia,serif;font-size:24px;color:#3E3028;margin-top:12px;">Order Pending Approval</div>
            <div style="font-size:13px;color:#89796B;margin-top:6px;">Your order has been submitted and is still pending. Please wait for the admin to approve your payment 🎂</div>
        </div>`;
    document.body.appendChild(o);

    setTimeout(() => { o.remove(); done(); }, 2200);
}