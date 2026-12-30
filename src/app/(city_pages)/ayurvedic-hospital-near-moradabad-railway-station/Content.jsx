import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

function ConsultationCta() {
  return (
    <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
      <h2 className="mb-4 font-serif text-3xl">
        Book a Consultation at Balprada
      </h2>

      <div className="mb-6 space-y-5">
        <div className="flex items-start gap-3">
          <MapPin size={20} className="mt-1 shrink-0 text-black" />
          <div>
            <p className="font-semibold">Main Branch</p>
            <p className="text-black">
              Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari,
              District Moradabad, Uttar Pradesh 244415
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin size={20} className="mt-1 shrink-0 text-black" />
          <div>
            <p className="font-semibold">Moradabad Branch</p>
            <p className="text-black">
              F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar
              Pradesh 244001
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone size={20} className="mt-1 shrink-0 text-black" />
          <div>
            <p className="font-semibold">Contact Balprada</p>
            <div className="flex flex-wrap items-center gap-3 text-black">
              <a href="tel:9410447000" className="hover:underline">
                9410447000
              </a>
              <span className="text-gray-400">|</span>
              <a href="tel:8126364606" className="hover:underline">
                8126364606
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link href="/contact">
          <button className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 transition hover:bg-blue-50">
            <Phone className="mr-2 inline" size={18} />
            Contact Us
          </button>
        </Link>

        <Link href="/treatments">
          <button className="rounded-lg border-2 border-white px-6 py-3 font-semibold transition hover:bg-blue-800">
            Explore Treatments
          </button>
        </Link>
      </div>
    </section>
  );
}

function ExtLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-900 underline"
    >
      {children}
    </a>
  );
}

const faqs = [
  {
    q: "Where is the city branch?",
    a: "F-19, Sector-13, New Moradabad, Delhi Road.",
  },
  {
    q: "How far is it from the station?",
    a: "Check a live map, as distance depends on your route.",
  },
  {
    q: "Is it open every day?",
    a: "Vaidya availability is listed for Sundays. Call first.",
  },
  {
    q: "Which branch is open daily?",
    a: "The main branch near Bhidwari, from 10 AM to 2 PM.",
  },
  {
    q: "Can I walk in from the train?",
    a: "Call first to avoid a wasted journey.",
  },
  {
    q: "Are emergencies treated?",
    a: "Go to an emergency hospital for urgent problems.",
  },
  {
    q: "Is accommodation available?",
    a: "Please confirm directly before travelling.",
  },
  {
    q: "What should I bring?",
    a: "Carry reports, medicines, identification and a symptom note.",
  },
];

