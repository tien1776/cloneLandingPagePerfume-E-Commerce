import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Droplet } from './Icons.jsx'
import './Collection.css'

const slides = [
  {
    title: ['Mạnh mẽ khi đêm,', 'dịu dàng khi sáng'],
    body: 'Mỗi bộ sưu tập được các nhà pha hương của chúng tôi tạo quanh một cảm xúc duy nhất — để việc tìm mùi hương của bạn trở nên tự nhiên, không bao giờ quá tải.',
    image: '/images/collection-evening.jpg',
    alt: 'Người đàn ông trong ánh chiều ấm, tay cầm chai nước hoa hổ phách',
    card: {
      label: 'Bộ sưu tập Ban đêm',
      text: 'Những hỗn hương sâu lắng, gợi cảm từ trầm hương, hoa hồng và hổ phách tối — dành cho bữa tối dưới ánh nến và những đêm muộn.',
    },
  },
  {
    title: ['Ánh sáng từ', 'giờ đầu tiên'],
    body: 'Buổi sáng mở ra trên làn da mộc: hoa cỏ còn đọng sương và cam chanh xanh, lặng lẽ ở lại bên bạn cả ngày.',
    image: '/images/collection-morning.jpg',
    alt: 'Người phụ nữ cầm chai nước hoa trong nắng hoàng hôn vàng óng',
    card: {
      label: 'Bộ sưu tập Buổi sáng',
      text: 'Hoa cỏ đọng sương, trà trắng và cam chanh xanh — để dùng trên làn da mộc lúc bình minh.',
    },
  },
  {
    title: ['Được trồng,', 'không phải pha chế'],
    body: 'Lá vả, hoa neroli và đá ẩm được chưng cất từ chính những cây chúng tôi trồng, rồi đóng chai thủ công theo từng lô nhỏ.',
    image: '/images/collection-garden.jpg',
    alt: 'Đôi tay nâng chai nước hoa thuỷ tinh giữa lá xanh dưới nắng lọc qua tán cây',
    card: {
      label: 'Bộ sưu tập Khu vườn',
      text: 'Lá vả, hoa neroli và đá ẩm, chưng cất từ những cây chúng tôi tự trồng.',
    },
  },
]

export default function Collection() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]

  return (
    <section className="section collection" id="collection">
      <div className="container collection__grid">
        <div className="collection__intro">
          <p className="eyebrow">[ Bộ sưu tập ]</p>

          <h2 className="display" key={`title-${index}`}>
            {slide.title[0]}
            <br />
            {slide.title[1]}
          </h2>

          <p className="collection__body">{slide.body}</p>

          <a className="btn btn--dark" href="#featured">
            Xem bộ sưu tập
            <span className="btn__icon">
              <ArrowRight />
            </span>
          </a>

          <div className="collection__nav">
            <div className="collection__bars">
              {slides.map((item, i) => (
                <button
                  key={item.card.label}
                  type="button"
                  className={`collection__bar${i === index ? ' is-active' : ''}`}
                  aria-label={`Xem ${item.card.label}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <span className="collection__count">
              0{index + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        <figure className="collection__media">
          <img key={slide.image} src={slide.image} alt={slide.alt} loading="lazy" />

          <figcaption className="collection__card" key={`card-${index}`}>
            <span className="collection__card-icon">
              <Droplet />
            </span>
            <p className="collection__card-label">{slide.card.label}</p>
            <p className="collection__card-text">{slide.card.text}</p>
            <a className="collection__card-link" href="#featured">
              Khám phá bộ sưu tập
              <ArrowUpRight />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
