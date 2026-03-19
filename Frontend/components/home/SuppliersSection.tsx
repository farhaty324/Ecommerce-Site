type Supplier = {
  country: string
  website: string
  flag: string
}

const suppliers: Supplier[] = [
  {
    country: "Arabic Emirates",
    website: "shopname.ae",
    flag: "/assets/Layout1/Image/flags/AE@2X.png",
  },
  {
    country: "Australia",
    website: "shopname.au",
    flag: "/assets/Layout1/Image/flags/icon.png",
  },
  {
    country: "United States",
    website: "shopname.us",
    flag: "/assets/Layout1/Image/flags/US@2X.png",
  },
  {
    country: "Russia",
    website: "shopname.ru",
    flag: "/assets/Layout1/Image/flags/RU@2X.png",
  },
  {
    country: "Italy",
    website: "shopname.it",
    flag: "/assets/Layout1/Image/flags/IT@2X.png",
  },
  {
    country: "Denmark",
    website: "denmark.com",
    flag: "/assets/Layout1/Image/flags/DK@2X.png",
  },
  {
    country: "France",
    website: "france.com",
    flag: "/assets/Layout1/Image/flags/FR@2X.png",
  },
  {
    country: "China",
    website: "china.cn",
    flag: "/assets/Layout1/Image/flags/CN@2X.png",
  },
  {
    country: "Great Britain",
    website: "uk.co",
    flag: "/assets/Layout1/Image/flags/GB@2X.png",
  },
  {
    country: "Germany",
    website: "shop.de",
    flag: "/assets/Layout1/Image/flags/DE@2X.png",
  },
]

export default function SuppliersSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-14">

      {/* TITLE */}
      <h2 className="text-xl font-semibold mb-6">
        Suppliers by region
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

        {suppliers.map((supplier, index) => (
          <div
            key={index}
            className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded cursor-pointer"
          >
            {/* FLAG */}
            <img
              src={supplier.flag}
              alt={supplier.country}
              className="w-8 h-6 object-cover rounded-sm"
            />

            {/* TEXT */}
            <div className="flex flex-col text-sm">
              <span className="font-medium">
                {supplier.country}
              </span>

              <span className="text-gray-500 text-xs">
                {supplier.website}
              </span>
            </div>
          </div>
        ))}

      </div>

    </section>
  )
}