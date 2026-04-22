import { useState, useEffect } from 'react'

/**
 * StepLoadData - 步驟 1：帶入資料
 * 先顯示骨架屏模擬載入，再呈現所得資料列表
 */
export default function StepLoadData({ incomeData, totalIncome }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  /* 金額格式化 */
  const fmt = (n) => n.toLocaleString('zh-TW')

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-800">
        帶入所得資料
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        系統自動帶入國稅局提供之所得資料，請確認以下內容。
      </p>

      {loading ? (
        /* 骨架屏 */
        <div className="mt-6 space-y-3" role="status" aria-label="載入中">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton-pulse flex items-center justify-between rounded-lg bg-slate-50 p-4">
              <div className="space-y-2">
                <div className="h-4 w-36 rounded bg-slate-200" />
                <div className="h-3 w-24 rounded bg-slate-200" />
              </div>
              <div className="h-5 w-20 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      ) : (
        /* 所得列表 */
        <div className="mt-6 space-y-3">
          {incomeData.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 p-4 transition-colors duration-200 hover:bg-slate-50"
            >
              <div>
                <p className="text-sm font-medium text-slate-700">{item.source}</p>
                <p className="mt-0.5 text-xs text-slate-400">{item.type}</p>
              </div>
              <span className="text-sm font-semibold text-slate-800">
                ${fmt(item.amount)}
              </span>
            </div>
          ))}

          {/* 合計 */}
          <div className="flex items-center justify-between rounded-lg bg-primary-50 p-4">
            <span className="text-sm font-semibold text-primary-700">所得合計</span>
            <span className="text-base font-bold text-primary-700">${fmt(totalIncome)}</span>
          </div>
        </div>
      )}
    </div>
  )
}
