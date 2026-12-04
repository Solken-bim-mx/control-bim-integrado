/**
 * Solken — backend de waitlist (Google Apps Script Web App)
 *
 * QUÉ HACE
 * Recibe los envíos del formulario de waitlist.html y los escribe en una
 * pestaña "Waitlist" del Google Sheet de seguimiento de Solken. Si la
 * pestaña no existe, la crea con encabezados la primera vez que llega un
 * registro.
 *
 * CÓMO DESPLEGARLO (una sola vez, ~2 minutos)
 * 1. Abre el Google Sheet "Despachos Morelia" (o el que uses para
 *    seguimiento de Solken) en tu propia cuenta de Google.
 * 2. Menú: Extensiones → Apps Script.
 * 3. Borra el contenido de Code.gs y pega TODO este archivo.
 * 4. Arriba a la derecha: Implementar → Nueva implementación.
 * 5. Tipo: "Aplicación web".
 *    - Ejecutar como: Yo (tu cuenta)
 *    - Quién tiene acceso: Cualquier persona
 * 6. Autoriza los permisos cuando Google te lo pida (es tu propio script,
 *    sobre tu propia hoja — seguro).
 * 7. Copia la URL que te da ("URL de la aplicación web", termina en /exec).
 * 8. Pégala en waitlist.html, en la constante SCRIPT_URL al inicio del
 *    <script> del formulario, reemplazando el placeholder.
 *
 * Si alguna vez cambias el código de este script, tienes que volver a
 * "Implementar → Gestionar implementaciones → editar (lápiz) → Nueva
 * versión" para que el cambio se refleje en la URL ya publicada.
 */

var SPREADSHEET_ID = '1AsNkL3Niu9liv2f6_wIZGPquuBPpHTpgPA3V9gfmTps'; // Despachos Morelia
var SHEET_NAME = 'Waitlist';

function doPost(e) {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Fecha', 'Nombre', 'Correo', 'Segmento', 'Origen']);
  }

  var p = e.parameter || {};
  sheet.appendRow([
    new Date(),
    p.nombre || '',
    p.correo || '',
    p.segmento || '',
    p.origen || 'landing-waitlist'
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
