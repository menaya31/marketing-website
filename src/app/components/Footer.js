export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-10">
      <div className="container mx-auto grid gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-xl font-semibold">Contact Us</h4>
          <p>+94 77 106 2003</p>
          <p>autopro@example.com</p>
          <p>Vauxhall Street, Colombo 02, Sri Lanka</p>
        </div>
        <div className="text-right flex items-end justify-end">
          <p>
            © {new Date().getFullYear()} AutoPro Workshop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
