export default function Banner({ title, text }) {
  return (
    <div className="bg-gradient-to-r from-[#5E160D] via-[#7B1710] to-[#C4161C] text-white py-12 md:py-16 border-b-[5px] border-[#C4161C]">
      <div className="max-w-6xl mx-auto px-5">
        <span className="inline-block rounded-full bg-[#C4161C]/20 border border-[#C4161C]/40 text-[#F2B33D] px-3.5 py-0.5 text-xs font-bold uppercase tracking-widest mb-3">
          Putul Foundation · Patna, Bihar
        </span>
        <h1 className="text-3xl md:text-5xl font-bold text-white">{title}</h1>
        {text && <p className="mt-2.5 text-base md:text-lg text-slate-200 max-w-2xl">{text}</p>}
      </div>
    </div>
  );
}
