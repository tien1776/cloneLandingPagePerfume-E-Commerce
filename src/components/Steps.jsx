import './Steps.css'

const steps = [
  {
    num: '01',
    title: 'Khám phá',
    text: 'Làm trắc nghiệm hương thơm để tìm ra nhóm hương và tầng hương bạn yêu thích.',
    image: '/images/step-1.jpg',
    alt: 'Những bông hoa trắng trên cành lá xanh',
  },
  {
    num: '02',
    title: 'Dùng thử',
    text: 'Thử ba lọ mẫu tại nhà trong 7 ngày, trên chính làn da và nhịp sống của bạn.',
    image: '/images/step-2.jpg',
    alt: 'Dãy chai nước hoa trên bàn gỗ dưới nắng',
  },
  {
    num: '03',
    title: 'Chọn mùi',
    text: 'Chọn chai đầy đủ cho mùi bạn thích nhất — giá trị bộ khám phá được trừ lại.',
    image: '/images/step-3.jpg',
    alt: 'Người phụ nữ đưa chai nước hoa lên cổ trong ánh sáng ấm',
  },
]

export default function Steps() {
  return (
    <section className="section steps">
      <div className="container">
        <header className="steps__head">
          <p className="eyebrow">[ Cách hoạt động ]</p>
          <h2 className="display" data-reveal>
            Tìm mùi hương của riêng bạn
            <br />
            <span className="steps__muted">qua ba bước đơn giản</span>
          </h2>
        </header>

        <div className="steps__grid">
          {steps.map((step) => (
            <article className="step" key={step.num} data-reveal>
              <span className="step__num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <img src={step.image} alt={step.alt} loading="lazy" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
