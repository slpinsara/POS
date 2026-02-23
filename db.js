function renderBill() {
  const isEmpty = billItems.length === 0;
  document.getElementById('bill-empty').style.display  = isEmpty ? 'flex' : 'none';
  document.getElementById('bill-table').style.display  = isEmpty ? 'none' : 'table';
  document.getElementById('bill-count').textContent    = billItems.length + ' item' + (billItems.length !== 1 ? 's' : '');

  const tbody = document.getElementById('bill-tbody');
  tbody.innerHTML = '';

  billItems.forEach((b, idx) => {
    const tr = document.createElement('tr');
    tr.id = 'bill-row-' + b.id;
    tr.style.borderBottom = '1px solid var(--border)';
    tr.innerHTML = `
      <td style="padding:10px 12px;color:var(--ink3);font-family:'DM Mono',monospace;font-size:11px;">${idx+1}</td>
      <td style="padding:10px 12px;font-weight:600;font-size:13px;max-width:140px;">${esc(b.name)}</td>
      <td style="padding:10px 6px;text-align:right;">
        <input type="number" value="${b.price.toFixed(2)}" min="0" step="0.01"
          id="price-${b.id}"
          style="width:64px;background:var(--surface2);border:1px solid var(--border2);border-radius:6px;color:var(--green);font-family:'DM Mono',monospace;text-align:right;padding:4px 6px;font-size:12px;outline:none;"
          onchange="updatePrice(${b.id}, this.value)"
          onfocus="this.select()" />
      </td>
      <td style="padding:10px 6px;text-align:center;">
        <input type="number" value="${b.qty}" min="1"
          id="qty-${b.id}"
          style="width:52px;background:var(--surface2);border:1px solid var(--border2);border-radius:6px;color:var(--ink);font-family:'DM Mono',monospace;text-align:center;padding:4px 6px;font-size:13px;outline:none;"
          onchange="updateQty(${b.id}, this.value)"
          onkeydown="qtyKeydown(event, ${b.id})"
          onfocus="this.select()" />
      </td>
      <td style="padding:10px 12px;text-align:right;font-weight:700;color:var(--green);font-family:'DM Mono',monospace;font-size:13px;">$${fmt(b.price * b.qty)}</td>
      <td style="padding:10px 8px;">
        <button onclick="removeFromBill(${b.id})"
          style="background:transparent;border:none;color:var(--ink3);cursor:pointer;font-size:17px;line-height:1;padding:0 4px;"
          title="Remove">×</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  updateTotals();
}

function updatePrice(id, val) {
  const item = billItems.find(b => b.id === id);
  if (!item) return;
  const n = parseFloat(val);
  item.price = isNaN(n) || n < 0 ? item.price : n;
  renderBill();
}

function qtyKeydown(e, id) {
  if (e.key === 'Enter') {
    e.preventDefault();
    updateQty(id, e.target.value);
    // After qty entered → jump to barcode
    document.getElementById('barcode-input').focus();
    document.getElementById('barcode-input').select();
  }
}

function updateTotals() {
  const subtotal = billItems.reduce((s, b) => s + b.price * b.qty, 0);
  // Update sec3 summary fields if they exist (Step 3)
  const el = document.getElementById('summary-subtotal');
  if (el) el.textContent = '$' + fmt(subtotal);
  recalcCheckout();
}

function updateQty(id, val) {
  const item = billItems.find(b => b.id === id);
  if (!item) return;
  const n = parseInt(val);
  item.qty = (isNaN(n) || n < 1) ? 1 : n;
  renderBill();
}

function removeFromBill(id) {
  billItems = billItems.filter(b => b.id !== id);
  renderBill();
}
renderBill();
  // Focus the qty field of the item just added
  setTimeout(() => {
    const qtyInput = document.getElementById('qty-' + item.id);
    if (qtyInput) { qtyInput.focus(); qtyInput.select(); }
  }, 50);
  