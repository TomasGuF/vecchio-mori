import { SITE_CONFIG } from '@/data/config';

export type TableZone = 'Salón' | 'Terraza' | 'Privado';

export interface ReservationForm {
  customerName: string;
  guests: string;
  dayOrEvent: string;
  time: string;
  zone: TableZone;
  notes: string;
}

export function buildReservationMessage(form: ReservationForm): string {
  const lines: string[] = [];
  lines.push(`Hola *${SITE_CONFIG.brandName} Limache*, me gustaría reservar una mesa:`);
  lines.push('');
  lines.push(`• Nombre: ${form.customerName.trim()}`);
  lines.push(`• Personas: ${form.guests}`);
  lines.push(`• Ocasión / Día: ${form.dayOrEvent}`);
  lines.push(`• Hora estimada: ${form.time} hrs`);
  lines.push(`• Sector preferido: ${form.zone}`);
  if (form.notes.trim()) {
    lines.push(`• Notas: ${form.notes.trim()}`);
  }
  lines.push('');
  lines.push('¡Muchas gracias!');
  return lines.join('\n');
}
