type Country = {
  country: string
  website: string
  flag: string
}

export default function CountryCard({ country, website, flag }: Country) {
  return (

    <div className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded cursor-pointer">

      {/* FLAG */}
      <img
        src={flag}
        alt={country}
        className="w-8 h-6 object-cover rounded-sm"
      />

      {/* TEXT */}
      <div className="flex flex-col text-sm">

        <span className="font-medium">
          {country}
        </span>

        <span className="text-gray-500 text-xs">
          {website}
        </span>

      </div>

    </div>

  )
}