"use client"

interface Props {
  value: number
  onChange: (val: number) => void
}

export default function QuantitySelector({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="border border-[#E5E7EB] rounded-md px-2 py-1 text-sm"
    >
      {[1, 2, 3, 4, 5].map((num) => (
        <option key={num} value={num}>
          Qty: {num}
        </option>
      ))}
    </select>
  )
}