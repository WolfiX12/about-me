import { useEffect, useState } from "react";

function V() {
  return (
    <div>
      <img src="https://github.com/WolfiX12.png" width="150" />
      <h1>Artem Shcheblinskyi</h1>
      <p>artemsxjdj@gmail.com</p>
      <p>+49 160 5492577</p>
    </div>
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
    <div>
      <h2>Kramatorsk</h2>
      <p>Donetsk Oblast, Ukraine</p>
      <p>Founded: 1868</p>
      {p.map((i) => (
        <img key={i.title} src={"https:" + i.srcset[0].src} width="200" />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div>
      <V />
      <C />
    </div>
  );
}
