import { useState, useEffect } from 'react'
import { FiX, FiSave, FiArrowRight, FiCheckCircle, FiUploadCloud, FiLoader } from 'react-icons/fi'
import { api } from '@/lib/api'

const HeroSlideEditor = ({ item, onClose, onSave }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [uploading, setUploading] = useState(false)
  const [form, setForm] = useState({
    page_slug: item?.page_slug || "home",
    image: "",
    image_mobile: "",
    logo: "",
    sort_order: 0,
    is_active: true,
    primary_button_style: "filled",
    secondary_button_style: "outlined",
    primary_button_color: "#ff6b9d",
    secondary_button_color: "#ffffff",
    translations: {
      fa: { title: "", subtitle: "", primary_button_text: "", primary_button_link: "", secondary_button_text: "", secondary_button_link: "" },
      en: { title: "", subtitle: "", primary_button_text: "", primary_button_link: "", secondary_button_text: "", secondary_button_link: "" },
      ar: { title: "", subtitle: "", primary_button_text: "", primary_button_link: "", secondary_button_text: "", secondary_button_link: "" }
    }
  })

  useEffect(() => {
    if (item?.id) {
      const loadFullData = async () => {
        try {
          const translations = {}
          for (const locale of ['fa', 'en', 'ar']) {
            const response = await fetch(`/api/hero-slides?locale=${locale}&includeInactive=true`)
            const result = await response.json()
            const foundItem = result.data?.find(s => s.id === item.id)
            if (foundItem) {
              translations[locale] = {
                title: foundItem.title || "",
                subtitle: foundItem.subtitle || "",
                primary_button_text: foundItem.primary_button_text || "",
                primary_button_link: foundItem.primary_button_link || "",
                secondary_button_text: foundItem.secondary_button_text || "",
                secondary_button_link: foundItem.secondary_button_link || ""
              }
            } else {
              translations[locale] = { title: "", subtitle: "", primary_button_text: "", primary_button_link: "", secondary_button_text: "", secondary_button_link: "" }
            }
          }
          setForm({
            page_slug: item.page_slug || "home",
            image: item.image || "",
            image_mobile: item.image_mobile || "",
            logo: item.logo || "",
            sort_order: item.sort_order || 0,
            is_active: item.is_active !== false,
            primary_button_style: item.primary_button_style || "filled",
            secondary_button_style: item.secondary_button_style || "outlined",
            primary_button_color: item.primary_button_color || "#ff6b9d",
            secondary_button_color: item.secondary_button_color || "#ffffff",
            translations
          })
        } catch (err) {
          console.error("Error loading hero slide:", err)
        }
      }
      loadFullData()
    }
  }, [item])

  const uploadImage = async (file) => {
    setUploading(true)
    try {
      const result = await api.uploadFile(file)
      setForm(prev => ({ ...prev, image: result.url }))
    } catch (err) {
      alert("خطا در آپلود")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="fullscreen-modal hero-slide-modal">
      <div className="fsm-header">
        <h2>🎬 {item?.id ? "ویرایش اسلاید" : "افزودن اسلاید جدید"}</h2>
        <button onClick={onClose} className="fsm-close">
          <FiX size={24} />
        </button>
      </div>

      <div className="fsm-body simple">
        <div className="simple-form">
          {/* Step 1: تصویر */}
          {currentStep === 1 && (
            <div className="form-step active">
              <div className="step-header">
                <h3>📸 مرحله 1: تصاویر اسلاید</h3>
                <p>تصاویر را برای دسکتاپ و موبایل آپلود کنید</p>
              </div>
              
              <div className="image-grid-upload three-col">
                <div className="image-upload-col">
                  <h4>🖥️ تصویر دسکتاپ *</h4>
                  <p className="upload-hint">سایز: 1920x800px</p>
                  {form.image ? (
                    <div className="uploaded-image">
                      <img src={form.image} alt="Desktop" />
                      <button onClick={() => setForm(prev => ({ ...prev, image: "" }))} className="remove-image">
                        <FiX /> حذف
                      </button>
                    </div>
                  ) : (
                    <label className="upload-zone small">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => e.target.files[0] && uploadImage(e.target.files[0])}
                        disabled={uploading}
                      />
                      {uploading ? (
                        <>
                          <FiLoader className="spin" size={32} />
                          <p>آپلود...</p>
                        </>
                      ) : (
                        <>
                          <FiUploadCloud size={32} />
                          <p>آپلود تصویر دسکتاپ</p>
                        </>
                      )}
                    </label>
                  )}
                </div>

                <div className="image-upload-col">
                  <h4>📱 تصویر موبایل (اختیاری)</h4>
                  <p className="upload-hint">سایز: 768x1024px</p>
                  {form.image_mobile ? (
                    <div className="uploaded-image">
                      <img src={form.image_mobile} alt="Mobile" />
                      <button onClick={() => setForm(prev => ({ ...prev, image_mobile: "" }))} className="remove-image">
                        <FiX /> حذف
                      </button>
                    </div>
                  ) : (
                    <label className="upload-zone small">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={async (e) => {
                          if (!e.target.files[0]) return
                          setUploading(true)
                          try {
                            const result = await api.uploadFile(e.target.files[0])
                            setForm(prev => ({ ...prev, image_mobile: result.url }))
                          } catch (err) {
                            alert("خطا در آپلود")
                          } finally {
                            setUploading(false)
                          }
                        }}
                        disabled={uploading}
                      />
                      {uploading ? (
                        <>
                          <FiLoader className="spin" size={32} />
                          <p>آپلود...</p>
                        </>
                      ) : (
                        <>
                          <FiUploadCloud size={32} />
                          <p>آپلود تصویر موبایل</p>
                        </>
                      )}
                    </label>
                  )}
                </div>

                <div className="image-upload-col">
                  <h4>🎨 لوگو (اختیاری)</h4>
                  <p className="upload-hint">400x200px (PNG شفاف)</p>
                  {form.logo ? (
                    <div className="uploaded-image">
                      <img src={form.logo} alt="Logo" style={{background: '#333'}} />
                      <button onClick={() => setForm(prev => ({ ...prev, logo: "" }))} className="remove-image">
                        <FiX /> حذف
                      </button>
                    </div>
                  ) : (
                    <label className="upload-zone small">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={async (e) => {
                          if (!e.target.files[0]) return
                          setUploading(true)
                          try {
                            const result = await api.uploadFile(e.target.files[0])
                            setForm(prev => ({ ...prev, logo: result.url }))
                          } catch (err) {
                            alert("خطا در آپلود")
                          } finally {
                            setUploading(false)
                          }
                        }}
                        disabled={uploading}
                      />
                      {uploading ? (
                        <>
                          <FiLoader className="spin" size={32} />
                          <p>آپلود...</p>
                        </>
                      ) : (
                        <>
                          <FiUploadCloud size={32} />
                          <p>آپلود لوگو</p>
                        </>
                      )}
                    </label>
                  )}
                </div>
              </div>

              <div className="image-tips">
                <strong>💡 نکات مهم:</strong>
                <ul>
                  <li>تصویر دسکتاپ: <code>1920x800</code> پیکسل (نسبت 2.4:1)</li>
                  <li>تصویر موبایل: <code>768x1024</code> پیکسل (نسبت 3:4)</li>
                  <li>لوگو: <code>400x200</code> پیکسل - PNG شفاف</li>
                  <li>فرمت توصیه شده: <code>JPG</code> یا <code>WebP</code></li>
                  <li>حجم: کمتر از <code>500KB</code> برای بهترین سرعت</li>
                </ul>
              </div>

              <div className="step-actions">
                <button onClick={onClose} className="step-btn secondary">انصراف</button>
                <button onClick={() => setCurrentStep(2)} className="step-btn primary" disabled={!form.image}>
                  مرحله بعد <FiArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: محتوای فارسی */}
          {currentStep === 2 && (
            <div className="form-step active">
              <div className="step-header">
                <h3>📝 مرحله 2: محتوای فارسی</h3>
                <p>عنوان و توضیحات اسلاید را به فارسی وارد کنید</p>
              </div>
              
              <div className="input-box">
                <label>عنوان اصلی *</label>
                <input 
                  type="text"
                  value={form.translations.fa.title} 
                  onChange={(e) => setForm(prev => ({
                    ...prev,
                    translations: {
                      ...prev.translations,
                      fa: { ...prev.translations.fa, title: e.target.value }
                    }
                  }))}
                  placeholder="مثال: بهترین تجربه سرگرمی" 
                  className="big-input"
                />
              </div>

              <div className="input-box">
                <label>توضیحات کوتاه</label>
                <textarea 
                  value={form.translations.fa.subtitle} 
                  onChange={(e) => setForm(prev => ({
                    ...prev,
                    translations: {
                      ...prev.translations,
                      fa: { ...prev.translations.fa, subtitle: e.target.value }
                    }
                  }))}
                  placeholder="توضیحات جزئی‌تر" 
                  className="big-input"
                  rows={3}
                />
              </div>

              <div className="step-actions">
                <button onClick={() => setCurrentStep(1)} className="step-btn secondary">بازگشت</button>
                <button onClick={() => setCurrentStep(3)} className="step-btn primary" disabled={!form.translations.fa.title}>
                  مرحله بعد <FiArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: دکمه‌های فارسی */}
          {currentStep === 3 && (
            <div className="form-step active">
              <div className="step-header">
                <h3>🔘 مرحله 3: دکمه‌ها (فارسی)</h3>
                <p>متن و لینک دکمه‌های اسلاید را تنظیم کنید</p>
              </div>
              
              <div className="button-config">
                <h4>🔵 دکمه اصلی</h4>
                <div className="input-box">
                  <label>متن دکمه</label>
                  <input 
                    type="text"
                    value={form.translations.fa.primary_button_text} 
                    onChange={(e) => setForm(prev => ({
                      ...prev,
                      translations: {
                        ...prev.translations,
                        fa: { ...prev.translations.fa, primary_button_text: e.target.value }
                      }
                    }))}
                    placeholder="مثال: بیشتر بدانید" 
                    className="big-input"
                  />
                </div>
                <div className="input-box">
                  <label>لینک دکمه</label>
                  <input 
                    type="text"
                    value={form.translations.fa.primary_button_link} 
                    onChange={(e) => setForm(prev => ({
                      ...prev,
                      translations: {
                        ...prev.translations,
                        fa: { ...prev.translations.fa, primary_button_link: e.target.value }
                      }
                    }))}
                    placeholder="/fa/products" 
                    className="big-input"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="button-config">
                <h4>🟢 دکمه فرعی</h4>
                <div className="input-box">
                  <label>متن دکمه</label>
                  <input 
                    type="text"
                    value={form.translations.fa.secondary_button_text} 
                    onChange={(e) => setForm(prev => ({
                      ...prev,
                      translations: {
                        ...prev.translations,
                        fa: { ...prev.translations.fa, secondary_button_text: e.target.value }
                      }
                    }))}
                    placeholder="مثال: تماس با ما" 
                    className="big-input"
                  />
                </div>
                <div className="input-box">
                  <label>لینک دکمه</label>
                  <input 
                    type="text"
                    value={form.translations.fa.secondary_button_link} 
                    onChange={(e) => setForm(prev => ({
                      ...prev,
                      translations: {
                        ...prev.translations,
                        fa: { ...prev.translations.fa, secondary_button_link: e.target.value }
                      }
                    }))}
                    placeholder="/fa/Contact" 
                    className="big-input"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="step-actions">
                <button onClick={() => setCurrentStep(2)} className="step-btn secondary">بازگشت</button>
                <button onClick={() => setCurrentStep(4)} className="step-btn primary">
                  مرحله بعد <FiArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: استایل دکمه‌ها */}
          {currentStep === 4 && (
            <div className="form-step active">
              <div className="step-header">
                <h3>🎨 مرحله 4: طراحی دکمه‌ها</h3>
                <p>استایل و رنگ دکمه‌ها را سفارشی کنید</p>
              </div>
              
              <div className="button-style-config">
                <h4>دکمه اصلی</h4>
                <div className="style-options">
                  <label className="style-option">
                    <input 
                      type="radio" 
                      name="primary_style" 
                      value="filled"
                      checked={form.primary_button_style === "filled"}
                      onChange={(e) => setForm(prev => ({ ...prev, primary_button_style: e.target.value }))}
                    />
                    <div className="option-preview filled" style={{ background: form.primary_button_color }}>پر شده</div>
                  </label>
                  <label className="style-option">
                    <input 
                      type="radio" 
                      name="primary_style" 
                      value="outlined"
                      checked={form.primary_button_style === "outlined"}
                      onChange={(e) => setForm(prev => ({ ...prev, primary_button_style: e.target.value }))}
                    />
                    <div className="option-preview outlined" style={{ borderColor: form.primary_button_color, color: form.primary_button_color }}>خطی</div>
                  </label>
                </div>
                <div className="input-box">
                  <label>رنگ دکمه</label>
                  <input 
                    type="color" 
                    value={form.primary_button_color}
                    onChange={(e) => setForm(prev => ({ ...prev, primary_button_color: e.target.value }))}
                    className="color-input"
                  />
                </div>
              </div>

              <div className="button-style-config">
                <h4>دکمه فرعی</h4>
                <div className="style-options">
                  <label className="style-option">
                    <input 
                      type="radio" 
                      name="secondary_style" 
                      value="filled"
                      checked={form.secondary_button_style === "filled"}
                      onChange={(e) => setForm(prev => ({ ...prev, secondary_button_style: e.target.value }))}
                    />
                    <div className="option-preview filled" style={{ background: form.secondary_button_color }}>پر شده</div>
                  </label>
                  <label className="style-option">
                    <input 
                      type="radio" 
                      name="secondary_style" 
                      value="outlined"
                      checked={form.secondary_button_style === "outlined"}
                      onChange={(e) => setForm(prev => ({ ...prev, secondary_button_style: e.target.value }))}
                    />
                    <div className="option-preview outlined" style={{ borderColor: form.secondary_button_color, color: form.secondary_button_color }}>خطی</div>
                  </label>
                </div>
                <div className="input-box">
                  <label>رنگ دکمه</label>
                  <input 
                    type="color" 
                    value={form.secondary_button_color}
                    onChange={(e) => setForm(prev => ({ ...prev, secondary_button_color: e.target.value }))}
                    className="color-input"
                  />
                </div>
              </div>

              <div className="step-actions">
                <button onClick={() => setCurrentStep(3)} className="step-btn secondary">بازگشت</button>
                <button onClick={() => setCurrentStep(5)} className="step-btn primary">
                  مرحله بعد <FiArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 5: تنظیمات نهایی */}
          {currentStep === 5 && (
            <div className="form-step active">
              <div className="step-header">
                <h3>⚙️ مرحله 5: تنظیمات نهایی</h3>
                <p>ترتیب نمایش و وضعیت اسلاید</p>
              </div>

              <div className="input-box">
                <label>صفحه مقصد</label>
                <select 
                  value={form.page_slug} 
                  onChange={(e) => setForm(p => ({ ...p, page_slug: e.target.value }))}
                  className="big-input"
                  style={{ background: '#1e293b', color: 'white', padding: '12px' }}
                >
                  <option value="home">صفحه اصلی</option>
                  <option value="laser-tag">لیزر تگ</option>
                  <option value="laser-maze">لیزرماز</option>
                  <option value="horror-zone">حریم وحشت</option>
                </select>
              </div>

              <div className="input-box">
                <label>ترتیب نمایش (کوچکتر = اولتر)</label>
                <input 
                  type="number" 
                  value={form.sort_order} 
                  onChange={(e) => setForm(p => ({ ...p, sort_order: parseInt(e.target.value) || 0 }))} 
                  className="big-input"
                  min="0"
                />
              </div>

              <div className="checkbox-box">
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={form.is_active} 
                    onChange={(e) => setForm(p => ({ ...p, is_active: e.target.checked }))} 
                  />
                  <span className="slider"></span>
                </label>
                <div>
                  <strong>وضعیت: {form.is_active ? '✅ فعال' : '❌ غیرفعال'}</strong>
                  <p>اسلاید غیرفعال در سایت نمایش داده نمی‌شود</p>
                </div>
              </div>

              <div className="step-actions">
                <button onClick={() => setCurrentStep(4)} className="step-btn secondary">بازگشت</button>
                <button 
                  onClick={() => { 
                    onSave(item?.id, {
                      slide: {
                        page_slug: form.page_slug,
                        image: form.image,
                        image_mobile: form.image_mobile,
                        logo: form.logo,
                        sort_order: form.sort_order,
                        is_active: form.is_active,
                        primary_button_style: form.primary_button_style,
                        secondary_button_style: form.secondary_button_style,
                        primary_button_color: form.primary_button_color,
                        secondary_button_color: form.secondary_button_color
                      },
                      translations: form.translations
                    }); 
                    onClose() 
                  }} 
                  className="step-btn success"
                >
                  <FiCheckCircle /> ذخیره نهایی
                </button>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          <div className="progress-steps">
            {[1, 2, 3, 4, 5].map(step => (
              <div 
                key={step} 
                className={`progress-step ${currentStep >= step ? 'active' : ''} ${currentStep === step ? 'current' : ''}`}
                onClick={() => step <= currentStep && setCurrentStep(step)}
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSlideEditor

