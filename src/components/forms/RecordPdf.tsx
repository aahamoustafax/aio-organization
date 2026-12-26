"use client";
import { useState } from "react";
// Render Unicode names and the AIO insignia locally. Nothing leaves the signed-in browser.
async function makeFile(title: string, lines: string[]) {
  const page = document.createElement("canvas");
  page.width = 1584;
  page.height = 1224;
  const ctx = page.getContext("2d")!;
  const logo = new Image();
  logo.src = "/images/logo-final.png";
  await logo.decode();
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, page.width, page.height);
  ctx.strokeStyle = "#052650";
  ctx.lineWidth = 8;
  ctx.strokeRect(32, 32, 1520, 1160);
  ctx.drawImage(logo, 702, 64, 180, 180);
  ctx.textAlign = "center";
  ctx.fillStyle = "#052650";
  function draw(text: string, y: number, size: number, bold = false) {
    ctx.font = (bold ? "bold " : "") + size + "px Arial, sans-serif";
    ctx.fillText(text, 792, y, 1360);
  }
  draw("AZAN INTERNATIONAL ORGANIZATION", 294, 35, true);
  draw(title, 380, 58, true);
  draw(lines[0]!, 478, 52, true);
  draw(lines[1]!, 546, 30);
  draw(lines[2]!, 600, 29);
  ctx.font = "25px Arial";
  const rows: string[] = [""];
  for (const word of lines[3]!.split(/\s+/)) {
    if (ctx.measureText(rows.at(-1) + " " + word).width > 1340) rows.push("");
    rows[rows.length - 1] += " " + word;
  }
  rows.forEach((line, i) =>
    draw(line, 650 + i * Math.min(32, 318 / rows.length), Math.min(25, 285 / rows.length)),
  );
  draw(lines[4]!, 1028, 30, true);
  draw(lines[5]!, 1080, 24);
  draw(lines[6]!, 1130, 22);
  const jpeg = atob(page.toDataURL("image/jpeg", 0.95).split(",")[1]!);
  const content = "q 792 0 0 612 0 0 cm /PageImage Do Q";
  const parts = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /XObject << /PageImage 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /XObject /Subtype /Image /Width 1584 /Height 1224 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
      jpeg.length +
      " >>\nstream\n" +
      jpeg +
      "\nendstream",
    "<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream",
  ];
  let pdf = "%PDF-1.4\n",
    xref = "xref\n0 6\n0000000000 65535 f \n";
  parts.forEach((part, i) => {
    xref += String(pdf.length).padStart(10, "0") + " 00000 n \n";
    pdf += i + 1 + " 0 obj\n" + part + "\nendobj\n";
  });
  pdf += xref + "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + pdf.length + "\n%%EOF";
  return new Blob([Uint8Array.from(pdf, (c) => c.charCodeAt(0))], { type: "application/pdf" });
}
export function RecordPdf({
  title,
  label,
  lines,
  id,
  error,
}: {
  title: string;
  label: string;
  lines: string[];
  id: string;
  error: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <button
        className="aio-button"
        onClick={async () => {
          try {
            const href = URL.createObjectURL(await makeFile(title, lines));
            const a = document.createElement("a");
            a.href = href;
            a.download = "AIO-" + id + ".pdf";
            a.click();
            setTimeout(() => URL.revokeObjectURL(href), 30000);
          } catch {
            setFailed(true);
          }
        }}
      >
        {label}
      </button>
      {failed && <p role="alert">{error}</p>}
    </>
  );
}
