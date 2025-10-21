export function Welcome() {
  return (
    // почти в край экрана
    <main className="px-[clamp(8px,3vw,28px)] pt-3 pb-0">
      {/* высота = 100vh - высота шапки(64) - её бордер(1) - верхний внутренний отступ main (~12px) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(8px,1.8vw,20px)] min-h-[calc(100vh-65px-12px)]">
        {/* Левая карточка */}
        <article className="relative h-full border border-black/60 overflow-hidden">
          <img
            // если файл называется "image 2.png" с пробелом — лучше переименуй в image-2.png
            // и используй путь от корня public:
            src="public/icon/image 2.png"   // было: "public/icon/image 2.png"
            alt="Woman suit"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 grid place-items-center">
            <h2 className="font-serif uppercase tracking-[0.35em] text-[#352313] text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              TERE TULEMAST
            </h2>
          </div>
          <div className="pointer-events-none absolute inset-2 border border-black/60" />
        </article>

        {/* Правая карточка */}
        <article className="relative h-full border border-black/60 overflow-hidden">
          <img
            src="/icon/image 3.png"   // было: "public/icon/image 3.png"
            alt="Man suit"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 grid place-items-center">
            <h2 className="font-serif uppercase tracking-[0.35em] text-[#FDF1E0] text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              FASHIONHUBISSE
            </h2>
          </div>
          <div className="pointer-events-none absolute inset-2 border border-black/60" />
        </article>
      </section>
    </main>
  );
}
