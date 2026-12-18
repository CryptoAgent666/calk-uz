/**
 * Credit/Loan calculator for Uzbekistan
 * Supports annuity and differentiated payment schedules
 */

export interface CreditInput {
  amount: number
  annualRate: number
  termMonths: number
  type: 'annuity' | 'differentiated'
}

export interface PaymentScheduleItem {
  month: number
  payment: number
  principal: number
  interest: number
  remainingBalance: number
}

export interface CreditResult {
  monthlyPayment: number
  firstPayment: number
  lastPayment: number
  totalPayment: number
  totalInterest: number
  overpaymentPercent: number
  schedule: PaymentScheduleItem[]
}

export function calculateCredit(input: CreditInput): CreditResult {
  const { amount, annualRate, termMonths, type } = input
  const monthlyRate = annualRate / 100 / 12

  if (type === 'annuity') {
    return calculateAnnuity(amount, monthlyRate, termMonths)
  }
  return calculateDifferentiated(amount, monthlyRate, termMonths)
}

function calculateAnnuity(amount: number, monthlyRate: number, termMonths: number): CreditResult {
  let monthlyPayment: number
  if (monthlyRate === 0) {
    monthlyPayment = amount / termMonths
  } else {
    monthlyPayment = amount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
      (Math.pow(1 + monthlyRate, termMonths) - 1)
  }

  const schedule: PaymentScheduleItem[] = []
  let remainingBalance = amount
  let totalPayment = 0

  for (let month = 1; month <= termMonths; month++) {
    const interest = remainingBalance * monthlyRate
    const principal = monthlyPayment - interest
    remainingBalance = Math.max(0, remainingBalance - principal)

    schedule.push({
      month,
      payment: monthlyPayment,
      principal,
      interest,
      remainingBalance,
    })
    totalPayment += monthlyPayment
  }

  const totalInterest = totalPayment - amount

  return {
    monthlyPayment,
    firstPayment: monthlyPayment,
    lastPayment: monthlyPayment,
    totalPayment,
    totalInterest,
    overpaymentPercent: amount > 0 ? (totalInterest / amount) * 100 : 0,
    schedule,
  }
}

function calculateDifferentiated(amount: number, monthlyRate: number, termMonths: number): CreditResult {
  const principalPayment = amount / termMonths
  const schedule: PaymentScheduleItem[] = []
  let remainingBalance = amount
  let totalPayment = 0

  for (let month = 1; month <= termMonths; month++) {
    const interest = remainingBalance * monthlyRate
    const payment = principalPayment + interest
    remainingBalance = Math.max(0, remainingBalance - principalPayment)

    schedule.push({
      month,
      payment,
      principal: principalPayment,
      interest,
      remainingBalance,
    })
    totalPayment += payment
  }

  const totalInterest = totalPayment - amount

  return {
    monthlyPayment: schedule[0]?.payment ?? 0,
    firstPayment: schedule[0]?.payment ?? 0,
    lastPayment: schedule[schedule.length - 1]?.payment ?? 0,
    totalPayment,
    totalInterest,
    overpaymentPercent: amount > 0 ? (totalInterest / amount) * 100 : 0,
    schedule,
  }
}

/**
 * Досрочное погашение аннуитетного кредита.
 *
 * Досрочный взнос вносится вместе с обычным платежом месяца `earlyPaymentMonth`:
 * к этому моменту сделано `earlyPaymentMonth` обычных платежей. Так считают банки,
 * и так посчитан пример в статье (100 млн, 22%, 5 лет, 20 млн через 12 месяцев:
 * срок −15 месяцев и ~21,9 млн экономии, или платёж ~2 130 000 и ~10,2 млн).
 * Последний платёж при сокращении срока неполный — платится только остаток.
 */
export function calculateEarlyRepayment(
  originalAmount: number,
  annualRate: number,
  termMonths: number,
  earlyPaymentMonth: number,
  earlyPaymentAmount: number,
  reduceType: 'term' | 'payment'
): { savedInterest: number; newTermMonths: number; newMonthlyPayment: number } {
  const monthlyRate = annualRate / 100 / 12
  const originalResult = calculateAnnuity(originalAmount, monthlyRate, termMonths)
  const payment = originalResult.monthlyPayment
  const paidMonths = Math.min(Math.max(Math.round(earlyPaymentMonth), 0), termMonths)

  let balance = originalAmount
  let interestPaid = 0
  for (let m = 1; m <= paidMonths; m++) {
    const interest = balance * monthlyRate
    interestPaid += interest
    balance -= payment - interest
  }

  balance -= earlyPaymentAmount
  if (balance <= 0.005) {
    return {
      savedInterest: Math.max(0, originalResult.totalInterest - interestPaid),
      newTermMonths: paidMonths,
      newMonthlyPayment: 0,
    }
  }

  if (reduceType === 'term') {
    let months = 0
    while (balance > 0.005 && months < termMonths) {
      const interest = balance * monthlyRate
      interestPaid += interest
      balance -= Math.min(payment, balance + interest) - interest
      months++
    }
    return {
      savedInterest: Math.max(0, originalResult.totalInterest - interestPaid),
      newTermMonths: paidMonths + months,
      newMonthlyPayment: payment,
    }
  }

  const remainingMonths = termMonths - paidMonths
  const newResult = calculateAnnuity(balance, monthlyRate, remainingMonths)
  return {
    savedInterest: Math.max(0, originalResult.totalInterest - interestPaid - newResult.totalInterest),
    newTermMonths: termMonths,
    newMonthlyPayment: newResult.monthlyPayment,
  }
}
