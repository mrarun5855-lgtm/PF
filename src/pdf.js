import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import watermark from './assets/watermark.png?inline';
import logo from './assets/logo.png?inline';
import header from './assets/header.png?inline';

const two = (n) => String(n).padStart(2, '0');
const stamp = (d) =>
  `${two(d.getDate())}/${two(d.getMonth() + 1)}/${d.getFullYear()} ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`;

const B = 7.93; // baseline offset from the text-box top used in the reference PDF (10pt Helvetica)

/** Builds the Payment Confirmation Receipt (A4, same layout as the reference) and downloads it. */
export async function downloadReceiptPdf(r) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  const qr = await QRCode.toDataURL(`ESTID:${r.estId}#TRRN:${r.trrn}#TOTALAMOUNT:${r.total}`, {
    margin: 1, width: 300, errorCorrectionLevel: 'M',
  });

  // images
  doc.addImage(watermark, 'PNG', 135, 245, 294.83, 305);
  doc.addImage(logo, 'PNG', 34, 33, 73, 73);
  doc.addImage(header, 'PNG', 159, 36, 290, 67.9);
  doc.addImage(qr, 'PNG', 466, 650, 75, 75);

  doc.setDrawColor(0).setTextColor(0).setFont('helvetica', 'normal');
  doc.setLineWidth(1).line(20, 119.5, 575, 119.5);

  // generated on (dynamic)
  doc.setFontSize(10);
  doc.text('Generated On', 380, 127.53 + B);
  doc.text(stamp(new Date()), 453, 127.53 + B);

  // title box
  doc.setLineWidth(0.5).rect(173, 145, 245, 20);
  doc.setFontSize(13).text('Payment Confirmation Receipt', 295.5, 159.5, { align: 'center' });
  doc.setFontSize(10);

  // table geometry
  const X0 = 34, X1 = 191, X2 = 316, X3 = 441, X4 = 566;
  doc.setLineWidth(1);
  const two2 = (t, b) => { doc.rect(X0, t, X1 - X0, b - t); doc.rect(X1, t, X4 - X1, b - t); };
  const four = (t, b) => { doc.rect(X0, t, X1 - X0, b - t); doc.rect(X1, t, X2 - X1, b - t); doc.rect(X2, t, X3 - X2, b - t); doc.rect(X3, t, X4 - X3, b - t); };

  const rows = [
    [174, 199, 182.03, 'TRRN :', r.trrn],
    [199, 224, 207.03, 'Challan Status :', r.status],
    [224, 249, 232.03, 'Challan Generated On :', r.challanGeneratedOn],
    [249, 274, 257.03, 'Establishment ID :', r.estId],
    [274, 299, 282.03, 'Establishment Name :', r.estName],
    [299, 324, 307.03, 'Challan Type :', r.challanType],
    [324, 350, 333.03, 'Wage Month :', r.wageMonth],
    [350, 375, 358.03, 'Total Amount (Rs) :', r.total],
  ];
  rows.forEach(([t, b, ty, l, v]) => { two2(t, b); doc.text(l, 39, ty + B); doc.text(v, 196, ty + B); });

  // accounts header
  four(375, 402);
  const hy = 384.03 + B;
  doc.text('Accounts', 39, hy);
  doc.text('Amount (Rs)', 253.5, hy, { align: 'center' });
  doc.text('7Q', 378.5, hy, { align: 'center' });
  doc.text('14B', 503.5, hy, { align: 'center' });

  // accounts rows
  const tops = [402, 427, 452, 477, 502];
  const ty = [410.03, 435.03, 460.03, 485.03, 510.03];
  const dy3 = [1, 1, 1, 1, 0.5];
  const dy4 = [1, 1, 1, 1, 1];
  r.accounts.forEach(([label, a, b7, c14], i) => {
    four(tops[i], tops[i] + 25);
    doc.text(label, 39, ty[i] + B);
    doc.text(a, 311, ty[i] + B, { align: 'right' });
    doc.text(b7, 436, ty[i] + dy3[i] + B, { align: 'right' });
    doc.text(c14, 561, ty[i] + dy4[i] + B, { align: 'right' });
  });

  // bottom rows
  two2(527, 552);
  doc.text('Payment Confirmation Bank', 39, 529.21 + B); doc.text(':', 39, 540.85 + B);
  doc.text(r.bank, 196, 535.03 + B);
  two2(552, 577);
  doc.text('CRN :', 39, 560.03 + B); doc.text(r.crn, 196, 560.03 + B);
  two2(577, 603);
  doc.text('Payment Confirmation Date', 39, 580.21 + B); doc.text(':', 39, 591.85 + B);
  doc.text(r.paymentDate, 196, 586.03 + B);
  two2(603, 628);
  doc.text('Payment type :', 39, 611.03 + B); doc.text(r.paymentType, 196, 611.03 + B);

  doc.text('Page 1 of 1', 543.34, 805.53 + B, { align: 'right' });

  // doc.save(`Payment_Confirmation_${r.trrn}.pdf`);
  const blobUrl = doc.output('bloburl');
  const win = window.open(blobUrl);
  win.onload = () => win.print();
}
