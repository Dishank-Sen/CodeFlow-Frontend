export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 py-8 px-6 border-t border-gray-700">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-xl font-bold text-white mb-4">CodeFlow</h3>
          <p className="text-sm mb-4">
            A modern platform for developers to collaborate, share code, and build amazing projects together.
          </p>
          <div className="flex space-x-4">
            <a href="https://github.com/Dishank-Sen/CodeFlow-CLI" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://x.com/DishankSen" className="hover:text-white transition-colors">Twitter</a>
            <a href="https://t.co/o534ZlHysh" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Product</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">API</a></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">
          © 2026 CodeFlow. All rights reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}