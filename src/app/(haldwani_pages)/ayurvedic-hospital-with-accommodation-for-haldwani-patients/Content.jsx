import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title:
    "Accommodation for Haldwani Patients Seeking Ayurvedic Care: What to Confirm",
  points: [
    "Families travelling from Haldwani for Ayurvedic care often ask where the patient and attendant can stay. This matters when several sittings are planned, the patient tires easily or a same day return would be uncomfortable.",
    "Balprada Ayurvedic Hospital and Research Center is located in Moradabad district, Uttar Pradesh. Its website lists in-patient care and ashram based healing, but it does not publish room types, tariffs, meal details or attendant rules.",
    "Please treat accommodation as something to confirm for your dates, not as a guaranteed service. This guide gives you the questions, planning steps and safety checks that help you decide before leaving home.",
  ],
};

const sections = [
  {
    title: "Do You Really Need to Stay Overnight",
    subs: [
      {
        title: "When a Same Day Visit May Be Enough",
        points: [
          "A first consultation or routine follow up can often be planned as a day visit when the patient is stable and travels comfortably. Starting early from Haldwani leaves time for consultation before the return journey.",
          "Day visits reduce expense and keep the patient close to familiar food, family support and local medical care. Ask whether testing can be completed the same day or whether reports can be shared later.",
        ],
      },
      {
        title: "When a Stay May Be Worth Discussing",
        points: [
          "A stay may help when a supportive programme requires repeated sittings, when an older patient cannot manage two long journeys in one day or when weather makes travel from Kumaon uncertain.",
          "The need should be decided according to health condition and programme, not convenience alone. Some patients are safer at home or in a fully equipped hospital, even if accommodation can be arranged.",
        ],
      },
    ],
  },
  {
    title: "Types of Stay to Understand",
    subs: [
      {
        title: "Patient Admission",
        points: [
          "Admission means the patient stays under a care plan after assessment. Ask what supervision is available during day and night, which services are included and how an urgent change in health would be handled.",
        ],
      },
      {
        title: "Attendant Accommodation",
        points: [
          "An attendant bed is a separate question from patient admission. Confirm whether a companion may stay, whether gender specific arrangements apply, how many persons are permitted and what meals and bedding cost.",
        ],
      },
      {
        title: "Outside Lodging",
        points: [
          "If on site stay is unavailable, some families may consider lodging in Bilari or Moradabad. Check distance from the branch, local transport, safety, ground floor access and cancellation terms before making any payment.",
          "Balprada does not list partner hotels or guest houses on its website. Do not believe a caller or message claiming an official room tie up unless you have verified it through the listed hospital numbers.",
        ],
      },
      {
        title: "Social Service Residences Are Different",
        points: [
          "Balprada Jansewa work includes a Vridhashram for elderly and unsupported people, a Navtarun Ashram for children in need and residential school support. These are social service initiatives, not guest rooms for patients or relatives.",
        ],
      },
    ],
  },
  {
    title: "Choosing a Stay for Different Patients",
    subs: [
      {
        title: "Older Patients",
        points: [
          "Look for easy access, a nearby toilet, night lighting and dry floors, since falls often happen in unfamiliar places. A companion should remain available for walking, medicines and communication, especially during the first night.",
          "Mention memory problems, wandering, hearing difficulty or disturbed sleep before travel. These needs affect supervision, and the hospital should be able to say honestly whether it can manage them.",
        ],
      },
      {
        title: "Women Patients",
        points: [
          "Ask about privacy, secure doors, separate bathing areas and whether a woman attendant can stay. Share pregnancy, breastfeeding or special personal care needs early, so that suitability is considered before any arrangement.",
        ],
      },
      {
        title: "Patients With Limited Mobility",
        points: [
          "State whether the patient uses a wheelchair or walker or needs lifting. Ask about ramps, door width, uneven paths and toilet support, and do not assume that every area of an ashram is barrier free.",
        ],
      },
    ],
  },
  {
    title: "Questions to Ask Before You Travel",
    subs: [
      {
        title: "About the Room",
        points: [
          "Is a room confirmed for the date, and is it private or shared? Ask about attached bathroom, western toilet, hot water, fans, heating, mosquito protection, electricity backup and steps between the room and treatment areas.",
          "Request recent photographs if comfort or access is important. A short video call or a visit by a family member may help, where convenient, before arranging a longer stay for a dependent patient.",
        ],
      },
      {
        title: "About Meals",
        points: [
          "Are meals provided, at what times and at what charge? Explain diabetes, kidney restrictions, food allergies, chewing difficulty or religious food preferences, and ask whether these can realistically be accommodated.",
          "Confirm the availability of safe drinking water and warm water. Patients with fluid limits should keep measuring intake according to specialist advice, even when the routine at the ashram feels relaxed.",
        ],
      },
      {
        title: "About Money",
        points: [
          "Ask for separate amounts for room, food, attendant, medicines, tests and therapies. Check the advance required, billing for additional days, refund terms and accepted payment methods before sending any money.",
        ],
      },
      {
        title: "About Rules",
        points: [
          "Learn the arrival and departure times, identification required, visiting hours, quiet periods and restrictions on tobacco, alcohol and outside food. Make sure both patient and attendant are comfortable following them.",
        ],
      },
    ],
  },
  {
    title: "Comparing the Cost of Staying and Commuting",
    subs: [
      {
        title: "Add Up Both Options",
        points: [
          "For commuting, count fare or fuel for every visit, local transport, meals and lost working days. For staying, count room, food, attendant, extra care and the expense of managing the home in your absence.",
          "Choose the option that protects health and can be afforded without borrowing in a hurry. A shorter planned stay with later phone follow up may suit some families better than a long one.",
        ],
      },
      {
        title: "Protect Your Savings",
        points: [
          "Avoid paying a large advance before availability, purpose and refund terms are clear. Keep every receipt and verify payment details by calling a number listed on the official website.",
        ],
      },
    ],
  },
  {
    title: "Making a Booking Safely",
    subs: [
      {
        title: "Contact the Hospital",
        points: [
          "Call or WhatsApp 8126364606 and say that you need to ask about accommodation for patients from Haldwani. State the dates, age, diagnosis, mobility, number of persons and whether this is a first visit.",
          "Wait for a clear reply before booking train tickets or hiring a vehicle. Submitting the online appointment form requests a consultation and should not be treated as a room reservation.",
        ],
      },
      {
        title: "Keep a Record",
        points: [
          "Save the confirmation message, the name of the number contacted, the agreed dates and the estimate. Share these with another family member, so that arrangements remain clear if the main contact is busy.",
          "Call again a day before departure. Hill weather, patient health and room availability can change, and a quick check is far easier than managing an unexpected refusal after a long journey.",
        ],
      },
    ],
  },
  {
    title: "Health Checks Before an Overnight Plan",
    subs: [
      {
        title: "Fitness to Travel",
        points: [
          "Ask your Haldwani care provider whether the patient can travel and stay away safely. Recent discharge, falls, infection, breathlessness or fluctuating sugar levels need particular attention before plans are finalised.",
        ],
      },
      {
        title: "Urgent Warning Signs",
        points: [
          "Chest pain, stroke signs, severe breathing difficulty, heavy bleeding, fits, unconsciousness or sharply reduced urine need emergency care. Do not wait for accommodation or travel to Moradabad in these situations.",
        ],
      },
      {
        title: "Ongoing Treatment",
        points: [
          "Dialysis, chemotherapy, injections and prescribed medicines must continue on schedule. If the stay would disturb essential treatment, postpone it and discuss a safer arrangement such as a brief OPD visit.",
        ],
      },
    ],
  },
  {
    title: "Settling In and Daily Routine",
    subs: [
      {
        title: "First Day",
        points: [
          "Share records and medicines on arrival and confirm meal times, emergency contact and the plan for the next day. Show the attendant where drinking water, toilets and help are available before night time.",
        ],
      },
      {
        title: "During the Stay",
        points: [
          "Keep notes on sleep, appetite, symptoms and readings. Raise problems with food, cleanliness, comfort or medicines promptly, because small difficulties are easier to correct when they are mentioned early.",
        ],
      },
      {
        title: "Respecting the Environment",
        points: [
          "An ashram setting values calm and discipline. Keep phone volume low, follow hygiene rules, respect the privacy of others and avoid taking photographs of residents without their permission.",
        ],
      },
      {
        title: "Before Departure",
        points: [
          "Collect bills, reports, medicine instructions and the follow up date. Check belongings and ask which symptoms need urgent attention during the journey or after reaching Haldwani.",
        ],
      },
    ],
  },
  {
    title: "Care Available Around a Stay",
    subs: [
      {
        title: "Consultation and Medicines",
        points: [
          "Consultation considers history, reports, routine and current medicines before an Ayurvedic plan is suggested. Follow your own instructions and never share preparations with other residents who describe similar problems.",
        ],
      },
      {
        title: "Wellness Programmes",
        points: [
          "Panchakarma, yoga, meditation, naturopathy and physiotherapy may be included where suitable. Ask for the number and timing of sittings, because this determines how many nights are actually useful.",
        ],
      },
      {
        title: "Laboratory Support",
        points: [
          "Balprada Labs lists kidney, liver, thyroid, sugar, lipid and other routine tests. Confirm fasting needs and report timing, so that the stay is not extended simply because a result was expected earlier.",
        ],
      },
      {
        title: "Health Concerns",
        points: [
          "Enquiries commonly relate to kidney, liver, diabetes, thyroid, blood pressure, women wellness and cancer support. Ayurvedic care is supportive and should be coordinated with the specialist treatment already advised.",
        ],
      },
    ],
  },
  {
    title: "Packing for an Overnight Visit",
    subs: [
      {
        title: "Papers and Medicines",
        points: [
          "Carry identification, reports, prescriptions, emergency contacts and enough medicines for extra days. Keep insulin and sensitive items properly stored, and ask in advance whether refrigeration is available.",
        ],
      },
      {
        title: "Comfort Items",
        points: [
          "Pack loose clothes, a warm layer, towel, toiletries, slippers with grip, torch, phone charger and any walking support. Add suitable bedding only if the hospital advises that it is needed.",
        ],
      },
      {
        title: "Seasonal Needs",
        points: [
          "Winter mornings can be cold and foggy, while monsoon months bring humidity and insects. Dress accordingly, protect medicines from moisture and mention respiratory problems that may worsen with weather.",
        ],
      },
    ],
  },
  {
    title: "Travel Between Haldwani and Balprada",
    subs: [
      {
        title: "By Road and Rail",
        points: [
          "Moradabad is about 105 to 120 kilometres by road from Haldwani, usually a drive of two and a half to three hours. Trains also connect the cities, with local travel needed afterwards.",
        ],
      },
      {
        title: "Arrival Planning",
        points: [
          "The main branch is in Bilari tehsil. Arrive during daylight and within the confirmed time, keep the address handy and arrange return transport beforehand if the patient cannot manage waiting.",
        ],
      },
      {
        title: "If Accommodation Is Not Available",
        points: [
          "Ask about a morning consultation with testing planned on the same visit, followed by phone follow up where appropriate. This can avoid an overnight stay while still giving the family a clear next step.",
          "For programmes needing repeated sittings, discuss whether another date or a simpler plan is suitable. It is perfectly reasonable to postpone or decline if the travel burden is too great for the patient.",
        ],
      },
    ],
  },
  
];

