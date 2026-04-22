import { useState } from 'react'
import ProgressBar from './components/ProgressBar'
import StepLoadData from './components/StepLoadData'
import StepBasicInfo from './components/StepBasicInfo'
import StepDeductions from './components/StepDeductions'
import StepTaxCalc from './components/StepTaxCalc'
import StepPayment from './components/StepPayment'

/* 步驟標題定義 */
const STEP_LABELS = [
  '帶入資料',
  '確認基本資訊',
  '核對扣除額',
  '稅額試算',
  '繳費與完成',
]

export default function App() {
  const [currentStep, setCurrentStep] = useState(0)

  /* ---- 表單共享狀態 ---- */
  const [formData, setFormData] = useState({
    name: '',
    idNumber: '',
    address: '',
    standardDeduction: true,
    specialDeductions: [],
    paymentMethod: '',
  })

  /* 所得資料（模擬） */
  const [incomeData] = useState([
    { source: '台灣積體電路公司', type: '薪資所得', amount: 980000 },
    { source: '元大銀行', type: '利息所得', amount: 12500 },
    { source: '台灣證券交易所', type: '股利所得', amount: 45000 },
    { source: '自由接案收入', type: '執行業務所得', amount: 120000 },
  ])

  const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0)

  /* ---- 導航控制 ---- */
  const goNext = () => {
    if (currentStep < STEP_LABELS.length - 1) {
      setCurrentStep((s) => s + 1)
    }
  }

  const goPrev = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1)
    }
  }

  /* ---- 渲染當前步驟 ---- */
  const renderStep = () => {
    const props = { formData, setFormData, incomeData, totalIncome }
    switch (currentStep) {
      case 0:
        return <StepLoadData {...props} />
      case 1:
        return <StepBasicInfo {...props} />
      case 2:
        return <StepDeductions {...props} />
      case 3:
        return <StepTaxCalc {...props} />
      case 4:
        return <StepPayment {...props} goNext={goNext} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-6 sm:py-10">
      {/* 主容器 - 置中白色卡片 */}
      <div className="mx-auto w-full max-w-2xl">
        {/* 標題 */}
        <h1 className="mb-6 text-center text-2xl font-bold text-slate-800 sm:text-3xl">
          114 年度綜合所得稅申報
        </h1>

        {/* 進度條 */}
        <ProgressBar
          steps={STEP_LABELS}
          currentStep={currentStep}
        />

        {/* 內容卡片 */}
        <div className="mt-6 rounded-2xl bg-white shadow-lg shadow-slate-200/60 ring-1 ring-slate-100">
          {/* 步驟內容區域 */}
          <div key={currentStep} className="step-enter p-6 sm:p-8">
            {renderStep()}
          </div>

          {/* 底部按鈕列 */}
          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 sm:px-8">
            {/* 上一步 */}
            {currentStep > 0 ? (
              <button
                id="btn-prev"
                onClick={goPrev}
                className="cursor-pointer rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-slate-50 hover:text-slate-800"
              >
                上一步
              </button>
            ) : (
              <div />
            )}

            {/* 下一步 */}
            {currentStep < STEP_LABELS.length - 1 && (
              <button
                id="btn-next"
                onClick={goNext}
                className="cursor-pointer rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary-600/25 transition-all duration-200 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-700/30"
              >
                下一步
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
