import { ArrowRight } from './Icons.jsx'
import './Discovery.css'

export default function Discovery() {
  return (
    <section className="section discovery" id="discovery">
      <div className="container discovery__inner">
        <img
          className="discovery__avatars"
          src="/images/avatars.jpg"
          alt="Ba khách hàng đã tìm thấy mùi hương của mình cùng Sylvane"
          loading="lazy"
        />

        <h2 className="display" data-reveal>
          Tìm mùi hương
          <br />
          hợp với chính bạn
        </h2>

        <p>
          Mùi hương dành cho bạn vẫn đang ở đó — hãy bắt đầu với bộ khám phá ba mùi. Miễn phí giao
          hàng cho đơn từ $75.
        </p>

        <a className="btn btn--dark" href="#featured">
          Nhận bộ khám phá
          <span className="btn__icon">
            <ArrowRight />
          </span>
        </a>
      </div>
    </section>
  )
}
