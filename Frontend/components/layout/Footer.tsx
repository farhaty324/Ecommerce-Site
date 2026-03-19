export default function Footer() {
  return (
    <footer className="bg-white border-t mt-10">

      <div className="max-w-7xl mx-auto grid grid-cols-5 gap-10 py-12 px-4">

        <div>
          <h2 className="font-bold text-lg mb-3">Brand</h2>
          <p className="text-sm text-gray-500">
            Best information about the company goes here but now lorem ipsum is
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">About</h3>
          <ul className="text-sm text-gray-500 space-y-2">
            <li>About Us</li>
            <li>Find store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Partnership</h3>
          <ul className="text-sm text-gray-500 space-y-2">
            <li>About Us</li>
            <li>Find store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Information</h3>
          <ul className="text-sm text-gray-500 space-y-2">
            <li>Help Center</li>
            <li>Money Refund</li>
            <li>Shipping</li>
            <li>Contact us</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">For users</h3>
          <ul className="text-sm text-gray-500 space-y-2">
            <li>Login</li>
            <li>Register</li>
            <li>Settings</li>
            <li>My Orders</li>
          </ul>
        </div>

      </div>

      <div className="border-t text-center text-sm py-4 text-gray-500">
        © 2023 Ecommerce
      </div>

    </footer>
  )
}