export default function InquirySection() {
  return (
    <section className="max-w-7xl mx-auto mt-6 px-4">
      <div
        className="grid grid-cols-12 gap-6 rounded-lg p-8 items-start bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/backgrounds/inquirybanner.png')", // public folder image
        }}
      >

        {/* LEFT CONTENT */}
        <div className="col-span-7">
          <h2 className="text-2xl font-semibold mb-3 text-white">
            An easy way to send requests to all suppliers
          </h2>

          <p className="text-white max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* RIGHT FORM */}
        <div className="col-span-5">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold mb-4">Send quote to suppliers</h3>

            {/* TEXTAREA */}
            <textarea
              placeholder="What item you need?"
              className="w-full border rounded px-3 py-2 mb-3 outline-none"
              rows={3}
            />

            {/* DETAILS */}
            <textarea
              placeholder="Type more details"
              className="w-full border rounded px-3 py-2 mb-3 outline-none"
              rows={2}
            />

            {/* QUANTITY */}
            <div className="flex gap-2 mb-4">
              <input
                type="number"
                placeholder="Quantity"
                className="border rounded px-3 py-2 w-full outline-none"
              />
              <select className="border rounded px-3 py-2">
                <option>Pcs</option>
                <option>Kg</option>
                <option>Box</option>
              </select>
            </div>

            {/* BUTTON */}
            <button className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700">
              Send inquiry
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}