const faqs = [
  {
    q: "Is accommodation guaranteed?",
    a: "No. Confirm availability for your dates by phone.",
  },
  {
    q: "Can my family member stay?",
    a: "Ask about attendant rules before travelling.",
  },
  {
    q: "Are meals included?",
    a: "Please confirm meals and charges.",
  },
  {
    q: "What does a room cost?",
    a: "Tariffs are not published. Request a current estimate.",
  },
  {
    q: "Is the online form a room booking?",
    a: "No. It is a consultation request.",
  },
  {
    q: "Can I visit without staying?",
    a: "Yes. OPD consultation is an outpatient visit.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district.",
  },
  {
    q: "Whom should I call?",
    a: "Call or WhatsApp 8126364606.",
  },
];

const bookingPoints = [
  "Confirm the care plan first, then the room, meals, attendant and charges. Clear answers protect your family from unnecessary travel and help the patient feel prepared and comfortable.",
  "Call or WhatsApp 8126364606 before travelling. This content is general information and does not replace personal medical advice or emergency treatment.",
];

function BulletList({ points }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

export default function AyurvedicHospitalAccommodationHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                {intro.title}
              </h1>
              <BulletList points={intro.points} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>

                {section.points && <BulletList points={section.points} />}

                {section.subs && (
                  <div className="space-y-8 text-gray-700">
                    {section.subs.map((sub) => (
                      <div key={sub.title}>
                        <h3 className="mb-3 font-semibold text-gray-900">
                          {sub.title}
                        </h3>
                        <BulletList points={sub.points} />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Plan Your Stay With Clarity
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {bookingPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="mb-6 flex flex-wrap items-center gap-3 text-black">
                <Phone size={20} className="shrink-0" />
                <a href="tel:8126364606" className="hover:underline">
                  8126364606
                </a>
                <span className="text-gray-400">|</span>
                <a href="tel:9410447000" className="hover:underline">
                  9410447000
                </a>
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