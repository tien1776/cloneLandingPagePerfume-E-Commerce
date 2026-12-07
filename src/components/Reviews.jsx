import { useState } from 'react'
import { ArrowLeft, ArrowRight } from './Icons.jsx'
import './Reviews.css'

const reviews = [
  {
    quote:
      'Tôi chưa từng được khen nhiều đến thế. Fig & Cedar lưu hương cả ngày và đến tối về nhà vẫn thơm dịu.',
    name: 'Amanda Lee',
    meta: 'Đã mua hàng · Fig & Cedar',
  },
  {
    quote:
      'Bộ khám phá giúp mọi thứ thật dễ. Ba ngày là tôi biết Neroli Bloom là của mình — từ đó tôi không dùng mùi nào khác.',
    name: 'Priya Raman',
    meta: 'Đã mua hàng · Neroli Bloom',
  },
  {
    quote:
      'Amber Moss đúng như lời hứa: mạnh mẽ trong bữa tối, dịu lại khi sáng. Chai nạp lại của tôi đang trên đường tới.',
    name: 'Tomás Ferreira',
    meta: 'Đã mua hàng · Amber Moss',
  },
]

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const review = reviews[index]
  const step = (delta) => setIndex((i) => (i + delta + reviews.length) % reviews.length)

  return (
    <section className="section reviews">
      <div className="container reviews__grid">
        <figure className="reviews__figure" data-reveal>
          <img
            src="/images/review.jpg"
            alt="Khách hàng cầm chai nước hoa Sylvane áp gần má"
            loading="lazy"
          />
        </figure>

        <div className="reviews__body">
          <p className="eyebrow">[ Đánh giá ]</p>

          <h2 className="display">
            Cảm nhận từ
            <br />
            khách hàng
          </h2>

          <p className="reviews__sub">
            Đánh giá thật từ những người đã tìm thấy mùi hương của mình cùng Sylvane.
          </p>

          <div className="reviews__slide" key={index}>
            <p className="reviews__stars" aria-label="5 trên 5 sao">
              ★★★★★
            </p>
            <blockquote>{review.quote}</blockquote>
          </div>

          <div className="reviews__foot">
            <div className="reviews__who">
              <strong>{review.name}</strong>
              <span>{review.meta}</span>
            </div>

            <div className="reviews__controls">
              <button type="button" onClick={() => step(-1)} aria-label="Đánh giá trước">
                <ArrowLeft />
              </button>
              <span>
                0{index + 1} / 0{reviews.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Đánh giá tiếp theo">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
