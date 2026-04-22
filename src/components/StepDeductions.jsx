/**
 * StepDeductions - 步驟 3：核對扣除額
 * 標準扣除額 / 列舉扣除額選擇 + 特別扣除額勾選
 */

const SPECIAL_DEDUCTIONS = [
  { id: 'salary', label: '薪資所得特別扣除額', amount: 218000 },
  { id: 'disability', label: '身心障礙特別扣除額', amount: 218000 },
  { id: 'education', label: '教育學費特別扣除額', amount: 25000 },
  { id: 'savings', label: '儲蓄投資特別扣除額', amount: 270000 },
  { id: 'longterm_care', label: '長期照顧特別扣除額', amount: 120000 },
]

export default function StepDeductions({ formData, setFormData }) {
  /* 金額格式化 */
  const fmt = (n) => n.toLocaleString('zh-TW')

  /* 切換標準 / 列舉 */
  const handleDeductionType = (isStandard) => {
    setFormData((prev) => ({ ...prev, standardDeduction: isStandard }))
  }

  /* 切換特別扣除額 */
  const toggleSpecial = (id) => {
    setFormData((prev) => {
      const list = prev.specialDeductions.includes(id)
        ? prev.specialDeductions.filter((d) => d !== id)
        : [...prev.specialDeductions, id]
      return { ...prev, specialDeductions: list }
    })
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-800">
        核對扣除額
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        選擇扣除方式並勾選適用的特別扣除額項目。
      </p>

      {/* 一般扣除額 */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-700">一般扣除額</h3>
        <div className="mt-3 space-y-2">
          {/* 標準扣除額 */}
          <label
            htmlFor="radio-standard"
            className={`
              flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all duration-200
              ${formData.standardDeduction
                ? 'border-primary-300 bg-primary-50/60 ring-1 ring-primary-200'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <input
                id="radio-standard"
                type="radio"
                name="deduction-type"
                checked={formData.standardDeduction}
                onChange={() => handleDeductionType(true)}
              />
              <div>
                <p className="text-sm font-medium text-slate-700">標準扣除額</p>
                <p className="text-xs text-slate-400">單身 $131,000 / 有配偶 $262,000</p>
              </div>
            </div>
            <span className="text-sm font-semibold text-primary-600">$131,000</span>
          </label>

          {/* 列舉扣除額 */}
          <label
            htmlFor="radio-itemized"
            className={`
              flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all duration-200
              ${!formData.standardDeduction
                ? 'border-primary-300 bg-primary-50/60 ring-1 ring-primary-200'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <input
                id="radio-itemized"
                type="radio"
                name="deduction-type"
                checked={!formData.standardDeduction}
                onChange={() => handleDeductionType(false)}
              />
              <div>
                <p className="text-sm font-medium text-slate-700">列舉扣除額</p>
                <p className="text-xs text-slate-400">保險費、醫藥費、捐贈等</p>
              </div>
            </div>
            <span className="text-sm font-semibold text-slate-500">自行填列</span>
          </label>
        </div>
      </div>

      {/* 特別扣除額 */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-700">特別扣除額</h3>
        <div className="mt-3 space-y-2">
          {SPECIAL_DEDUCTIONS.map((item) => {
            const checked = formData.specialDeductions.includes(item.id)
            return (
              <label
                key={item.id}
                htmlFor={`chk-${item.id}`}
                className={`
                  flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all duration-200
                  ${checked
                    ? 'border-primary-300 bg-primary-50/60 ring-1 ring-primary-200'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <input
                    id={`chk-${item.id}`}
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleSpecial(item.id)}
                  />
                  <span className="text-sm font-medium text-slate-700">{item.label}</span>
                </div>
                <span className="text-xs font-medium text-slate-400">
                  上限 ${fmt(item.amount)}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )
}
