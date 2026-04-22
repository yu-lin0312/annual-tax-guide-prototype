/**
 * ProgressBar - 頂部進度條
 * 以步驟圓點 + 連接線顯示目前進度
 */
export default function ProgressBar({ steps, currentStep }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm shadow-slate-200/60 ring-1 ring-slate-100 sm:p-6">
      <div className="flex items-center justify-between">
        {steps.map((label, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep

          return (
            <div key={label} className="flex flex-1 items-center">
              {/* 步驟圓點 */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold
                    transition-all duration-300
                    ${isCompleted
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30'
                      : isActive
                        ? 'bg-primary-100 text-primary-700 ring-2 ring-primary-400 ring-offset-2'
                        : 'bg-slate-100 text-slate-400'
                    }
                  `}
                >
                  {isCompleted ? (
                    /* 完成勾勾 SVG */
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                {/* 步驟名稱 - 僅桌面顯示 */}
                <span
                  className={`
                    mt-2 hidden text-center text-xs sm:block
                    ${isCompleted || isActive ? 'font-medium text-slate-700' : 'text-slate-400'}
                  `}
                >
                  {label}
                </span>
              </div>

              {/* 連接線 */}
              {index < steps.length - 1 && (
                <div className="mx-1 h-0.5 flex-1 sm:mx-2">
                  <div
                    className={`
                      h-full rounded-full transition-colors duration-300
                      ${index < currentStep ? 'bg-primary-500' : 'bg-slate-200'}
                    `}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* 手機版 - 顯示當前步驟名稱 */}
      <div className="mt-3 text-center text-sm font-medium text-primary-600 sm:hidden">
        步驟 {currentStep + 1}：{steps[currentStep]}
      </div>
    </div>
  )
}
