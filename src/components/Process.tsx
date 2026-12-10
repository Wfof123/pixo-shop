const steps = [
  {
    title: "Выбираете скин",
    text: "Оформляете заказ на сайте или пишете нам в Telegram — подскажем по модели и размеру.",
  },
  {
    title: "Печатаем и красим",
    text: "3–5 дней: печать на 3D-принтере, шлифовка и ручная покраска. Присылаем фото перед отправкой.",
  },
  {
    title: "Отправляем в рамке",
    text: "Закрепляем работу в рамке A4, упаковываем и отправляем по России. Оплата — после согласования.",
  },
];

export function Process() {
  return (
    <section className="mx-auto mt-16 max-w-7xl px-5 sm:mt-20 sm:px-8">
      <h2 className="text-3xl font-black sm:text-4xl">Как это делается</h2>
      <p className="mt-1 font-semibold text-gray-400">От заказа до посылки — три шага</p>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="relative rounded-[2rem] border border-white/10 bg-panel p-6">
            <span className="text-4xl font-black text-brand/30">0{i + 1}</span>
            <h3 className="mt-2 text-xl font-extrabold">{s.title}</h3>
            <p className="mt-2 font-medium text-gray-400">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