const sections = [
  {
    title: "Plan Your Visit From Moradabad Junction",
    items: [
      "Patients and families who travel by train often search for an ayurvedic hospital near Moradabad railway station so that they can complete a consultation without tiring and confusing local travel.",
      <>
        Balprada Ayurvedic Hospital and Research Center has a city branch at
        F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, which is the
        practical choice for visitors arriving in the city.{" "}
        <ExtLink href="https://www.balpradaindia.com/contact">
          www.balpradaindia.com
        </ExtLink>
      </>,
      "Please check the current road distance and travel time on a map before leaving the station, because traffic and the route chosen can change the journey.",
      "The city branch has vaidya availability on Sundays, so call 9410447000 and confirm your visit before booking train tickets or an auto rickshaw.",
    ],
  },
  {
    title: "Which Balprada Branch Should You Visit",
    blocks: [
      {
        h: "Moradabad City Branch",
        items: [
          "This branch is located in New Moradabad on Delhi Road and is easier to consider for people who want to stay within the city.",
          "Ask for a landmark and the preferred reporting time when you call, and save the address on your phone before starting the journey.",
        ],
      },
      {
        h: "Main Branch in Bilari Tehsil",
        items: [
          "The main branch is at Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, and is not a station side location.",
          "It is open daily from 10:00 AM to 2:00 PM, with phone and WhatsApp contact on 8126364606.",
          "Patients choosing this branch should plan a longer road journey and confirm local transport for both directions before setting out.",
        ],
      },
    ],
  },
  {
    title: "Reaching the City Branch From the Station",
    blocks: [
      {
        h: "Before You Leave the Station",
        items: [
          "Moradabad Junction is the major station of the city, and visitors from Delhi, Lucknow, Bareilly and nearby districts commonly arrive there.",
          "Keep the full address in Hindi or English, then compare the map route with the fare and directions offered by your driver.",
          <>
            Prepaid taxis and auto rickshaws are generally available at the
            station area, though availability and fares should be checked on the
            day.{" "}
            <ExtLink href="https://erail.in/hi/info/moradabad-railway-station-MB">
              erail
            </ExtLink>
            <ExtLink href="https://erail.in/info/moradabad-railway-station-MB">
              erail
            </ExtLink>
          </>,
        ],
      },
      {
        h: "Travel Tips for Patients",
        items: [
          "Choose a comfortable taxi or auto for elderly, weak or post illness patients, and avoid carrying heavy bags during the transfer.",
          "Keep water, essential medicines and a suitable snack with you, especially if the patient has diabetes or a long train journey.",
          "Plan the return train with extra time, since consultation, tests or a queue may take longer than expected.",
        ],
      },
    ],
  },
  {
    title: "Services Offered by Balprada",
    blocks: [
      {
        h: "Consultation and Guidance",
        items: [
          "The hospital offers Ayurvedic consultation, diet guidance and self prepared in house medicines, with care planned according to the individual health concern.",
          "Bring recent reports and a list of current medicines so that possible interactions, allergies and existing illnesses can be discussed properly.",
          "No prescribed medicine should be stopped or reduced because of an Ayurvedic consultation without advice from the treating clinician.",
        ],
      },
      {
        h: "Therapies and Support Facilities",
        items: [
          "Balprada lists Panchakarma, yoga, naturopathy, meditation, physiotherapy and a pathology lab among the facilities across its services.",
          "Do not assume that each facility is available at the city branch, so ask by phone before travelling for a particular therapy or test.",
          "Panchakarma suitability is decided after assessment, and weakness, pregnancy, heart trouble or recent surgery should be mentioned early.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns Commonly Discussed",
    blocks: [
      {
        h: "Kidney, Liver and Digestive Care",
        items: [
          "People with kidney concerns should carry creatinine, urine and ultrasound reports, since herbs and diet need careful review when kidney function is reduced.",
          "Fatty liver, weak digestion, acidity and constipation may be discussed along with food timing, activity, weight and alcohol use.",
          "Jaundice, black stools, a swollen abdomen or repeated vomiting needs prompt medical assessment rather than a routine journey across the city.",
        ],
      },
      {
        h: "Diabetes, Heart and Women Wellness",
        items: [
          "Diabetes and blood pressure support should focus on regular readings, meal planning, activity and prescribed treatment rather than promises of permanent cure.",
          "Women may discuss menstrual health, weakness, hormonal balance and maternal wellness, but pregnancy needs maternity care alongside any supportive advice.",
          "Chest pain, severe breathlessness or fainting is an emergency and should not wait for an Ayurvedic appointment.",
        ],
      },
      {
        h: "Cancer Supportive Care",
        items: [
          "Supportive guidance may focus on strength, nutrition and routine, while surgery, chemotherapy, radiation and follow up continue at a cancer centre.",
          "Every herb and supplement should be approved by the oncology team before use, particularly during active treatment.",
        ],
      },
    ],
  },
  {
    title: "What to Carry With You",
    blocks: [
      {
        h: "Medical Records",
        items: [
          "Carry blood tests, scan reports, discharge summaries and older results arranged by date, so that changes are easy to understand.",
          "Bring current tablets, inhalers, insulin details and Ayurvedic products, including their dose and timing, to avoid guesswork.",
          "Write down symptoms, allergies, sleep, appetite and questions before the visit, especially when a relative is helping the patient.",
        ],
      },
      {
        h: "Personal Essentials",
        items: [
          "Keep identification, phone, payment method, emergency contact and comfortable clothing ready for the day.",
          "If a child or elderly person is visiting, arrange an adult companion who knows the history and can follow instructions.",
        ],
      },
    ],
  },
  {
    title: "Appointment, Timings and Costs",
    blocks: [
      {
        h: "How to Book",
        items: [
          "Call the city branch on 9410447000 before visiting and state that you are arriving by train from another place.",
          "You may also use the appointment request form, choose your preferred branch and describe your health concern briefly.",
          "Wait for confirmation before travelling, because submitting a form alone should not be treated as a confirmed time.",
        ],
      },
      {
        h: "Consultation and Charges",
        items: [
          "The main branch is open daily from 10:00 AM to 2:00 PM, while city branch availability should be confirmed for Sunday.",
          "A free OPD consultation is offered on the 15th of every month, but ask which branch will serve you on that date.",
          "The website does not publish a complete price list, so ask about consultation, medicines, tests and therapies before agreeing.",
        ],
      },
    ],
  },
  {
    title: "Emergencies and Overnight Stay",
    blocks: [
      {
        h: "When to Go Elsewhere",
        items: [
          "Severe bleeding, major injury, unconsciousness, stroke signs, seizures or breathing difficulty need the nearest emergency hospital immediately.",
          "A station location search should not delay ambulance help, first aid or urgent specialist care.",
          "Round the clock emergency service is not stated on the Balprada website, so do not travel there expecting it.",
        ],
      },
      {
        h: "Staying in Moradabad",
        items: [
          "Accommodation details for patients are not clearly published, so confirm any stay requirement directly before arrival.",
          "Book outside lodging only after checking the appointment, and keep flexible train plans when tests or follow up may be needed.",
        ],
      },
    ],
  },
  {
    title: "Make the Most of Your Visit",
    blocks: [
      {
        h: "Questions to Ask",
        items: [
          "Ask what the suggested care aims to improve, how progress will be measured and when you should return for review.",
          "Ask about diet restrictions, medicine timing, side effects and the signs that require urgent medical attention.",
          "Request written instructions and repeat them back, so that travel fatigue does not lead to mistakes at home.",
        ],
      },
      {
        h: "Follow Up From Home",
        items: [
          "Keep a simple symptom diary and continue routine tests with your regular treating team, then share results at follow up.",
          "Call before making another journey, since timings, availability and required reports may differ from your previous visit.",
        ],
      },
    ],
  },
];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function Section({ title, items, blocks }) {
  return (
    <section className="mb-12 text-gray-700">
      <h2 className="mb-4 font-serif text-3xl text-gray-900">{title}</h2>
      {items ? <Bullets items={items} /> : null}
      {blocks ? (
        <div className="space-y-8">
          {blocks.map((block) => (
            <div key={block.h}>
              <h3 className="mb-3 font-semibold text-gray-900">{block.h}</h3>
              <Bullets items={block.items} />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default function BalpradaNearMoradabadStation() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Hospital near Moradabad Railway Station
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                items={section.items}
                blocks={section.blocks}
              />
            ))}
            <ConsultationCta />

  
            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Frequently Asked Questions
              </h2>

              <div className="space-y-5">
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-lg border border-gray-200 p-5"
                  >
                    <h3 className="mb-2 font-semibold text-gray-900">
                      {faq.q}
                    </h3>
                    <p className="text-gray-700">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            
          </div>

          <div className="order-2 w-full lg:w-[380px] xl:w-[420px]">
            <div className="space-y-6 lg:sticky lg:top-28">
              <LandingEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}