/**
 * StepBasicInfo - 步驟 2：確認基本資訊
 * 姓名、身分證號、地址表單
 */
export default function StepBasicInfo({ formData, setFormData }) {
  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-800">
        確認基本資訊
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        請確認並補充以下個人資料，確保申報正確。
      </p>

      <div className="mt-6 space-y-5">
        {/* 姓名 */}
        <div>
          <label htmlFor="input-name" className="block text-sm font-medium text-slate-700">
            姓名
          </label>
          <input
            id="input-name"
            type="text"
            value={formData.name}
            onChange={handleChange('name')}
            placeholder="請輸入姓名"
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-300 focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        {/* 身分證號 */}
        <div>
          <label htmlFor="input-id" className="block text-sm font-medium text-slate-700">
            身分證字號
          </label>
          <input
            id="input-id"
            type="text"
            value={formData.idNumber}
            onChange={handleChange('idNumber')}
            placeholder="例：A123456789"
            maxLength={10}
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-300 focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        {/* 地址 */}
        <div>
          <label htmlFor="input-address" className="block text-sm font-medium text-slate-700">
            通訊地址
          </label>
          <input
            id="input-address"
            type="text"
            value={formData.address}
            onChange={handleChange('address')}
            placeholder="請輸入通訊地址"
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-300 focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>
      </div>
    </div>
  )
}
