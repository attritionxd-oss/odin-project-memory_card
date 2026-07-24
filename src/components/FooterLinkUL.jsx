export default function FooterLinkUL({ listLabel, nItems = 10 }) {
  const demoList = [
    { text: "Lorem ipsum dolor sit amet", key: crypto.randomUUID() },
    { text: "Consectetur adipisicing elit", key: crypto.randomUUID() },
    { text: "Rem cumque sequi ea dolore", key: crypto.randomUUID() },
    { text: "Numquam facilis libero nisi", key: crypto.randomUUID() },
    { text: "Repellendus adipisci", key: crypto.randomUUID() },
    { text: "Amet doloremque", key: crypto.randomUUID() },
    { text: "Reprehenderit", key: crypto.randomUUID() },
    { text: "Nemo eos tempora", key: crypto.randomUUID() },
    { text: "Sapiente quibusdam rem", key: crypto.randomUUID() },
    { text: "Ipsam optio", key: crypto.randomUUID() },
  ];
  return (
    <div className="footer-list">
      <h3>{listLabel}</h3>
      <ul>
        {demoList.slice(0, nItems).map((item) => (
          <li key={item.key}>
            <a href="#footer-list">{item.text}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
