import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="text-white text-lg font-bold">Voice of Hope</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Connecting compassionate volunteers with individuals and families in need across local communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="/register" className="hover:text-blue-400 transition-colors">Volunteer Registration</a></li>
              <li><a href="/login" className="hover:text-blue-400 transition-colors">Volunteer Login</a></li>
              <li><a href="/#donate" className="hover:text-blue-400 transition-colors">Donate</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-blue-400" /><span>contact@voiceofhope.org</span></li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-blue-400" /><span>+1 (800) HOPE-NGO</span></li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-400" /><span>Community Center, Your City</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Voice of Hope NGO. All rights reserved. Made with <Heart className="inline w-3 h-3 text-red-400 fill-red-400 mx-1" /> for the community.</p>
        </div>
      </div>
    </footer>
  );
}
