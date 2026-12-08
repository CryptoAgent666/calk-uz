/**
 * Овуляция и фертильные дни по календарному методу.
 *
 * Овуляция — за 14 дней до следующих месячных (длина лютеиновой фазы почти
 * постоянна, меняется длина фолликулярной). Фертильное окно — 5 дней до
 * овуляции и день овуляции: сперматозоиды живут до 5 дней, яйцеклетка — около
 * суток. Предполагаемая дата родов — правило Негеле с поправкой на длину цикла:
 * первый день последних месячных + 280 дней + (цикл − 28).
 *
 * Метод даёт ориентир, а не гарантию: при нерегулярном цикле ошибка велика,
 * и как способ контрацепции он ненадёжен.
 */

const DAY = 24 * 60 * 60 * 1000
const LUTEAL_PHASE_DAYS = 14
const FERTILE_DAYS_BEFORE = 5

export interface OvulationCycle {
  periodStart: Date
  periodEnd: Date
  ovulation: Date
  fertileStart: Date
  fertileEnd: Date
  nextPeriod: Date
}

export interface OvulationResult {
  cycles: OvulationCycle[]
  /** Если беременность наступит в первом показанном цикле. */
  dueDate: Date
  /** НИПТ (анализ крови) — с 10 недель. */
  niptFrom: Date
  /** Плановое УЗИ второго триместра, на котором видно пол, — 18–21 неделя. */
  ultrasoundFrom: Date
  ultrasoundTo: Date
}

const addDays = (d: Date, days: number) => new Date(d.getTime() + days * DAY)

/** Дата из «YYYY-MM-DD» в полдень по местному времени, чтобы переход на летнее время не сдвигал день. */
export function parseIsoDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return null
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12)
  return isNaN(d.getTime()) ? null : d
}

export function calculateOvulation(
  lastPeriod: Date,
  cycleLength: number,
  periodLength: number,
  /** Сегодня: показываем циклы начиная с текущего. Без него — с указанного. */
  today?: Date | null,
  cyclesToShow = 3,
): OvulationResult {
  const cycle = Math.min(45, Math.max(21, Math.round(cycleLength)))
  const period = Math.min(10, Math.max(2, Math.round(periodLength)))

  // Первый показываемый цикл — тот, в котором сегодня (или ближайший будущий)
  let start = lastPeriod
  if (today) {
    while (addDays(start, cycle) <= today) start = addDays(start, cycle)
  }

  const cycles: OvulationCycle[] = []
  for (let i = 0; i < cyclesToShow; i++) {
    const periodStart = addDays(start, i * cycle)
    const nextPeriod = addDays(periodStart, cycle)
    const ovulation = addDays(nextPeriod, -LUTEAL_PHASE_DAYS)
    cycles.push({
      periodStart,
      periodEnd: addDays(periodStart, period - 1),
      ovulation,
      fertileStart: addDays(ovulation, -FERTILE_DAYS_BEFORE),
      fertileEnd: ovulation,
      nextPeriod,
    })
  }

  const first = cycles[0].periodStart
  return {
    cycles,
    dueDate: addDays(first, 280 + (cycle - 28)),
    niptFrom: addDays(first, 10 * 7 + (cycle - 28)),
    ultrasoundFrom: addDays(first, 18 * 7 + (cycle - 28)),
    ultrasoundTo: addDays(first, 21 * 7 + 6 + (cycle - 28)),
  }
}
