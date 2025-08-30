import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear(); // ✅ Must be inside component

  return (
    <footer
      className="relative bg-[#270634] text-white py-8 px-4 md:px-0"
      style={{
        backgroundImage: "url('/images/Footer.svg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <a href="#home">
              <img
                src="/images/Footer logo.png"
                className="w-[12rem] h-auto md:w-[15rem]"
                alt="Footer Logo"
              />
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex justify-center md:justify-start gap-4 md:gap-6 mb-4">
              <a href="mailto:info@sriiji.in" target="_blank" rel="noopener noreferrer">
                <img src="/images/mail.png" className="w-10 h-10 cursor-pointer" alt="Mail Icon" />
              </a>
              <a href="https://www.facebook.com/shriijidetergent" target="_blank" rel="noopener noreferrer">
                <img src="/images/facebook.png" className="w-10 h-10 cursor-pointer" alt="Facebook Icon" />
              </a>
              <a href="https://www.instagram.com/shriijidetergent/" target="_blank" rel="noopener noreferrer">
                <img src="/images/insta.png" className="w-10 h-10 cursor-pointer" alt="Instagram Icon" />
              </a>
            </div>
            <h3 className="text-lg font-bold text-white mt-2 md:mt-4">
              Proudly Crafted in India, Trusted by Families.
            </h3>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["home", "products", "features", "campaign", "contact"].map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:text-light-purple transition-colors">
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
            <address className="not-italic space-y-2">
              <p>
                Head Office: Site No. 2,
                <br />
                Kidwai Nagar, Kanpur (U.P)
              </p>
              <p>
                <a href="mailto:info@shriiji.in" className="hover:text-light-purple transition-colors">
                  info@shriiji.in
                </a>
              </p>
              <p>
                <a href="tel:+918989200214" className="hover:text-light-purple transition-colors">
                  +91 89891 16888
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="pt-4 md:pt-6 text-center text-sm border-t border-white/20 px-4">
  <p>
    &copy; {currentYear} <span className="font-bold">Shriiji Chemical Industries</span>. All rights reserved. Design & Developed By
  </p>
  <a
    href="https://wolfeag.in/"
    className="hover:text-[#d54ae1] transition-colors"
  >
    <p className="font-bold">WolfEag Consultancy</p>
  </a>
</div>
    </footer>
  );
}