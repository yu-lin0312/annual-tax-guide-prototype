/**
 * StepTaxCalc - 步驟 4：稅額試算
 * 根據前面步驟的資料計算應繳/退稅金額
 */

const SPECIAL_AMOUNTS = {
  salary: 218000,
  disability: 218000,
  education: 25000,
  savings: 270000,
  longterm_care: 120000,
}

/* 114 年度累進稅率級距（簡化） */
const TAX_BRACKETS = [
  { limit: 590000, rate: 0.05, deduction: 0 },
  { limit: 1330000, rate: 0.12, deduction: 41300 },
  { limit: 2660000, rate: 0.20, deduction: 147700 },
  { limit: 4980000, rate: 0.30, deduction: 413700 },
  { limit: Infinity, rate: 0.40, deduction: 911700 },
]

function calcTax(taxableIncome) {
  if (taxableIncome <= 0) return 0
  for (const bracket of TAX_BRACKETS) {
    if (taxableIncome <= bracket.limit) {
      return Math.round(taxableIncome * bracket.rate - bracket.deduction)
    }
  }
  return 0
}

export default function StepTaxCalc({ formData, totalIncome }) {
  const fmt = (n) => n.toLocaleString('zh-TW')

  /* 免稅額：個人 $97,000 */
  const exemption = 97000

  /* 一般扣除額 */
  const generalDeduction = formData.standardDeduction ? 131000 : 0

  /* 特別扣除額合計 */
  const specialTotal = formData.specialDeductions.reduce(
    (sum, id) => sum + (SPECIAL_AMOUNTS[id] || 0),
    0
  )

  /* 綜合所得淨額 */
  const netIncome = Math.max(
    totalIncome - exemption - generalDeduction - specialTotal,
    0
  )

  /* 應繳稅額 */
  const taxAmount = calcTax(netIncome)

  /* 模擬已扣繳稅額 */
  const withheld = 85000

  /* 應繳/退稅 */
  const finalAmount = taxAmount - withheld
  const isRefund = finalAmount < 0

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-800">
        稅額試算結果
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        以下為根據您的資料試算之結果，僅供參考。
      </p>

      {/* 試算明細 */}
      <div className="mt-6 space-y-3">
        <DetailRow label="綜合所得總額" value={`$${fmt(totalIncome)}`} />
        <DetailRow label="免稅額" value={`-$${fmt(exemption)}`} sub />
        <DetailRow label="一般扣除額" value={`-$${fmt(generalDeduction)}`} sub />
        <DetailRow label="特別扣除額" value={`-$${fmt(specialTotal)}`} sub />
        <div className="border-t border-slate-100 pt-3">
          <DetailRow label="綜合所得淨額" value={`$${fmt(netIncome)}`} bold />
        </div>
        <DetailRow label="應納稅額" value={`$${fmt(taxAmount)}`} />
        <DetailRow label="已扣繳稅額" value={`-$${fmt(withheld)}`} sub />
      </div>

      {/* 最終金額 - 大字體醒目顯示 */}
      <div
        className={`
          mt-6 rounded-xl p-6 text-center
          ${isRefund
            ? 'bg-success-50 ring-1 ring-success-500/20'
            : 'bg-warning-50 ring-1 ring-warning-500/20'
          }
        `}
      >
        <p className="text-sm font-medium text-slate-500">
          {isRefund ? '預估可退稅金額' : '預估應繳稅額'}
        </p>
        <p
          className={`
            mt-2 text-4xl font-bold tracking-tight sm:text-5xl
            ${isRefund ? 'text-success-600' : 'text-warning-500'}
          `}
        >
          ${fmt(Math.abs(finalAmount))}
        </p>
        <p className="mt-2 text-xs text-slate-400">
          * 此為試算結果，實際金額以國稅局核定為準
        </p>
      </div>
    </div>
  )
}

/* 明細行元件 */
function DetailRow({ label, value, sub = false, bold = false }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${bold ? 'font-semibold text-slate-800' : sub ? 'text-slate-400' : 'text-slate-600'}`}>
        {label}
      </span>
      <span className={`text-sm ${bold ? 'font-bold text-slate-800' : sub ? 'text-slate-400' : 'font-medium text-slate-700'}`}>
        {value}
      </span>
    </div>
  )
}
