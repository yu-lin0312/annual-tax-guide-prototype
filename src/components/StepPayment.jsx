import { useState } from 'react'

/**
 * StepPayment - 步驟 5：繳費與完成
 * 選擇繳費方式 → 提交 → 成功畫面
 */

const PAYMENT_METHODS = [
  {
    id: 'credit',
    label: '信用卡繳費',
    desc: '支援 VISA、MasterCard、JCB',
    icon: (
      <svg className="h-6 w-6 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="3" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    id: 'transfer',
    label: '銀行轉帳',
    desc: '使用 ATM 或網路銀行轉帳',
    icon: (
      <svg className="h-6 w-6 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="18" rx="3" />
        <path d="M12 8v4l2 2" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    id: 'convenience',
    label: '超商繳費',
    desc: '列印繳費單至四大超商繳納',
    icon: (
      <svg className="h-6 w-6 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
]

export default function StepPayment({ formData, setFormData }) {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSelect = (id) => {
    setFormData((prev) => ({ ...prev, paymentMethod: id }))
  }

  const handleSubmit = () => {
    setSubmitting(true)
    /* 模擬提交延遲 */
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1200)
  }

  /* ---- 提交成功畫面 ---- */
  if (submitted) {
    return (
      <div className="step-enter py-8 text-center">
        {/* 成功圖示 */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success-50">
          <svg className="h-10 w-10 text-success-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2 className="mt-6 text-2xl font-bold text-slate-800">
          申報成功
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          您的 114 年度綜合所得稅已成功送出申報！
        </p>

        {/* 案件資訊 */}
        <div className="mx-auto mt-6 max-w-xs rounded-lg bg-slate-50 p-4 text-left">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">案件編號</span>
            <span className="font-medium text-slate-700">TX-2026-0421-8837</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-slate-400">申報日期</span>
            <span className="font-medium text-slate-700">2026/04/22</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-slate-400">繳費方式</span>
            <span className="font-medium text-slate-700">
              {PAYMENT_METHODS.find((m) => m.id === formData.paymentMethod)?.label || '-'}
            </span>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-400">
          繳費通知將寄至您的電子信箱，請留意查收。
        </p>
      </div>
    )
  }

  /* ---- 繳費選擇畫面 ---- */
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-800">
        選擇繳費方式
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        請選擇您偏好的繳費方式，選擇後點擊送出申報。
      </p>

      <div className="mt-6 space-y-3">
        {PAYMENT_METHODS.map((method) => {
          const selected = formData.paymentMethod === method.id
          return (
            <label
              key={method.id}
              htmlFor={`pay-${method.id}`}
              className={`
                flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-all duration-200
                ${selected
                  ? 'border-primary-300 bg-primary-50/60 ring-1 ring-primary-200'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }
              `}
            >
              <input
                id={`pay-${method.id}`}
                type="radio"
                name="payment"
                checked={selected}
                onChange={() => handleSelect(method.id)}
              />
              <div className="flex items-center gap-3">
                {method.icon}
                <div>
                  <p className="text-sm font-medium text-slate-700">{method.label}</p>
                  <p className="text-xs text-slate-400">{method.desc}</p>
                </div>
              </div>
            </label>
          )
        })}
      </div>

      {/* 送出按鈕 */}
      <button
        id="btn-submit"
        onClick={handleSubmit}
        disabled={!formData.paymentMethod || submitting}
        className={`
          mt-6 w-full cursor-pointer rounded-lg py-3 text-sm font-semibold text-white
          transition-all duration-200
          ${formData.paymentMethod && !submitting
            ? 'bg-primary-600 shadow-md shadow-primary-600/25 hover:bg-primary-700'
            : 'cursor-not-allowed bg-slate-300'
          }
        `}
      >
        {submitting ? '申報送出中...' : '確認送出申報'}
      </button>
    </div>
  )
}
