export default function Newsletter() {
  return (
    <section className="bg-gray-100 py-12 mt-16">
      <div className="max-w-3xl mx-auto text-center">

        <h2 className="text-xl font-semibold mb-2">
          Subscribe on our newsletter
        </h2>

        <p className="text-gray-500 mb-6">
          Get daily news on upcoming offers from many suppliers all over the world
        </p>

        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Email"
            className="border px-4 py-2 w-72 rounded-l"
          />

          <button className="bg-blue-500 text-white px-6 rounded-r">
            Subscribe
          </button>
        </div>

      </div>
    </section>
  )
}