import { useEffect, useRef } from "react";
import { Link } from "react-router";
import Icon from "./Icon.jsx";

const SEEN_KEY = "vlb-xmas-offer-seen";

/** Festive offer pop-up shown once per browser session. */
export default function OfferPopup() {
  const ref = useRef(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage unavailable: just show it */
    }
    if (seen) return;
    const t = setTimeout(() => ref.current?.showModal?.(), 1200);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      className="offer-popup"
      aria-labelledby="offer-popup-title"
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
    >
      <div className="offer-popup-inner">
        <button type="button" className="offer-popup-close" onClick={close} aria-label="Close offer">
          <Icon name="close" />
        </button>
        <p className="offer-popup-eyebrow">
          <span aria-hidden="true">🎄</span> Christmas Festive Sale <span aria-hidden="true">🎁</span>
        </p>
        <h2 id="offer-popup-title">
          Flat <span>65% OFF</span>
          <small>on all our services</small>
        </h2>
        <div className="offer-popup-highlight">
          <strong>Udyam Registration @ ₹999</strong>
          <span>80% OFF · No hidden fees</span>
        </div>
        <ul className="offer-popup-list">
          <li>Private Limited Company from ₹10,999</li>
          <li>Trademark Registration ₹4,999 + Govt. fees</li>
          <li>GST Registration ₹999</li>
        </ul>
        <div className="btn-row">
          <Link className="btn btn-gold" to="/contact" onClick={close}>
            Claim Offer <Icon name="arrow" />
          </Link>
          <Link className="btn btn-light" to="/services" onClick={close}>
            View All Prices
          </Link>
        </div>
        <p className="offer-popup-fine">Limited-period festive offer.</p>
      </div>
    </dialog>
  );
}
