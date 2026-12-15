export interface ShiftWindow {
  open: string; // "HH:MM"
  close: string; // "HH:MM"
  label?: string;
}

export interface DaySchedule {
  dayIndex: number; // 0 = Domingo ... 6 = Sábado
  dayName: string;
  shortName: string;
  closed?: boolean;
  shifts?: ShiftWindow[];
  display: string;
  note?: string;
}

export interface StoreStatus {
  isOpen: boolean;
  headline: string;
  detail: string;
  todayIndex: number;
}

/**
 * Datos verificados desde la biografía oficial de Instagram (@vecchiomori)
 * y la ficha de Google Maps ("Vecchio Mori", Caupolicán 953, Limache).
 */
export const SITE_CONFIG = {
  brandName: 'Vecchio Mori',
  subtitle: 'Ristorante & Cafetería',
  tagline: 'Ristorante & Cafetería · Tradición Italiana en Limache',
  eyebrowLocation: 'CAUPOLICÁN 953 · LIMACHE · TRADICIÓN ITALIANA',
  address: 'Caupolicán 953, 2240376 Limache, Región de Valparaíso',
  shortAddress: 'Caupolicán 953, Limache',
  city: 'Limache',
  region: 'Región de Valparaíso, Chile',
  phoneDisplay: '(33) 241 1105',
  phoneHref: 'tel:+56332411105',
  whatsappReservationUrl: 'https://wa.link/7kylwq',
  instagramHandle: '@vecchiomori',
  instagramUrl: 'https://www.instagram.com/vecchiomori/',
  instagramFollowers: '7.8K',
  officialCartaDriveUrl:
    'https://drive.google.com/drive/folders/1DGUvHMBr-hRuOO66dc0pCX0ofQ40R4bN',
  googleRating: '4.5',
  googleReviewsCount: '162',
  coordinates: {
    lat: -32.99252,
    lng: -71.26559,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Vecchio+Mori,+Caupolican+953,+Limache,+Valparaiso,+Chile',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=-32.99252,-71.26559&hl=es&z=16&output=embed',
  priceRangeLabel: '$10.000 – $35.000 por persona (ref. Google Maps)',
  hero: {
    cadence: 'Pastas artesanales · Pizzas de masa madre · Cafetería · Coctelería italiana',
  },
  serviceNotes: {
    highlights:
      'Casona tradicional con salones, comedor privado y terraza · Pet-friendly · Estacionamiento privado gratuito · Accesibilidad universal · Atendido por sus propios dueños',
  },
  menuClosing: {
    note: 'Precios oficiales vigentes de Carta de Verano (18:00 a 23:00 hrs) y Carta de Vinos 2026 de Vecchio Mori Limache. Valores de sugerencias diurnas disponibles en mesa o vía WhatsApp.',
  },
  // Horarios verificados directamente en la biografía oficial de @vecchiomori:
  // LU a MI 08:00–17:00 · JU y VI 08:00–23:00 · SA 09:00–23:00 · DO 09:00–17:00
  schedule: [
    {
      dayIndex: 1,
      dayName: 'Lunes',
      shortName: 'Lun',
      shifts: [{ open: '08:00', close: '17:00', label: 'Cafetería & Almuerzos' }],
      display: '08:00 – 17:00',
      note: 'Cafetería y almuerzos',
    },
    {
      dayIndex: 2,
      dayName: 'Martes',
      shortName: 'Mar',
      shifts: [{ open: '08:00', close: '17:00', label: 'Cafetería & Almuerzos' }],
      display: '08:00 – 17:00',
      note: 'Cafetería y almuerzos',
    },
    {
      dayIndex: 3,
      dayName: 'Miércoles',
      shortName: 'Mié',
      shifts: [{ open: '08:00', close: '17:00', label: 'Cafetería & Almuerzos' }],
      display: '08:00 – 17:00',
      note: 'Cafetería y almuerzos',
    },
    {
      dayIndex: 4,
      dayName: 'Jueves',
      shortName: 'Jue',
      shifts: [{ open: '08:00', close: '23:00', label: 'Jueves en Vecchio' }],
      display: '08:00 – 23:00',
      note: 'Jueves de pastas y pizzas',
    },
    {
      dayIndex: 5,
      dayName: 'Viernes',
      shortName: 'Vie',
      shifts: [{ open: '08:00', close: '23:00', label: 'Almuerzo & Cena' }],
      display: '08:00 – 23:00',
      note: 'Almuerzo, terraza y cena',
    },
    {
      dayIndex: 6,
      dayName: 'Sábado',
      shortName: 'Sáb',
      shifts: [{ open: '09:00', close: '23:00', label: 'Desayuno, Almuerzo & Cena' }],
      display: '09:00 – 23:00',
      note: 'Jornada extendida y terraza',
    },
    {
      dayIndex: 0,
      dayName: 'Domingo',
      shortName: 'Dom',
      shifts: [{ open: '09:00', close: '17:00', label: 'Almuerzo Familiar' }],
      display: '09:00 – 17:00',
      note: 'Almuerzo familiar italiano',
    },
  ] as DaySchedule[],
} as const;

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function getChileDateParts(date: Date): { dayIndex: number; minutes: number } {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? date.getHours());
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? date.getMinutes());
    const map: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    return {
      dayIndex: map[weekdayStr] ?? date.getDay(),
      minutes: (hour === 24 ? 0 : hour) * 60 + minute,
    };
  } catch {
    return {
      dayIndex: date.getDay(),
      minutes: date.getHours() * 60 + date.getMinutes(),
    };
  }
}

export function getStoreStatus(now: Date = new Date()): StoreStatus {
  const { dayIndex, minutes } = getChileDateParts(now);
  const byDay = new Map(SITE_CONFIG.schedule.map((d) => [d.dayIndex, d]));

  const today = byDay.get(dayIndex);
  if (today && !today.closed && today.shifts) {
    for (const shift of today.shifts) {
      const openMin = parseTimeToMinutes(shift.open);
      const closeMin = parseTimeToMinutes(shift.close);
      if (minutes >= openMin && minutes < closeMin) {
        return {
          isOpen: true,
          headline: `Abierto ahora · Hasta las ${shift.close} hrs`,
          detail: `Hoy ${today.display}`,
          todayIndex: dayIndex,
        };
      }
    }

    const nextShiftToday = today.shifts.find((s) => minutes < parseTimeToMinutes(s.open));
    if (nextShiftToday) {
      return {
        isOpen: false,
        headline: `Cerrado · Abrimos hoy a las ${nextShiftToday.open} hrs`,
        detail: `Hoy ${today.display}`,
        todayIndex: dayIndex,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (dayIndex + offset) % 7;
    const nextDay = byDay.get(nextIdx);
    const firstShift = nextDay?.shifts?.[0];
    if (nextDay && !nextDay.closed && firstShift) {
      const when = offset === 1 ? 'mañana' : `el ${nextDay.dayName.toLowerCase()}`;
      return {
        isOpen: false,
        headline: `Cerrado · Abrimos ${when} a las ${firstShift.open} hrs`,
        detail: `${nextDay.dayName} ${nextDay.display}`,
        todayIndex: dayIndex,
      };
    }
  }

  return {
    isOpen: false,
    headline: 'Consulta nuestros horarios',
    detail: 'Caupolicán 953, Limache',
    todayIndex: dayIndex,
  };
}
