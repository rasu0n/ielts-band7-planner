"use client";

import type { DayPlan, MonthPlan } from "./types";
import { resourcesByTaskType } from "./resources";
import { TASK_META } from "@/components/plan/task-meta";

const WEEKDAY_FULL: Record<string, string> = {
  Mié: "Miércoles",
  Jue: "Jueves",
  Vie: "Viernes",
  Sáb: "Sábado",
  Dom: "Domingo",
  Lun: "Lunes",
  Mar: "Martes",
};

function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
}

const MONTHS_ES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

const TYPE_LABEL: Record<string, string> = {
  vocabulary: "Vocabulario",
  grammar: "Gramática",
  reading: "Reading",
  listening: "Listening",
  speaking: "Speaking",
  writing: "Writing",
  culture: "Canadá",
  review: "Repaso",
  test: "Test",
  ielts: "IELTS",
  rest: "Pausa",
};

export function generateDayPDF(day: DayPlan, month?: MonthPlan | null): void {
  const { y, m, d } = parseDate(day.date);
  const weekday = WEEKDAY_FULL[day.weekday] || day.weekday;
  const dateStr = `${weekday}, ${d} de ${MONTHS_ES[m - 1]} ${y}`;

  // Collect resources
  const types = new Set(day.tasks.map((t) => t.type));
  const seen = new Set<string>();
  const resources: { title: string; url: string; type: string; skill: string }[] = [];
  for (const type of types) {
    for (const r of resourcesByTaskType(type)) {
      if (!seen.has(r.id)) {
        seen.add(r.id);
        resources.push({ title: r.title, url: r.url, type: r.type, skill: r.skill });
      }
    }
  }

  const tasksHtml = day.tasks
    .map((task, i) => {
      const meta = TASK_META[task.type];
      const label = TYPE_LABEL[task.type] || task.type;
      return `
      <div class="task">
        <div class="task-header">
          <span class="task-num">${i + 1}</span>
          <span class="task-type">${label}</span>
          ${task.duration > 0 ? `<span class="task-dur">${task.duration} min</span>` : ""}
        </div>
        <h3>${escapeHtml(task.title)}</h3>
        <p>${escapeHtml(task.description)}</p>
        ${task.resource ? `<p class="task-resource">📎 Recurso: ${escapeHtml(task.resource)}</p>` : ""}
      </div>`;
    })
    .join("");

  const resourcesHtml =
    resources.length > 0
      ? `
    <div class="section">
      <h2>📚 Recursos para esta clase</h2>
      <ul class="resources">
        ${resources
          .map(
            (r) =>
              `<li><a href="${r.url}">${escapeHtml(r.title)}</a> <span class="res-meta">[${r.type} · ${r.skill}]</span><br><span class="res-desc">${escapeHtml(
                // @ts-expect-error description exists on full resource
                r.description || ""
              )}</span></li>`
          )
          .join("")}
      </ul>
    </div>`
      : "";

  const holidayHtml = day.isHoliday
    ? `<div class="holiday">🎉 Feriado en Chile: ${escapeHtml(day.holidayName || "")} — Día de descanso</div>`
    : "";

  const monthTitle = month ? `${month.name} · ${month.title}` : "";

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Clase ${dateStr} — IELTS Band 7</title>
<style>
  @page { margin: 1.5cm; }
  * { box-sizing: border-box; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1a1a1a;
    line-height: 1.5;
    max-width: 700px;
    margin: 0 auto;
    padding: 20px;
  }
  .header {
    border-bottom: 3px solid #8b5cf6;
    padding-bottom: 12px;
    margin-bottom: 20px;
  }
  .header h1 {
    margin: 0 0 4px 0;
    font-size: 20px;
    color: #8b5cf6;
  }
  .header .date {
    font-size: 14px;
    color: #666;
  }
  .header .month {
    font-size: 12px;
    color: #999;
    margin-top: 4px;
  }
  .holiday {
    background: #fef3c7;
    border: 1px solid #fcd34d;
    border-radius: 8px;
    padding: 12px;
    margin: 12px 0;
    font-weight: 600;
  }
  .section { margin-top: 20px; }
  .section h2 {
    font-size: 16px;
    color: #4c1d95;
    border-bottom: 1px solid #e9d5ff;
    padding-bottom: 4px;
  }
  .task {
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 12px;
    margin: 10px 0;
    page-break-inside: avoid;
  }
  .task-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
  }
  .task-num {
    background: #8b5cf6;
    color: white;
    border-radius: 50%;
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: bold;
  }
  .task-type {
    background: #ede9fe;
    color: #6d28d9;
    padding: 2px 8px;
    border-radius: 10px;
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
  }
  .task-dur {
    margin-left: auto;
    font-size: 11px;
    color: #888;
  }
  .task h3 { margin: 4px 0; font-size: 14px; }
  .task p { margin: 4px 0; font-size: 12px; color: #444; }
  .task-resource { font-size: 11px; color: #666; font-style: italic; }
  .resources { list-style: none; padding: 0; }
  .resources li {
    padding: 8px 0;
    border-bottom: 1px dashed #e5e7eb;
    font-size: 12px;
  }
  .resources a {
    color: #2563eb;
    text-decoration: none;
    font-weight: 600;
  }
  .res-meta { color: #999; font-size: 10px; }
  .res-desc { color: #666; font-size: 11px; }
  .footer {
    margin-top: 30px;
    padding-top: 12px;
    border-top: 1px solid #e5e7eb;
    font-size: 10px;
    color: #999;
    text-align: center;
  }
  @media print {
    body { max-width: none; padding: 0; }
    a { color: #2563eb; }
  }
</style>
</head>
<body>
  <div class="header">
    <h1>📘 IELTS Band 7 — Plan de estudio</h1>
    <div class="date">${dateStr}</div>
    ${monthTitle ? `<div class="month">${monthTitle}</div>` : ""}
  </div>
  ${holidayHtml}
  <div class="section">
    <h2>✅ Tareas del día (${day.tasks.length})</h2>
    ${tasksHtml}
  </div>
  ${resourcesHtml}
  <div class="footer">
    Generado desde IELTS Band 7 · Ruta 12 meses · ${new Date().toLocaleDateString("es-CL")}
  </div>
  <script>
    window.onload = function() { window.print(); };
  </script>
</body>
</html>`;

  const w = window.open("", "_blank");
  if (w) {
    w.document.write(html);
    w.document.close();
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
