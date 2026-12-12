import { useState } from "react";
import { Link } from "react-router";
import { CheckList, Notice, PageHero, usePageMeta } from "../components/common.jsx";
import { formatPrice } from "../data/services.js";
import { CUSTOMER_TYPES, DSC_PRODUCTS, ORG_NOTE } from "../data/dscPrices.js";

export default function DscCalculator() {
  usePageMeta(
    "DSC Price Calculator | VL Bizbridge – Digital Signature Certificate",
    "Calculate the price of a Digital Signature Certificate (DSC) by class, validity, customer type and USB token option."
  );

  const [type, setType] = useState("Individual");
  const [productId, setProductId] = useState("class3");
  const [years, setYears] = useState(1);
  const [token, setToken] = useState(true);

  const products = DSC_PRODUCTS.filter((p) => p.prices[type]);
  const product = products.find((p) => p.id === productId) || products[0];
  const validities = Object.keys(product.prices[type]).map(Number);
  const yearsSafe = validities.includes(years) ? years : validities[0];

  const onType = (e) => setType(e.target.value);

  const [withToken, withoutToken] = product.prices[type][yearsSafe];
  const base = token ? withToken : withoutToken;
  const total = base;
  const saving = withToken - withoutToken;

  const label = `${product.name}, ${yearsSafe} year${yearsSafe > 1 ? "s" : ""}, ${type}, ${token ? "with" : "without"} USB token`;

  return (
    <>
      <PageHero eyebrow="DSC Price Calculator" title="Find your Digital Signature price">
        Choose the certificate type, validity and USB token option to see the price instantly.
      </PageHero>

      <section className="section">
        <div className="container calc">
          <form className="form-card calc-form" onSubmit={(e) => e.preventDefault()} aria-label="DSC price calculator">
            <div className="form-grid">
              <div className="field">
                <label htmlFor="calc-type">Customer type</label>
                <select id="calc-type" value={type} onChange={onType}>
                  {CUSTOMER_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label htmlFor="calc-product">Certificate</label>
                <select id="calc-product" value={product.id} onChange={(e) => setProductId(e.target.value)}>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="calc-years">Validity</label>
                <select id="calc-years" value={yearsSafe} onChange={(e) => setYears(Number(e.target.value))}>
                  {validities.map((y) => (
                    <option key={y} value={y}>
                      {y} Year{y > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="field calc-token full">
                <legend>USB token</legend>
                <div className="calc-options">
                  <label className="calc-option">
                    <input type="radio" name="token" checked={token} onChange={() => setToken(true)} />
                    <span className="calc-option-title">With USB token</span>
                    <span className="calc-option-sub">New token supplied</span>
                    <span className="calc-option-price">{formatPrice(withToken)}</span>
                  </label>
                  <label className="calc-option">
                    <input type="radio" name="token" checked={!token} onChange={() => setToken(false)} />
                    <span className="calc-option-title">Without USB token</span>
                    <span className="calc-option-sub">I already have one</span>
                    <span className="calc-option-price">{formatPrice(withoutToken)}</span>
                  </label>
                </div>
              </fieldset>
            </div>
          </form>

          <aside className="calc-result" aria-live="polite">
            <span className="eyebrow">Your estimate</span>
            <p className="calc-label">{label}</p>
            <div className="calc-total">
              <span>Total price <small>(incl. GST)</small></span>
              <strong>{formatPrice(total)}</strong>
            </div>
            {token && saving > 0 && <p className="calc-save">Already own a token? Save {formatPrice(saving)} (incl. GST).</p>}
            <CheckList items={["Free PAN-India delivery", "Guidance on documents and video verification"]} />
            <Link
              className="btn btn-gold"
              to={`/contact?service=dsc&msg=${encodeURIComponent(label)}`}
            >
              Enquire Now
            </Link>
          </aside>
        </div>

        <div className="container" style={{ marginTop: "2rem" }}>
          <Notice>
            Prices include GST. {type === "Organization" ? ORG_NOTE : "Final price is confirmed when you enquire."}
          </Notice>
        </div>
      </section>
    </>
  );
}
