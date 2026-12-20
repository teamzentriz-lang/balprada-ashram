import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Hospital Near Haldwani: Plan Your Visit to Balprada",
  points: [
    "If you need an Ayurvedic hospital near Haldwani and can travel to a neighbouring district, Balprada Ayurvedic Hospital and Research Center is an option to consider for planned consultation and supportive care.",
    "Balprada is not within Haldwani city. It has a main branch in Bilari tehsil and another branch in New Moradabad, both in Uttar Pradesh, so the journey should be arranged in advance.",
    "This page helps you decide which branch suits you, how to travel, how to book, what a visit can include and how to manage follow up without unnecessary trips between Haldwani and Moradabad.",
  ],
};

const sections = [
  {
    title: "Is Balprada the Right Distance for You",
    subs: [
      {
        title: "Suitable for Planned Visits",
        points: [
          "A visit can work well for stable patients with long standing concerns who are able to sit comfortably through a road or rail journey. A planned date allows time to collect reports, arrange leave and travel with a companion.",
          "Families who want consultation, testing support and wellness facilities within one care system may find a planned trip worthwhile. Confirm service availability first, so that you do not travel expecting something that is not offered that day.",
        ],
      },
      {
        title: "Not Suitable for Emergencies",
        points: [
          "Heart attack symptoms, stroke signs, serious injury, severe breathing trouble, heavy bleeding, fits or unconsciousness need immediate care in Haldwani. Calling emergency services and reaching the nearest equipped hospital must come before any other plan.",
          "Patients with very low urine output, rapidly rising swelling, severe dehydration or sudden confusion should also be assessed locally. A long journey may delay important treatment and place an unstable patient at greater risk.",
        ],
      },
    ],
  },
  {
    title: "Choosing the Right Branch",
    subs: [
      {
        title: "Main Branch in Bilari",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Consultation is offered daily from 10:00 AM to 2:00 PM.",
          "This is the ashram based setting and the usual choice for weekday visits. Call or WhatsApp 8126364606 before leaving and ask for guidance on the final part of the route from Moradabad.",
        ],
      },
      {
        title: "Moradabad City Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Availability here is on Sundays, so visitors should not arrive without confirming first.",
          "A city location may be convenient for people whose weekly holiday is Sunday. Call 9410447000 to check timing, services and whether your particular concern can be reviewed at this branch.",
        ],
      },
    ],
  },
  {
    title: "How to Reach From Haldwani",
    subs: [
      {
        title: "By Road",
        points: [
          "The road distance between Haldwani and Moradabad is around 105 to 120 kilometres, and the drive usually takes about two and a half to three hours. Add time to reach Bilari if you are visiting the main branch.",
          "Use the Google map on the Balprada contact page for the exact branch location. Start early for a morning consultation, keep the phone charged and allow for traffic, road repairs, harvest season vehicles or winter fog.",
          "A private car or hired taxi offers flexibility for elderly patients and those who need breaks. Agree on waiting charges and return time before departure, because consultation, testing or therapy discussion may take longer than expected.",
        ],
      },
      {
        title: "By Train and Bus",
        points: [
          "Trains connect Haldwani with Moradabad, usually taking about two and a half to three and a half hours. Timings and running days change, so check the current railway schedule and arrange onward local transport.",
          "Buses also operate towards Moradabad from the Kumaon region. Choose a service that reaches early enough for consultation hours and consider whether the patient can manage walking, waiting, luggage and a change of vehicle comfortably.",
        ],
      },
      {
        title: "From Nearby Kumaon Areas",
        points: [
          "Patients from Kathgodam, Lalkuan, Rudrapur, Nainital and surrounding places have different starting distances. Check your own route on a map instead of assuming that the Haldwani travel time applies to every town.",
          "Families coming from hill areas may need to begin the previous day, depending on weather and transport. Avoid night travel with a weak patient where possible and keep local medical contacts ready for both ends of the journey.",
        ],
      },
    ],
  },
  {
    title: "Travelling Safely With a Patient",
    subs: [
      {
        title: "Elderly and Weak Patients",
        points: [
          "Ask your local medical provider whether the patient is fit to travel, especially after a recent admission. Plan short breaks, comfortable seating and a companion who knows the diagnosis, allergies, medicines and emergency contacts.",
          "Tell the hospital in advance if the patient uses a wheelchair, walker or needs help with toilet visits. Ask about access and waiting arrangements instead of assuming that every requirement can be met on arrival.",
        ],
      },
      {
        title: "Food, Water and Medicines",
        points: [
          "Pack regular medicines in labelled strips or containers and carry an extra dose in case the return is delayed. Insulin and other temperature sensitive items need suitable storage during warm weather and long waiting periods.",
          "Follow existing advice on food and fluids during the journey. People with diabetes should carry a quick source of sugar, while kidney and heart patients with fluid limits should measure what they drink.",
        ],
      },
      {
        title: "Season and Road Conditions",
        points: [
          "Winter fog can reduce visibility on plain stretches, and monsoon rain may disrupt travel from the hills. Check conditions the evening before and again in the morning, and reschedule by phone when travel is unsafe.",
          "During extreme summer heat, choose cooler hours, dress lightly and watch for dizziness or unusual tiredness. Stop and seek help if the patient becomes drowsy, confused or unwell on the way.",
        ],
      },
    ],
  },
  {
    title: "How to Book Your Appointment",
    subs: [
      {
        title: "Online Request",
        points: [
          "Open the appointment page on balpradaindia.com, enter patient details, choose the main branch or Moradabad branch and select the health concern. Submit the request and wait for the team to respond about timing and next steps.",
          "Concern options include kidney care, liver care, cancer support, heart care, diabetes and thyroid care, women health and other issues. Do not treat a submitted form as a confirmed appointment until you receive confirmation.",
        ],
      },
      {
        title: "Phone, WhatsApp and Email",
        points: [
          "Call or WhatsApp 8126364606 for quick questions about your visit. State the age of the patient, main concern, mobility limits and the date you prefer, so that the conversation is focused and useful.",
          "You may also write to balpradaindia@gmail.com. Share only the information needed for the enquiry and keep copies of your reports, since original documents should remain safely with you.",
        ],
      },
    ],
  },
  {
    title: "What Your Visit Can Include",
    subs: [
      {
        title: "Consultation and Report Review",
        points: [
          "Your symptoms, history, routine, previous treatment and current medicines are considered before a plan is suggested. Bring recent reports and prescriptions so that decisions are not based on memory or verbal descriptions alone.",
          "Ask what the plan aims to support, how long to follow it before review and what should remain unchanged. Request clear instructions for medicines and food, especially if several family members share responsibility for care.",
        ],
      },
      {
        title: "Pathology Support",
        points: [
          "The Balprada Pathology Lab lists blood count, thyroid, liver, kidney, diabetes and lipid tests, along with urine examination and vitamin B12 and vitamin D. Confirm preparation, price and reporting time before the day of travel.",
          "Recent reports from Haldwani may still be useful. Ask whether any test needs repeating, which can help you avoid unnecessary cost and decide whether to arrive fasting or with a urine sample requirement.",
        ],
      },
      {
        title: "Supportive Programmes",
        points: [
          "Panchakarma, yoga, meditation, naturopathy and physiotherapy may be considered according to individual assessment. Some require repeated sittings, so ask whether the schedule is practical for someone travelling from outside the district.",
          "Share heart, kidney or liver disease, pregnancy, recent surgery and mobility concerns before any programme. A therapy should be postponed or avoided if it is not suitable, even if you travelled a long way.",
        ],
      },
    ],
  },
  {
    title: "Concerns Commonly Discussed",
    subs: [
      {
        title: "Kidney and Liver Concerns",
        points: [
          "Consultation covers kidney failure, kidney stones, swelling, fatty liver, jaundice and weak digestion. Ayurvedic care is supportive and should be planned around test results, food needs, fluid advice and ongoing specialist treatment.",
          "Do not delay dialysis or procedures recommended for blockage, severe infection or advanced disease. Ask your local specialist whether long distance travel is safe and inform them about any herbal medicine you plan to take.",
        ],
      },
      {
        title: "Lifestyle and Metabolic Concerns",
        points: [
          "Diabetes, thyroid disorders, blood pressure, obesity and stress can be discussed. Practical routine changes, balanced meals and suitable activity may support the care plan, while regular tests show whether levels are controlled.",
          "Continue prescribed tablets and insulin unless your treating specialist changes them. Check sugar and pressure as advised, particularly when you begin a new diet or herbal preparation that may affect the readings.",
        ],
      },
      {
        title: "Other Areas of Care",
        points: [
          "Women wellness consultation addresses hormonal balance, menstrual health and weakness with privacy. Cancer supportive care focuses on diet, strength and emotional balance alongside, and never instead of, treatment from an oncology team.",
          "For joint stiffness or reduced movement, physiotherapy and lifestyle advice may be useful after assessment. Sudden swelling, fever, injury or loss of strength should be examined promptly before exercises are attempted.",
        ],
      },
    ],
  },
  {
    title: "Making Follow Up Easier From Haldwani",
    subs: [
      {
        title: "Before You Leave the Hospital",
        points: [
          "Confirm the next review date, repeat tests, medicine quantity and storage method. Ask which questions can be handled by phone and which symptoms require a personal visit or immediate care near your home.",
          "Check whether you have enough medicine until the next review and how refills are arranged. Do not extend a course or repeat an old prescription for months without checking that it is still appropriate.",
        ],
      },
      {
        title: "At Home",
        points: [
          "Maintain a notebook with medicine timing, symptoms, weight and relevant readings. Photograph new reports clearly and keep them with older results, so that changes can be explained quickly during the next discussion.",
          "If you cannot tolerate a food rule or medicine, say so rather than silently stopping. Honest feedback helps the plan become safer and more realistic for your work, family responsibilities and seasonal routine.",
        ],
      },
    ],
  },
  {
    title: "Visit Costs and Free OPD",
    points: [
      "Budget for consultation, medicines, tests, therapies, local transport and return fare. Ask for current charges by phone, and carry more than one payment option while confirming which methods are accepted.",
      "Free OPD consultation is held on the 15th of every month. It may help with consultation cost, but confirm timing and whether medicines or tests are charged separately before planning travel around that date.",
    ],
  },
];

