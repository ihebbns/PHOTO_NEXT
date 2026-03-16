"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function HomeClient() {
  const [name, setName] = useState("");
  const [num, setNum] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [currentNumber, setCurrentNumber] = useState(null);
  const [reservationNumber, setReservationNumber] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadState() {
    const response = await fetch("/api/admin/auth/reservation-state", { cache: "no-store" });
    const data = await response.json();
    setIsOpen(Boolean(data.isOpen));
    setCurrentNumber(data.currentNumber ?? null);
  }

  useEffect(() => {
    const runLoad = () => {
      void loadState();
    };

    const timer = setTimeout(runLoad, 0);
    const interval = setInterval(runLoad, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setReservationNumber(null);

    if (!name.trim() || !num.trim()) {
      setError("يرجى ملء كل الحقول.");
      return;
    }

    if (!/^\d{8}$/.test(num.trim())) {
      setError("يرجى إدخال رقم هاتف صحيح (8 أرقام).");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), num: num.trim() }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Reservation failed.");
      }

      setReservationNumber(data.reservationNumber);
      setName("");
      setNum("");
      await loadState();
    } catch (submitError) {
      setError(submitError.message || "فشل في إجراء الحجز.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="App home-page">
      <div className="home-overlay" />

      <div className="home-header-wrap">
        <div className="header home-header">
          <Image src="/studio.png" alt="Studio Logo" className="logo home-logo" width={100} height={100} />
          <div className="nine home-title-wrap">
            <h1>
              FOTOGRAFI<span>&quot;Studio Houssem&quot;</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="content-wrapper home-content-wrapper">
        <div className="home-grid">
          <section className="card home-card">
            <div className="home-chip-row">
              <span className={`home-chip ${isOpen ? "open" : "closed"}`}>
                {isOpen ? "الحجز مفتوح الآن" : "الحجز مغلق حالياً"}
              </span>
            </div>

            <h2 className="home-card-title">سجّل الآن وخلي لحظاتك أحلى</h2>
            <p className="home-subtitle">احجز دورك في أقل من دقيقة</p>

            <form onSubmit={handleSubmit} className="home-form">
              <div className="home-input-wrap">
                <i className="fa-regular fa-user home-input-icon" />
                <input
                  className="home-input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="اسمك"
                  required
                />
              </div>
              <div className="home-input-wrap">
                <i className="fa-solid fa-phone home-input-icon" />
                <input
                  className="home-input"
                  value={num}
                  onChange={(event) => setNum(event.target.value)}
                  placeholder="رقم هاتفك"
                  inputMode="numeric"
                  required
                />
              </div>

              <button className="home-submit" disabled={!isOpen || loading} type="submit">
                {isOpen ? (loading ? "جارٍ الحجز..." : "إجراء الحجز") : "نحن مغلقون الآن"}
              </button>
            </form>

            {reservationNumber && (
              <div className="home-success">
                رقم حجزك هو <b>{reservationNumber}</b>. يرجى الحضور إلى الاستوديو عند اقترابه احفظه جيدا.
              </div>
            )}
            {error && <div className="error home-error">{error}</div>}
          </section>

          <section className="reservation-status-container home-status">
            <h2>الرقم الحالي</h2>
            <div className="reservation-number-container">
              <div className="reservation-number-box home-number-box">
                <div className="reservation-number home-number">{currentNumber ?? "--"}</div>
              </div>
            </div>
            <p className="home-status-note">يتم تحديث الرقم الحالي تلقائياً كل 5 ثواني</p>
          </section>
        </div>
      </div>

      <footer className="text-center text-white home-footer">
        <div className="container p-2 home-footer-content">
          <section className="mb-2">
            <div className="row">
              <div className="col-md-4 col-lg-3 mx-auto mt-3">
                <h6 className="text-uppercase mb-3 font-weight-bold">اسم الشركة</h6>
                <p>FOTOGRAFI &quot;Studio Houssem&quot;</p>
              </div>
              <div className="col-md-3 col-lg-3 mx-auto mt-3">
                <h6 className="text-uppercase mb-3 font-weight-bold">خدماتنا</h6>
                <p className="text-white">تصوير الافراح والمناسبات</p>
                <p className="text-white">الصور الرسمية</p>
                <p className="text-white">صور وفيديوهات تسويقية</p>
              </div>
              <div className="col-md-5 col-lg-4 mx-auto mt-3">
                <h6 className="text-uppercase mb-3 font-weight-bold">الاتصال</h6>
                <p>
                  <i className="fas fa-phone mr-2" />{" "}
                  <a href="tel:+21646387383" className="home-phone-link">
                    +216 46 387 383
                  </a>
                </p>
                <p>
                  <i className="fas fa-home mr-2" /> شارع حمادي الغربي، قليبية 8090، تونس
                </p>
                <p>
                  <i className="fas fa-envelope mr-2" />studiohoussem10@gmail.com
                </p>
              </div>
              <div className="col-md-6 col-lg-2 mx-auto mt-3">
                <h6 className="text-uppercase mb-3 font-weight-bold">تابعنا</h6>
                <a
                  className="btn btn-primary btn-floating m-1"
                  style={{ backgroundColor: "#3b5998" }}
                  href="https://www.facebook.com/fotografi.studio.houssem"
                >
                  <i className="fab fa-facebook-f fa-square" />
                </a>
                <a
                  className="btn btn-primary btn-floating m-1"
                  style={{ backgroundColor: "#ac2bac" }}
                  href="https://www.instagram.com/studio_houssem_22097666/"
                >
                  <i className="fab fa-instagram fa-square" />
                </a>
                <a
                  className="btn btn-primary btn-floating m-1"
                  style={{ backgroundColor: "#25D366" }}
                  href="https://api.whatsapp.com/send?phone=+21646387383"
                >
                  <i className="fab fa-whatsapp fa-square" />
                </a>
              </div>
            </div>
          </section>
        </div>
        <div className="p-2 home-footer-bottom">
          © 2026 الحقوق محفوظة
        </div>
      </footer>
    </div>
  );
}
