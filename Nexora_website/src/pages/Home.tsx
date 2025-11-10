import {
  Target,
  Brain,
  Shield,
  Leaf,
  ArrowRight,
  TrendingUp,
  Users,
  Award,
  CheckCircle2,
} from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: Target,
      title: 'Strategy & Leadership Advisory',
      description:
        'Board-level guidance, GCC strategy, digital transformation leadership, and fractional CIO/CTO/CDO services that align technology with business outcomes.',
    },
    {
      icon: Brain,
      title: 'Technology, Data & AI Innovation',
      description:
        'Build AI-first enterprises with agentic AI strategy, cloud transformation, enterprise architecture, and data-led innovation.',
    },
    {
      icon: Shield,
      title: 'Operational Excellence & Risk',
      description:
        'Navigate regulatory complexity with RegTech strategy, compliance frameworks (DPDPA, GDPR), vendor ecosystem management, and CX transformation.',
    },
    {
      icon: Leaf,
      title: 'Sustainability & Future-Focused Value',
      description:
        'Drive long-term impact through ESG & Green IT advisory, inclusive leadership, and emerging tech adoption (GenAI, Quantum, Edge).',
    },
  ];

  const industries = [
    'Banking & Financial Services',
    'Healthcare',
    'Agriculture',
    'Automotive',
    'Telecom',
    'Manufacturing',
  ];

  const impacts = [
    'Global bank reduced time-to-market by 40% with AI-driven cloud architecture',
    'Public sector institution achieved zero critical audit gaps across GDPR, DORA, and RBI compliance',
    'Enterprise migrated 1,500+ applications to hybrid cloud, reducing infrastructure costs by 30%',
    'GCC designed for product innovation, not tickets—delivering board-ready ROI metrics',
  ];

  const differentiators = [
    '30+ years of technology leadership experience',
    'Proven cross-industry advisory expertise',
    'Focus on inclusivity, resilience, and innovation',
  ];

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-200 opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Transforming Enterprises with{' '}
              <span className="text-blue-600">Strategy, Technology</span> & Measurable Impact
            </h1>
            <p className="text-lg sm:text-xl text-slate-700 mb-8 leading-relaxed">
              At Nexora Tech, we partner with visionary leaders to shape resilient, intelligent,
              and human-centric enterprises powered by AI, data, and next-generation technology.
            </p>
            <p className="text-base sm:text-lg text-slate-600 mb-10">
              Trusted partner for CXOs and Boards in AI, Cloud, Digital Transformation, and GCC
              evolution. Led by 30+ years of proven CIO leadership.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:aparna@nexoratechsolutions.com"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all hover:shadow-lg hover:scale-105"
              >
                Start Your Transformation Journey
                <ArrowRight className="ml-2" size={20} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-all"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Trusted by Leaders Across Industries
            </h2>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600 mb-6">
              <div className="flex items-center space-x-2">
                <Award className="text-blue-600" size={20} />
                <span className="font-semibold">30+ years of CIO leadership</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="text-blue-600" size={20} />
                <span className="font-semibold">25+ CXO engagements</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="text-blue-600" size={20} />
                <span className="font-semibold">10+ industries served</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry) => (
              <div
                key={industry}
                className="text-center px-4 py-3 bg-slate-50 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What We Do</h2>
            <p className="text-lg text-slate-600">
              Nexora Tech is a boutique advisory and innovation firm helping organisations harness
              advanced technology for sustainable growth. We combine strategic foresight, digital
              expertise, and industry experience to help enterprises move from complexity to
              clarity—and from potential to performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8" id="services">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="inline-flex p-3 bg-blue-100 rounded-lg mb-4">
                  <service.icon className="text-blue-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700"
                >
                  Learn More <ArrowRight className="ml-2" size={16} />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl font-bold mb-6">Our Differentiators</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {differentiators.map((item) => (
                <div key={item} className="flex items-start space-x-3">
                  <CheckCircle2 className="flex-shrink-0 mt-1" size={20} />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Real Transformation. Measurable Results.
            </h2>
            <p className="text-lg text-slate-600">Impact Stories from the Past</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {impacts.map((impact, index) => (
              <div
                key={index}
                className="bg-slate-50 p-6 rounded-xl border-l-4 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                <p className="text-slate-700 font-medium">{impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-16" id="insights">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Insights That Shape the Future</h2>
              <p className="text-slate-300 mb-4">
                <strong>From Aparna Kumar:</strong> Former CIO of SBI & HSBC | Founder, Nexora
                Tech
              </p>
              <div className="space-y-4">
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="font-semibold mb-2">Featured Article</h3>
                  <p className="text-slate-300">
                    "The Future Doesn't Retire: How Age-Diverse Teams Drive Innovation"
                  </p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="font-semibold mb-2">Latest Insights</h3>
                  <p className="text-slate-300">
                    "Future-Proof or Fall Behind: Why Products Must Grow with Customers"
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Featured Insight Teaser</h3>
              <h4 className="text-xl font-semibold mb-4">
                "The Agent Economy: From Platforms to Autonomous Value Chains"
              </h4>
              <p className="mb-6">
                Explore how enterprises can leverage agentic AI to redesign value creation models
                for a connected world.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-slate-100 transition-colors"
              >
                Read More Insights <ArrowRight className="ml-2" size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-20" id="contact">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to reimagine your enterprise?
          </h2>
          <p className="text-xl mb-10 text-blue-100">
            Let's transform your vision into measurable impact
          </p>
          <a
            href="mailto:aparna@nexoratechsolutions.com"
            className="inline-flex items-center px-10 py-4 bg-white text-blue-600 font-bold text-lg rounded-lg hover:bg-slate-100 transition-all hover:shadow-2xl hover:scale-105"
          >
            Let's Talk Transformation
            <ArrowRight className="ml-3" size={22} />
          </a>
        </div>
      </section>
    </div>
  );
}
