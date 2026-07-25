export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          About ElectroStore
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
          ElectroStore is a modern electronics marketplace built to provide
          customers with premium gadgets, reliable service, and a seamless
          online shopping experience. From smartphones and laptops to
          accessories and wearables, we bring together the latest technology in
          one place.
        </p>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-xl bg-white p-8 shadow">
          <h2 className="mb-4 text-2xl font-semibold">Our Mission</h2>

          <p className="text-gray-600 leading-7">
            Our mission is to make technology accessible and affordable for
            everyone by offering high-quality electronic products with a smooth,
            secure, and user-friendly shopping experience.
          </p>
        </div>

        <div className="rounded-xl bg-white p-8 shadow">
          <h2 className="mb-4 text-2xl font-semibold">Why Choose Us</h2>

          <ul className="space-y-3 text-gray-600">
            <li>✔ Premium quality electronics</li>
            <li>✔ Secure shopping experience</li>
            <li>✔ Responsive and modern interface</li>
            <li>✔ Fast and reliable customer support</li>
            <li>✔ Easy product browsing and cart management</li>
          </ul>
        </div>
      </section>

      <section className="mt-16 rounded-xl bg-blue-50 p-8">
        <h2 className="mb-6 text-2xl font-semibold">
          Technologies Used
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-white p-5 shadow">
            <h3 className="font-semibold">Next.js</h3>
            <p className="mt-2 text-sm text-gray-600">
              App Router for routing and server rendering.
            </p>
          </div>

          <div className="rounded-lg bg-white p-5 shadow">
            <h3 className="font-semibold">TypeScript</h3>
            <p className="mt-2 text-sm text-gray-600">
              Strong typing for scalable development.
            </p>
          </div>

          <div className="rounded-lg bg-white p-5 shadow">
            <h3 className="font-semibold">Tailwind CSS</h3>
            <p className="mt-2 text-sm text-gray-600">
              Utility-first styling for responsive UI.
            </p>
          </div>

          <div className="rounded-lg bg-white p-5 shadow">
            <h3 className="font-semibold">React Context API</h3>
            <p className="mt-2 text-sm text-gray-600">
              Global state management for authentication and cart.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}