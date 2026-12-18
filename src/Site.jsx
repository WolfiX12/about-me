import { useEffect, useState } from "react";

function V() {
  return (
    <section className="me">
      <img src="https://github.com/WolfiX12.png" alt="Artem Shcheblinskyi" />
      <div>
        <h1>Artem Shcheblinskyi</h1>
        <ul>
          <li><a href="mailto:artemsxjdj@gmail.com">artemsxjdj@gmail.com</a></li>
          <li><a href="tel:+491605492577">+49 160 5492577</a></li>
        </ul>
      </div>
    </section>
  );
}

function C() {
  const [p, setP] = useState([]);
  useEffect(() => {
    fetch("https://en.wikipedia.org/api/rest_v1/page/media-list/Kramatorsk")
      .then((r) => r.json())
      .then((d) => setP(d.items.filter((i) => i.type === "image" && /\.jpe?g$/i.test(i.title)).slice(0, 4)));
  }, []);
  return (
    <section>
      <div className="plate">
        <div className="in">
          <h2>Kramatorsk</h2>
          <p>Donetsk Oblast, Ukraine</p>
          <p className="y">Founded in 1868</p>
        </div>
      </div>
      <div className="gal">
        {p.map((i) => (
          <img key={i.title} src={"https:" + i.srcset[0].src} alt="" />
        ))}
      </div>
    </section>
  );
}

export default function Site() {
  return (
    <main>
      <V />
      <C />
    </main>
  );
}
