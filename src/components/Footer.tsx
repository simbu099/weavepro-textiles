import { Briefcase, Globe, Mail, MapPin, Phone, Share2, Video } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#140B3A] pt-14 text-indigo-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-400 to-[#4C1D95] text-lg font-extrabold text-white">
              W
            </span>
            <div>
              <p className="text-xl font-bold text-white">WeavePro Textiles</p>
              <p className="text-xs text-purple-200/80">Fabricating Excellence</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-xs text-indigo-200/80">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#products" className="hover:text-white">Products</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white">Support</h4>
          <ul className="mt-3 space-y-2 text-xs text-indigo-200/80">
            <li><a href="#why-us" className="hover:text-white">Quality</a></li>
            <li><a href="#about" className="hover:text-white">Careers</a></li>
            <li><a href="#contact" className="hover:text-white">FAQs</a></li>
            <li><a href="#why-us" className="hover:text-white">Sustainability</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-bold text-white">Contact Us</h4>
            <ul className="mt-3 space-y-2 text-xs text-indigo-200/85">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-purple-300" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-purple-300" />
                info@weaveprotextiles.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-purple-300" />
                Coimbatore, Tamil Nadu, India
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">Follow Us</h4>
            <div className="mt-2.5 flex items-center gap-3 text-indigo-200">
              <a href="#contact" aria-label="LinkedIn" className="hover:text-white">
                <Briefcase className="h-4 w-4" />
              </a>
              <a href="#contact" aria-label="YouTube" className="hover:text-white">
                <Video className="h-4 w-4" />
              </a>
              <a href="#contact" aria-label="Facebook" className="hover:text-white">
                <Share2 className="h-4 w-4" />
              </a>
              <a href="#contact" aria-label="Instagram" className="hover:text-white">
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 bg-[#0D0628]/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-xs text-indigo-200/75 sm:flex-row">
          <p>© {new Date().getFullYear()} WeavePro Textiles. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#contact" className="hover:text-white">Privacy Policy</a>
            <span>|</span>
            <a href="#contact" className="hover:text-white">Terms &amp; Conditions</a>
            <span>|</span>
            <a href="#contact" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}