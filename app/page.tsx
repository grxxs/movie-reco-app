export default function Home() {
  return (
    <div className="flex flex-col items-center px-4 pt-8">
      <section className="flex flex-col items-center gap-4 w-full max-w-3xl py-12 px-6 rounded-lg bg-blue-50 shadow-lg/5 text-center">
        <h1 className="text-5xl font-bold">MyApp</h1>
        <p className="max-w-xl text-lg text-gray-600">
          Wszystkie Twoje filmy i seriale w jednym miejscu. Oceniaj to, co
          obejrzałeś, a podpowiemy Ci, co obejrzeć dalej.
        </p>
      </section>
    </div>
  );
}
