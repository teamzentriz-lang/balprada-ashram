import { Calendar, CheckCircle2, Clock, Shield, Star } from "lucide-react";

export default function Banner() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden px-6 py-28 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/dv9tivfvq/image/upload/v1787640739/yoga.jpg_yljce5.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-green-900/70" />

        <div className="relative mx-auto max-w-7xl text-center">
          <h1 className="mb-4 mt-2 font-serif text-2xl leading-tight md:text-4xl">
            Ayurvedic Healthcare for Moradabad
          </h1>
          <p className="mb-3 font-serif text-2xl md:text-3xl">
            Balprada India – A Journey Towards Complete Wellbeing
          </p>
          <p className="mx-auto mb-8 max-w-2xl text-sm text-green-100 md:text-lg">
            Explore consultation-led Ayurvedic care for patients and families
            from Moradabad, with services, therapies and facilities at Balprada.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="/appointment">
              <button className="flex items-center gap-2 rounded-lg border border-white bg-white px-6 py-3 font-semibold text-green-700 transition hover:bg-green-50">
                <Calendar size={20} />
                Book an Appointment
              </button>
            </a>
            <a href="/treatments">
              <button className="flex items-center gap-2 rounded-lg border border-white bg-transparent px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-green-700">
                <CheckCircle2 size={20} />
                Explore Treatments
              </button>
            </a>
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-10 max-w-6xl rounded-xl bg-white px-6 py-5 text-sm font-medium text-gray-700 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <span className="flex items-center gap-2">
            <Clock size={18} className="text-green-600" />
            Holistic Approach to Wellness
          </span>
          <span className="flex items-center gap-2">
            <Shield size={18} className="text-green-600" />
            Natural &amp; Supportive Care
          </span>
          <span className="flex items-center gap-2">
            <Star size={18} className="text-green-600" />
            Focused on Complete Wellbeing
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-green-600" />
            Dedicated Wellness Services
          </span>
        </div>
      </div>
    </div>
  );
}
