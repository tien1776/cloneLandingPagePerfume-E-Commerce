import './Manifesto.css'

export default function Manifesto() {
  return (
    <section className="section manifesto">
      <div className="container">
        <p className="manifesto__lead" data-reveal>
          Dù bạn dùng mỗi ngày hay để dành cho buổi tối, Sylvane được tạo nên để trở thành một phần
          con người bạn.
        </p>

        <div className="manifesto__stage">
          <div className="manifesto__label">
            <strong>Sylvane No. 07</strong>
            <span>Eau de Parfum · 100 ml</span>
          </div>

          <img
            className="manifesto__bottle"
            src="/images/bottle.png"
            alt="Chai nước hoa Sylvane No. 07 bằng thuỷ tinh hổ phách, nắp pha lê"
            loading="lazy"
          />

          <div className="manifesto__label manifesto__label--end">
            <strong>Chai thuỷ tinh nạp lại</strong>
            <span>Thuỷ tinh tái chế &amp; nắp đồng thau đặc</span>
          </div>
        </div>
      </div>
    </section>
  )
}