const faqs = [
  {
    q: "How far is Balprada from Haldwani?",
    a: "Moradabad is about 105 to 120 kilometres by road. The main branch needs extra local travel.",
  },
  {
    q: "Which branch is open daily?",
    a: "The main branch in Bilari tehsil.",
  },
  {
    q: "Is the Moradabad branch open on weekdays?",
    a: "It lists Sunday availability. Call before visiting.",
  },
  {
    q: "What are the main branch timings?",
    a: "10:00 AM to 2:00 PM.",
  },
  {
    q: "Can I book online?",
    a: "Yes, through the appointment page on the website.",
  },
  {
    q: "Can I return the same day?",
    a: "Often possible for consultation, but plan according to patient health and travel conditions.",
  },
  {
    q: "Is an overnight stay available?",
    a: "Please call to confirm before travelling.",
  },
  {
    q: "Should I carry old reports?",
    a: "Yes, along with prescriptions and current medicines.",
  },
];

const bookingPoints = [
  "Choose your branch, confirm the date and prepare your records before starting. A short phone call can prevent wasted travel and help your family understand what to expect on arrival.",
  "Call or WhatsApp 8126364606, or call 9410447000 for the Moradabad branch. This content is general information and does not replace personal medical advice or emergency care.",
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

export default function AyurvedicHospitalNearHaldwani() {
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
                Book Your Visit From Haldwani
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