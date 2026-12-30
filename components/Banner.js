export default function Banner({ title, text }) {
  return (
    <div className="bg-gradient-to-r from-maroon via-[#7b1710] to-crimson text-white py-12 md:py-16 border-b-[5px] border-gold">
      <div className="max-w-6xl mx-auto px-5">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">{title}</h1>
        {text && <p className="mt-2.5 text-base md:text-lg text-ivory/90 max-w-2xl">{text}</p>}
      </div>
    </div>
  );
}
