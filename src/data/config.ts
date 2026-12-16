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
 * Configuración central de marca (fácil de rebrandear para cualquier ristorante italiano).
 */
export const SITE_CONFIG = {
  brandName: 'Osteria Bellini',
  subtitle: 'Ristorante & Cafetería',
  tagline: 'Ristorante & Cafetería · Tradición Italiana en Viña del Mar',
  eyebrowLocation: 'AV. LIBERTAD 420 · VIÑA DEL MAR · TRADICIÓN ITALIANA',
  address: 'Av. Libertad 420, Viña del Mar, Región de Valparaíso',
  shortAddress: 'Av. Libertad 420, Viña del Mar',
  streetOnly: 'Av. Libertad 420',
  city: 'Viña del Mar',
  region: 'Región de Valparaíso, Chile',
  phoneDisplay: '(32) 200 1105',
  phoneHref: 'tel:+56322001105',
  whatsappReservationUrl: 'https://wa.me/56900000000',
  instagramHandle: '@osteriabellini',
  instagramUrl: 'https://www.instagram.com/',
  instagramFollowers: '8.4K',
  officialCartaDriveUrl: '#',
  googleRating: '4.8',
  googleReviewsCount: '184',
  coordinates: {
    lat: -33.0153,
    lng: -71.55,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Libertad+420,+Vina+del+Mar,+Valparaiso,+Chile',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=-33.0153,-71.55&hl=es&z=16&output=embed',
  priceRangeLabel: '$10.000 – $35.000 por persona',
  hero: {
    cadence: 'Pastas artesanales · Pizzas de masa madre · Cafetería · Coctelería italiana',
  },
  serviceNotes: {
    highlights:
      'Casona tradicional con salones, comedor privado y terraza · Pet-friendly · Estacionamiento privado gratuito · Accesibilidad universal · Atendido por sus propios dueños',
  },
  menuClosing: {
    note: 'Precios referenciales de Carta de Temporada (18:00 a 23:00 hrs) y Carta de Vinos de Osteria Bellini. Sugerencias diurnas disponibles en mesa o vía WhatsApp.',
  },
  // Horarios de atención:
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
      shifts: [{ open: '08:00', close: '23:00', label: 'Jueves en Osteria' }],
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
    detail: SITE_CONFIG.shortAddress,
    todayIndex: dayIndex,
  };
}
