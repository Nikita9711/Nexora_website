import {
  Award,
  BookOpen,
  Target,
  Users,
  Lightbulb,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';

export default function About() {
  const highlights = [
    "Spearheaded India's Central Bank Digital Currency (CBDC) launch during the G20—a global first",
    'Migrated 1,500+ applications to hybrid cloud, reducing infrastructure costs by 30% and accelerating time-to-market by 40%',
    'Deployed enterprise AI/ML use cases across risk, compliance, and customer engagement—unlocking real-time analytics and double-digit revenue uplift',
    'Built frameworks for GDPR, DORA, FATCA, and RBI compliance, achieving zero critical audit gaps across multiple geographies',
    'Mentored 25+ leaders, several of whom now serve as CIOs, CTOs, and CISOs',
  ];

  const principles = [
    {
      icon: Target,
      title: 'Strategy with Purpose',
      description: 'Aligning every initiative with measurable business value.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation with Integrity',
      description: 'Building responsible, ethical, and sustainable tech ecosystems.',
    },
    {
      icon: Users,
      title: 'Inclusion by Design',
      description: 'Empowering diverse teams and voices to shape better outcomes.',
    },
    {
      icon: TrendingUp,
      title: 'Execution with Agility',
      description: 'Delivering results through adaptive frameworks and innovative governance.',
    },
  ];

  const differentiators = [
    {
      icon: Target,
      text: 'Strategy + Execution Under One Roof',
      detail: "We don't just create PowerPoints. We architect transformation roadmaps and execute them with precision.",
    },
    {
      icon: Award,
      text: 'Proven CIO Pedigree',
      detail:
        "Led by 30+ years of enterprise-scale leadership—we've been in your seat, faced your challenges, and delivered results.",
    },
    {
      icon: Briefcase,
      text: 'Cross-Industry Expertise, Board-Level Trust',
      detail:
        'From banking to healthcare, agriculture to automotive—we bring deep domain knowledge and boardroom credibility.',
    },
    {
      icon: Users,
      text: 'Human-First + AI-First Balance',
      detail:
        'Technology succeeds when people and systems evolve together. We champion inclusive leadership, generational intelligence, and ethical AI.',
    },
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Future. Ready. <span className="text-blue-400">Now.</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Nexora Tech is a boutique consulting firm that partners with CXOs and boards to drive
            enterprise IT modernisation, digital transformation, and data-led innovation—with a
            strong emphasis on inclusivity, resilience, and sustainable growth.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
              <p className="text-lg text-slate-700 mb-4 leading-relaxed">
                At Nexora Tech, we believe transformation is not just about technology—it's about
                vision, leadership, and measurable impact.
              </p>
              <p className="text-lg text-slate-700 mb-4 leading-relaxed">
                We are a boutique consulting and advisory firm that helps organisations rethink
                their technology, strategy, and operating models to thrive in a world shaped by
                rapid digital acceleration.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Our mission is to empower enterprises to turn disruption into opportunity,
                combining strategy with execution and innovation with inclusion.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 p-8 rounded-2xl">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <BookOpen className="text-blue-600" size={28} />
                    <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
                  </div>
                  <p className="text-slate-700">
                    To build a future where enterprises lead with strategic clarity, data-driven
                    decisions, and sustainable innovation—creating organisations that are as
                    resilient as they are intelligent.
                  </p>
                </div>
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <Target className="text-blue-600" size={28} />
                    <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
                  </div>
                  <p className="text-slate-700">
                    To transform businesses into adaptive, agile, and human-centred ecosystems by
                    bridging strategy, technology, and measurable outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Leadership Spotlight</h2>
            <p className="text-lg text-slate-600">Meet the visionary behind Nexora Tech</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-blue-800 p-8 lg:p-12 text-white flex flex-col justify-center">
                <div className="w-32 h-32 bg-white/20 rounded-full mb-6 flex items-center justify-center">
                  <Users size={64} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-2">Aparna Kumar</h3>
                <p className="text-xl text-blue-100 mb-4">Founder</p>
                <p className="text-blue-100">Former CIO - SBI & HSBC</p>
              </div>

              <div className="lg:col-span-3 p-8 lg:p-12">
                <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                  Aparna Kumar is a visionary IT strategist with over 30 years of leadership
                  experience across the BFSI sector and global IT consulting. As Former CIO at
                  State Bank of India and HSBC, and through senior roles at HDFC Bank, Capgemini,
                  Oracle, and Citi, she has consistently delivered enterprise-scale transformation.
                </p>

                <div className="mb-8">
                  <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                    <Briefcase className="mr-2 text-blue-600" size={24} />
                    Career Highlights
                  </h4>
                  <div className="space-y-3">
                    {highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle2 className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                        <p className="text-slate-700">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-slate-50 p-6 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <GraduationCap className="text-blue-600" size={24} />
                      <h4 className="font-bold text-slate-900">Education</h4>
                    </div>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>• Alumna of ISB Hyderabad</li>
                      <li>• Executive Education: Wharton, Kellogg, FDC</li>
                      <li>• Master&apos;s in Computer Applications</li>
                      <li>• Bachelor&apos;s in Electronics</li>
                    </ul>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <Award className="text-blue-600" size={24} />
                      <h4 className="font-bold text-slate-900">Recognition</h4>
                    </div>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>• CIO Samman Award</li>
                      <li>• LinkedIn Top Voice in Technology</li>
                      <li>• Frequent speaker at G20, NASSCOM, Gartner</li>
                      <li>• Industry forums leader</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
                  <p className="text-slate-700 italic">
                    "Technology is the instrument; imagination and inclusion are the force
                    multipliers."
                  </p>
                  <p className="text-sm text-slate-600 mt-2">— Aparna Kumar</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white p-8 rounded-xl shadow-sm">
            <h4 className="text-xl font-bold text-slate-900 mb-4">Board & Governance</h4>
            <div className="space-y-3 text-slate-700">
              <p className="flex items-start">
                <CheckCircle2 className="text-blue-600 flex-shrink-0 mr-3 mt-1" size={20} />
                Represented SBI on the boards of investee companies
              </p>
              <p className="flex items-start">
                <CheckCircle2 className="text-blue-600 flex-shrink-0 mr-3 mt-1" size={20} />
                Served on RBI and IDBRT committees shaping India&apos;s CRM, data, AI, and fintech
                strategy
              </p>
              <p className="flex items-start">
                <CheckCircle2 className="text-blue-600 flex-shrink-0 mr-3 mt-1" size={20} />
                Trusted advisor to boards and leadership teams across BFSI, Healthcare,
                Manufacturing, and Telecom
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              What Makes Nexora Tech Different
            </h2>
            <p className="text-lg text-slate-600">And Indispensable</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {differentiators.map((item) => (
              <div
                key={item.text}
                className="bg-slate-50 p-8 rounded-xl hover:shadow-lg transition-all"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-blue-100 rounded-lg">
                    <item.icon className="text-blue-600" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.text}</h3>
                    <p className="text-slate-600">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Philosophy</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
              We combine strategic foresight with technological precision to help enterprises make
              bold, future-focused decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="bg-white p-6 rounded-xl text-center hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="inline-flex p-4 bg-blue-100 rounded-full mb-4">
                  <principle.icon className="text-blue-600" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{principle.title}</h3>
                <p className="text-slate-600">{principle.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white p-8 lg:p-12 rounded-2xl">
            <blockquote className="text-xl lg:text-2xl font-medium mb-4 leading-relaxed">
              "Technology leaders must be value architects, not custodians—embedding resilience,
              agility, and ethical AI into the core of business strategy. IT should create not just
              future-ready enterprises, but future-defining ones."
            </blockquote>
            <p className="text-blue-200">— Aparna Kumar, Founder, Nexora Tech</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Team</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Our team includes industry veterans, data specialists, and transformation leaders who
              have led global initiatives in BFSI, Healthcare, AgriTech, Automotive, and Telecom.
              Together, we help organisations translate digital vision into enterprise-scale
              execution—balancing innovation, governance, and growth.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 lg:p-12 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">Impact Statement</h3>
            <p className="text-xl text-blue-100 mb-8">
              From designing enterprise AI frameworks to building future-ready GCC models and
              sustainability strategies, Nexora Tech delivers outcomes that matter.
            </p>
            <p className="text-2xl font-bold">We don't just envision transformation—we help you live it.</p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Let's redefine what your enterprise can achieve.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a
              href="mailto:aparna@nexoratechsolutions.com"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all hover:shadow-xl hover:scale-105"
            >
              Meet Our Experts
            </a>
            <a
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-slate-100 transition-all"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
