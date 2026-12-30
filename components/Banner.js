export default function Banner({ title, text }) {
  return (
    <div className="banner">
      <div className="wrap"><h1>{title}</h1>{text && <p>{text}</p>}</div>
    </div>
  );
}
