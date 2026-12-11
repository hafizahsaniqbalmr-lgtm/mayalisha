export const money = value => 'Rs. ' + Number(value || 0).toLocaleString('en-PK');

export const buildWhatsAppOrderMessage = ({ items, total, customer }) => {
  const lines = items.map(item => `${item.name}${item.variant ? ' (' + item.variant + ')' : ''} x ${item.qty} — ${money(item.price * item.qty)}`);
  const details = customer ? [customer.name, customer.phone, customer.city, customer.address, customer.notes].filter(Boolean) : [];
  return [
    'Hello MAYALISHA! I would like to place an order:',
    ...lines,
    '',
    `Total: ${money(total)}`,
    ...(details.length ? ['', 'Customer details:', ...details] : []),
    'Please confirm availability and delivery charges.'
  ].join('\n');
};

export const parseImageList = value => String(value || '').split(/\r?\n/).flatMap(line => line.trim().startsWith('data:image/') ? [line.trim()] : line.split(',').map(item => item.trim())).filter(Boolean);

export const csvCell = value => {
  const raw = String(value ?? '');
  const safe = /^[\\s]*[=+\\-@]/.test(raw) ? "'" + raw : raw;
  return '"' + safe.replace(/"/g, '""') + '"';
};
