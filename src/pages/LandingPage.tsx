import { Link } from 'react-router-dom';
import {
  Heart,
  Users,
  HandHeart,
  Star,
  ArrowRight,
  CreditCard,
  CheckCircle,
  MapPin,
  Utensils,
  Home,
  Stethoscope,
  DollarSign,
} from 'lucide-react';

export default function LandingPage() {
  const stats = [
    { label: 'Volunteers Registered', value: '1,200+' },
    { label: 'Help Requests Resolved', value: '3,500+' },
    { label: 'Cities Covered', value: '45+' },
    { label: 'Lives Touched', value: '10,000+' },
  ];

  const categories = [
    { icon: Utensils, label: 'Food', desc: 'Providing meals and groceries to those facing hunger.', color: 'bg-orange-50 text-orange-600 border-orange-100' },
    { icon: Home, label: 'Shelter', desc: 'Helping families find safe and dignified housing.', color: 'bg-purple-50 text-purple-600 border-purple-100' },
    { icon: Stethoscope, label: 'Medical', desc: 'Connecting people to healthcare and medicine.', color: 'bg-red-50 text-red-600 border-red-100' },
    { icon: DollarSign, label: 'Financial', desc: 'Supporting individuals with financial emergencies.', color: 'bg-green-50 text-green-600 border-green-100' },
  ];

  const testimonials = [
    { name: 'Amara J.', city: 'Chicago', text: 'Thanks to a Voice of Hope volunteer, my family received food support during a very difficult time. I am forever grateful.' },
    { name: 'Michael R.', city: 'Houston', text: 'Volunteering here has been the most rewarding experience of my life. The platform is simple and the impact is real.' },
    { name: 'Priya S.', city: 'New York', text: 'I submitted a request for my elderly neighbor and within days, help arrived. This organization truly lives its mission.' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 md:py-28 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Heart className="w-4 h-4 fill-white" />
            Compassion in Action
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Voice of Hope
            <br />
            <span className="text-blue-200">Connecting Volunteers</span>
            <br />
            to Those Who Need It Most
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Join our growing network of compassionate volunteers helping vulnerable individuals and families in their local communities — one act of kindness at a time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all hover:scale-105"
            >
              <HandHeart className="w-5 h-5" />
              Register as a Volunteer
            </Link>
            <a
              href="#donate"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/60 hover:border-white text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all"
            >
              <Heart className="w-5 h-5" />
              Donate Now
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / How It Works */}
      <section id="about" className="py-16 md:py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">How It Works</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Our simple process ensures help reaches those who need it, quickly and efficiently.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: Users, title: 'Register as a Volunteer', desc: 'Sign up in minutes with your name, email, and location. Join our community of helpers.' },
              { step: '02', icon: MapPin, title: 'Submit a Help Request', desc: 'See someone in need? Submit a request describing who needs help and what they need.' },
              { step: '03', icon: CheckCircle, title: 'We Coordinate the Help', desc: 'Our team verifies the request and coordinates with local volunteers to provide support.' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 card-hover text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <item.icon className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                <h3 className="font-bold text-slate-800 text-lg mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Areas We Support</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">From food insecurity to medical emergencies, our volunteers are here to help across all critical categories.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div key={cat.label} className={`rounded-2xl p-6 border card-hover ${cat.color} bg-opacity-50`}>
                <cat.icon className="w-10 h-10 mb-3" />
                <h3 className="font-bold text-lg mb-2">{cat.label}</h3>
                <p className="text-sm leading-relaxed opacity-80">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 px-4 bg-blue-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Stories of Impact</h2>
            <p className="text-slate-500 text-lg">Real words from real people in our community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100 card-hover">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700 text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{t.name}</div>
                    <div className="text-slate-400 text-xs">{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="donate" className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <Heart className="w-4 h-4 fill-green-600" />
            Support Our Mission
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Make a Difference Today</h2>
          <p className="text-slate-500 text-lg mb-10 leading-relaxed">
            Your donation helps us reach more people in need, equip our volunteers, and expand our impact across communities. Every dollar counts.
          </p>

          {/* Donation Amount Buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {['$10', '$25', '$50', '$100', 'Custom'].map((amount) => (
              <button
                key={amount}
                className="px-6 py-3 rounded-xl border-2 border-green-500 text-green-700 font-semibold hover:bg-green-500 hover:text-white transition-colors"
              >
                {amount}
              </button>
            ))}
          </div>

          {/* Stripe Placeholder */}
          <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-dashed border-green-200 rounded-2xl p-8 mb-6">
            <CreditCard className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">Secure Donation via Stripe</h3>
            <p className="text-slate-500 text-sm mb-4">
              Stripe payment integration will be activated for live campaigns. All donations are secure and tax-deductible.
            </p>
            <button
              disabled
              className="inline-flex items-center gap-2 bg-green-500 text-white font-bold px-8 py-4 rounded-xl opacity-70 cursor-not-allowed text-lg"
            >
              <CreditCard className="w-5 h-5" />
              Donate Securely — Coming Soon
            </button>
          </div>

          <p className="text-slate-400 text-xs">🔒 Payments powered by Stripe — 100% secure and encrypted.</p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="hero-gradient text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-blue-100 text-lg mb-8">Join hundreds of volunteers already changing lives in their communities.</p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all hover:scale-105"
          >
            Get Started Today <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
