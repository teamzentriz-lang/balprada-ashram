import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title:
    "Top Ayurvedic Hospital Haldwani Uttarakhand: How to Choose With Confidence",
  points: [
    "Searching for a top Ayurvedic hospital in Haldwani, Uttarakhand can bring up many names and many promises. The right choice depends on your health condition, safety needs, budget, travel ability and the follow up you can realistically manage.",
    "Balprada Ayurvedic Hospital and Research Center is an option for Haldwani families who are willing to travel to Moradabad district, Uttar Pradesh. It does not have a hospital or branch in Haldwani or elsewhere in Uttarakhand.",
    "This guide offers practical checks that you can apply to any Ayurvedic hospital, followed by clear information about Balprada, so that you can compare calmly before spending time and money.",
  ],
};

const sections = [
  {
    title: "What Makes an Ayurvedic Hospital Worth Choosing",
    subs: [
      {
        title: "Clear and Honest Communication",
        points: [
          "A dependable hospital explains what it can support and where its limits lie. It does not promise a guaranteed cure for kidney failure, cirrhosis, cancer or long standing diabetes after hearing only a few details on the phone.",
          "You should be able to ask about medicines, duration, charges, expected goals and possible side effects without feeling rushed. Clear answers help the family make decisions together and reduce misunderstanding after the visit.",
        ],
      },
      {
        title: "Respect for Medical Reports",
        points: [
          "Symptoms alone can mislead, because some serious conditions progress quietly. A careful hospital studies blood tests, urine tests and scan findings, and compares new values with older ones before judging whether a patient is improving.",
          "Ask how often reports should be repeated and what change would be considered worrying. Measurable follow up protects patients from continuing a plan for months while an important value is moving in the wrong direction.",
        ],
      },
      {
        title: "Safety With Existing Treatment",
        points: [
          "No responsible plan should ask you to stop insulin, dialysis, heart medicines, thyroid tablets or cancer treatment without agreement from the treating specialist. Ayurvedic support should be coordinated with your present care and never hidden from it.",
          "Every medicine given to you should come with understandable instructions. Ask about ingredients when you have allergies, kidney or liver weakness, pregnancy or several prescriptions, and avoid unlabelled products from any source.",
        ],
      },
    ],
  },
  {
    title: "A Practical Checklist Before You Book",
    subs: [
      {
        title: "Questions to Ask on the Phone",
        points: [
          "Is consultation available on the day you plan to travel, and what are the timings? Which reports should be carried, is advance booking needed, and are medicines, tests and therapies charged separately from consultation?",
          "If you expect to stay overnight, ask about admission, rooms, meals, attendant rules and emergency arrangements. Written or message confirmation is useful, especially when an elderly patient is travelling a long distance.",
        ],
      },
      {
        title: "Signs That Call for Caution",
        points: [
          "Be careful if someone guarantees results, pressures you to pay for a long course immediately or discourages you from showing reports to other medical professionals. These approaches do not support informed and safe decisions.",
          "Online ratings can offer clues but should not be the only basis for choosing. Individual experiences differ, and a pleasant review cannot tell you whether a treatment is suitable for your diagnosis or stage of illness.",
        ],
      },
    ],
  },
  {
    title: "How to Compare Hospitals Near and Far",
    subs: [
      {
        title: "Distance Against Benefit",
        points: [
          "A hospital close to home makes frequent review and urgent help easier, while a farther centre may suit planned consultation. Weigh the services you actually need against travel strain, time away from work and the cost of an accompanying person.",
          "For a stable long standing concern, occasional travel may be manageable. For a patient who is bedridden, rapidly worsening or dependent on regular procedures, local specialist care in Haldwani should remain the first priority.",
        ],
      },
      {
        title: "Registration and Transparency",
        points: [
          "Ask any hospital about its registration, the qualifications of the treating staff and how medicines are prepared and labelled. A responsible organisation should answer these questions politely and allow you time to verify information before beginning treatment.",
          "Request a proper bill and keep copies of prescriptions and reports. Good records help with follow up, make it easier to seek a second opinion and are essential if an unexpected reaction needs to be investigated.",
        ],
      },
      {
        title: "Making a Family Decision",
        points: [
          "Discuss the options with the patient first, because comfort and willingness affect how well any routine is followed. Elderly patients should not be pushed into therapies or travel that they do not understand or feel able to manage.",
          "Write down the pros and limits of each choice, including follow up needs. A short comparison prevents decisions based only on advertising, urgency or a single story shared by an acquaintance.",
        ],
      },
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital and Research Center",
    subs: [
      {
        title: "Journey Since 1991",
        points: [
          "Balprada was founded in 1991 with a focus on seva, Ayurvedic healing and community care. Its work now includes an Ayurvedic clinic, research, herbal wellness, pathology, yoga, naturopathy and ashram based social service.",
          "The stated mission is to provide reliable Ayurvedic care for chronic and serious conditions through consultation, self prepared medicines, lifestyle guidance and compassionate service, supported by 35 years of experience.",
        ],
      },
      {
        title: "Branches and Environment",
        points: [
          "Balprada operates two branches in the Moradabad region. The main ashram setting in Bilari tehsil offers a calm environment where patients can learn about disciplined meals, rest, routine and supportive wellness practices.",
          "The ashram and clinic are open seven days a week. Patients from Haldwani should still call before travelling, because consultation hours and branch availability differ and festival periods may affect plans.",
        ],
      },
    ],
  },
  {
    title: "Conditions Supported at Balprada",
    subs: [
      {
        title: "Kidney Health",
        points: [
          "Care is offered for kidney failure, kidney stones, swelling and diabetes linked kidney concerns. A kidney function test, urine report and ultrasound help in understanding the present condition before diet or medicines are discussed.",
          "Reduced urine, breathlessness, rapidly increasing swelling, severe flank pain with fever or confusion need immediate hospital care in Haldwani. Do not delay urgent treatment in order to attend an Ayurvedic consultation elsewhere.",
        ],
      },
      {
        title: "Liver and Digestive Health",
        points: [
          "Support is available for fatty liver, jaundice and weak digestion. Advice may address meal timing, food quality, activity, sleep and alcohol avoidance along with Ayurvedic medicines selected for the individual.",
          "Jaundice has several causes, including infection and blocked bile ducts, so testing is important. Fever with severe pain, drowsiness, bleeding or black stool should be treated as an emergency.",
        ],
      },
      {
        title: "Diabetes, Thyroid and Heart Health",
        points: [
          "Lifestyle based Ayurvedic support is available for blood sugar, thyroid imbalance, blood pressure, obesity and stress. Regular monitoring remains essential, as these conditions can stay silent while still affecting important organs.",
          "Share home readings, recent reports and all prescriptions. Chest pain, sudden weakness, trouble speaking or severe breathlessness require emergency care at once and are never reasons to wait for an appointment.",
        ],
      },
      {
        title: "Women Wellness and Cancer Support",
        points: [
          "Sensitive care is available for hormonal balance, menstrual health and weakness, with attention to routine, food and emotional comfort. Mention pregnancy, breastfeeding or plans to conceive before taking any preparation.",
          "Cancer supportive care aims to support strength, diet, energy and emotional balance. It is an addition to oncology treatment and not a replacement, so keep your cancer specialist informed at every stage.",
        ],
      },
    ],
  },
  {
    title: "Testing Support at Balprada Pathology Lab",
    subs: [
      {
        title: "Available Tests",
        points: [
          "Listed tests include complete blood count, thyroid profile, liver function test, kidney function test, diabetes profile with HbA1c, lipid profile, urine routine and microscopy, and vitamin B12 and vitamin D.",
          "Other routine or advised tests may also be available. Confirm the exact test, price, preparation and reporting time before your visit, particularly if you want results reviewed on the same day.",
        ],
      },
      {
        title: "Preparing for Samples",
        points: [
          "Most listed tests use a blood sample, while urine routine and microscopy needs a fresh urine sample. Ask whether you should fast and how to time your regular medicines so that travel does not cause low sugar.",
          "Carry earlier reports from Haldwani laboratories as well. Different laboratories may use different reference ranges, so note the units and range printed beside each value when comparing results over time.",
        ],
      },
    ],
  },
  {
    title: "Supportive Therapies and Medicines",
    subs: [
      {
        title: "Wellness Facilities",
        points: [
          "Panchakarma, yoga, meditation, naturopathy and physiotherapy are available to complement consultation. Suitability and frequency are decided after individual assessment, and patients should disclose illnesses, medicines and mobility concerns before joining.",
          "These services need not all be used together. Choose what has a clear purpose in your plan, understand the extra time and cost involved and speak up if any activity causes discomfort.",
        ],
      },
      {
        title: "Ayurvedic Medicines",
        points: [
          "Balprada Herbal Wellness prepares traditional and specialized Ayurvedic medicines under organised conditions. Take them only as advised for you, keep the packaging and list them whenever you visit another healthcare provider.",
          "Natural does not automatically mean harmless. New rash, vomiting, yellow eyes, unusual swelling or reduced urine should prompt you to seek medical advice quickly and carry the medicines for review.",
        ],
      },
    ],
  },
  {
    title: "Planning the Journey From Haldwani and Nearby Areas",
    subs: [
      {
        title: "Distance and Travel",
        points: [
          "Moradabad is about 105 to 120 kilometres from Haldwani by road, with a usual travel time of two and a half to three hours. The main branch in Bilari tehsil needs additional local travel.",
          "Patients from Kathgodam, Lalkuan, Nainital and nearby hill areas should allow extra time. Winter fog and monsoon rain can slow journeys, so check road and train conditions before leaving home.",
        ],
      },
      {
        title: "Making One Visit Count",
        points: [
          "Keep reports in date order, write your top questions and list every medicine with its timing. One family member can take notes while the patient focuses on describing symptoms and daily difficulties.",
          "Plan food, water and medicines according to existing medical advice. People with kidney or heart conditions may have fluid limits, and people with diabetes should carry a quick sugar source for emergencies.",
        ],
      },
      {
        title: "Costs and Follow Up",
        points: [
          "Total expense can include consultation, medicines, tests, therapies, travel and any stay. Ask for an estimate for the first visit and for each follow up period before starting a longer course.",
          "Check when you should return, which reports are needed and what can be discussed by phone. A plan that your family can sustain is more useful than one abandoned after the first month.",
        ],
      },
    ],
  },
  {
    title: "Address and Contact Details",
    subs: [
      {
        title: "Main Branch",
        points: [
          "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
          "Consultation daily from 10:00 AM to 2:00 PM. Phone and WhatsApp: 8126364606. Email: balpradaindia@gmail.com.",
        ],
      },
      {
        title: "Moradabad Branch",
        points: [
          "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001.",
          "Sunday availability. Call 9410447000 before visiting.",
        ],
      },
      {
        title: "Free OPD",
        points: [
          "Free OPD consultation is available on the 15th of every month. Ask in advance about charges for medicines, tests and therapies.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No. Both branches are in the Moradabad region of Uttar Pradesh.",
  },
  {
    q: "Since when has Balprada been serving?",
    a: "Since 1991.",
  },
  {
    q: "Is testing available?",
    a: "Yes. Blood, urine and routine diagnostic tests are supported.",
  },
  {
    q: "Is advance booking needed?",
    a: "It is best to call before travelling from Haldwani.",
  },
  {
    q: "Can Ayurveda replace dialysis?",
    a: "No. Never stop dialysis without specialist advice.",
  },
  {
    q: "Are results guaranteed?",
    a: "No. Response differs from person to person.",
  },
  {
    q: "When is free OPD held?",
    a: "On the 15th of every month.",
  },
  {
    q: "How do I book?",
    a: "Call or WhatsApp 8126364606.",
  },
];

const bookingPoints = [
  "The best decision comes from clear questions, honest records and realistic expectations. Compare your options, confirm practical details and choose care that works safely alongside the treatment you already receive.",
  "To plan a visit from Haldwani, call or WhatsApp 8126364606. This content is for general information and does not replace personal medical advice, diagnosis or emergency treatment.",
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

export default function TopAyurvedicHospitalHaldwaniUttarakhand() {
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
                Make an Informed Choice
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