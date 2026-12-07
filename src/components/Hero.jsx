import { ArrowRight } from './Icons.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <img
        className="hero__img"
        src="/images/hero.jpg"
        alt="Người phụ nữ trong khu vườn ngập nắng, tay cầm chai nước hoa thuỷ tinh"
        fetchPriority="high"
      />
      <div className="hero__scrim" aria-hidden="true" />
      <div className="container hero__inner">
        <h1>
          Hương thơm lớn lên từ
          <br />
          những <em>khu vườn hoang</em>.
        </h1>
        <p>
          Nước hoa từ thực vật, được làm để nạp lại. Bắt đầu với bộ thử ba mùi và dùng tại nhà
          trong 7 ngày.
        </p>
        <a className="btn btn--light" href="#featured">
          Xem bộ sưu tập
          <span className="btn__icon">
            <ArrowRight />
          </span>
        </a>
      </div>
    </section>
  )
}
