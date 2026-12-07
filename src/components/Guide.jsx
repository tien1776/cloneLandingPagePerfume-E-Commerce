import './Guide.css'

export default function Guide() {
  return (
    <section className="section guide" id="guide">
      <div className="container guide__grid">
        <div className="guide__side">
          <p className="guide__label">Cẩm nang hương thơm Sylvane</p>
          <figure className="guide__figure" data-reveal>
            <img
              src="/images/guide.jpg"
              alt="Hoa neroli và những quả cam chín mọng trên cành"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="guide__body">
          <h2 className="display" data-reveal>
            Một điểm khởi đầu đơn giản để hiểu về tầng hương, nhóm hương và cách mùi hương biến đổi
            trên da
          </h2>

          <div className="guide__copy" data-reveal>
            <p>
              Mỗi mùi hương mở ra theo ba hồi: tầng đầu tươi sáng như bergamot trong Neroli Bloom,
              tầng giữa hé mở sau vài phút, và tầng nền như tuyết tùng trong Fig &amp; Cedar — theo
              bạn cả ngày dài.
            </p>
            <p>
              Từ đó, hãy tìm nhóm hương bạn yêu thích — hoa cỏ, gỗ, cam chanh hay hổ phách — và hiểu
              cách điểm mạch, lớp hương và bảo quản giúp hương lưu lâu hơn. Rồi thử ba mùi tại nhà
              với bộ khám phá trước khi chọn chai đầy đủ.
            </p>
          </div>

          <div className="guide__meta">
            <p>
              Hai mẫu thử miễn phí với mọi đơn hàng,
              <br />
              miễn phí giao hàng cho đơn từ $75
            </p>
            <span>2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}
