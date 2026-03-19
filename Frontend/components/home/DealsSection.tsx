import Container from "../shared/Container"
import DealCard from "../shared/DealCard"

export default function DealsSection() {

  const deals = [
    { name: "Smart watches", image: "/assets/Image/tech/watch.png", discount: "-25%" },
    { name: "Laptops", image: "/assets/Image/tech/laptop.png", discount: "-15%" },
    { name: "GoPro cameras", image: "/assets/Image/tech/camera.png", discount: "-40%" },
    { name: "Headphones", image: "/assets/Image/tech/headphones.png", discount: "-25%" },
    { name: "Canon cameras", image: "/assets/Image/tech/phone.png", discount: "-25%" },
  ]

  const timer = [
    { label: "Days", value: "04" },
    { label: "Hours", value: "13" },
    { label: "Min", value: "34" },
    { label: "Sec", value: "56" },
  ]

  return (
    <section className="py-8 bg-gray-50">
      <Container>
        <div className="w-full max-w-[1280px] mx-auto bg-white border border-gray-200 rounded-[16px] shadow-md p-[32px_24px]">

          {/* Header + Timer */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            
            {/* Heading */}
            <div>
              <h3 className="text-[28px] font-bold text-black">
                Deals and offers
              </h3>
              <p className="text-[15px] text-gray-500 mt-1">
                Electronics & Gadgets
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="flex gap-[10px]">
              {timer.map((t, idx) => (
                <div key={idx} className="bg-gray-800 w-[68px] h-[68px] rounded-[10px] flex flex-col items-center justify-center">
                  <span className="text-white font-bold text-[24px]">{t.value}</span>
                  <span className="text-white text-[11px]">{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Cards */}
          <div className="flex gap-[20px] overflow-x-auto scrollbar-hide py-2">
            {deals.map((deal, index) => (
              <DealCard
                key={index}
                name={deal.name}
                image={deal.image}
                discount={deal.discount}
              />
            ))}
          </div>

        </div>
      </Container>
    </section>
  )
}