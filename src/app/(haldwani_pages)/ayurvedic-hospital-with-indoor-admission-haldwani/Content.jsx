import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Hospital With Indoor Admission for Haldwani Patients",
  points: [
    "Some families prefer a stay based plan when daily travel is difficult or when a patient needs a settled routine for food, rest and supportive therapies. Searching for indoor Ayurvedic admission from Haldwani is a common first step.",
    "Balprada Ayurvedic Hospital and Research Center is in Moradabad district, Uttar Pradesh, not in Haldwani. Its website lists in-patient care among its facilities, along with Panchakarma units, pathology, pharmacy and ashram based healing.",
    "Admission is not automatic. Please call before travelling to confirm eligibility, room availability, meals, charges and rules, because these details are not published in full on the website.",
  ],
};

const sections = [
  {
    title: "Understanding Indoor Admission",
    subs: [
      {
        title: "How It Differs From OPD",
        points: [
          "In an OPD visit, you consult, receive guidance and return home the same day. Indoor admission means staying for a planned period, so that routine, food, medicines and selected programmes can be followed with closer coordination.",
          "A stay is not necessary for every concern. Many stable patients can manage with OPD consultation and follow up, which costs less and allows them to remain close to family, work and local medical care.",
        ],
      },
      {
        title: "When a Stay May Be Considered",
        points: [
          "A planned stay may be discussed when a supportive programme needs several sittings, when travelling repeatedly from Uttarakhand is tiring or when the patient wants guided help in building a disciplined daily routine.",
          "The final decision depends on assessment of the condition, strength, reports and current treatment. Wanting a bed does not mean admission is medically suitable, and the hospital may advise a different level of care.",
        ],
      },
    ],
  },
  {
    title: "When Indoor Ayurvedic Admission Is Not Suitable",
    subs: [
      {
        title: "Emergency and Unstable Conditions",
        points: [
          "Chest pain, severe breathlessness, stroke signs, major bleeding, fits, unconsciousness or serious injury require an emergency hospital in Haldwani. An Ayurvedic ashram setting is not a substitute for intensive care or urgent procedures.",
          "Very low urine output, severe infection, rapidly increasing abdominal swelling, vomiting blood or sudden confusion also need immediate medical assessment. Do not put a patient with these signs through a long journey for planned care.",
        ],
      },
      {
        title: "Treatments That Must Continue",
        points: [
          "Dialysis, transfusion, chemotherapy, radiation, insulin and other essential treatments must not be interrupted by a stay. Ask in advance how these will be arranged and obtain advice from your treating specialist before agreeing to travel.",
          "Patients who need oxygen, tube feeding, wound care, continuous monitoring or round the clock nursing should confirm clearly whether such support exists. If it cannot be confirmed, choose a facility equipped for those needs.",
        ],
      },
    ],
  },
  {
    title: "Daily Life During a Stay",
    subs: [
      {
        title: "Following a Routine",
        points: [
          "Ask for the expected daily schedule, including waking time, meals, medicines, therapies and rest. Knowing the order of the day helps the patient prepare and allows the family to say early if any part is too demanding.",
          "Keep a small notebook for sleep, appetite, bowel habit, symptoms and readings. Honest daily notes show how the patient is responding and make it easier to adjust guidance before a minor difficulty becomes a bigger problem.",
        ],
      },
      {
        title: "Comfort and Emotional Wellbeing",
        points: [
          "Some patients feel lonely or anxious away from home, especially during the first few days. Plan regular phone calls with family and tell the team if worry, poor sleep or low appetite are becoming troubling.",
          "Respect quiet hours, shared spaces and the privacy of other residents. A calm environment supports everyone, and any problem with food, cleanliness or behaviour should be raised politely and promptly.",
        ],
      },
      {
        title: "Role of the Attendant",
        points: [
          "The attendant should understand the diagnosis, medicines, mobility limits and emergency contacts. This person can help with walking, bathing and communication, and should watch for sudden changes that the patient may not report.",
          "Arrange a replacement in advance if the attendant cannot remain for the full period. Confirm with the hospital whether attendants may be changed and what identification the new person needs to carry.",
        ],
      },
      {
        title: "Leaving Early or Transferring",
        points: [
          "Ask how to request an early discharge and how unused charges are treated. If symptoms worsen, patient safety comes first, and transfer to an equipped hospital should not be delayed to complete the planned stay.",
        ],
      },
    ],
  },
  {
    title: "Steps to Arrange Admission",
    subs: [
      {
        title: "Make an Enquiry",
        points: [
          "Call or WhatsApp 8126364606 and explain that you are asking about indoor admission from Haldwani. Share the patient age, diagnosis, mobility, current symptoms and the dates you are considering.",
          "Ask whether an initial OPD assessment is needed before a bed can be offered. Do not bring luggage expecting immediate admission unless this has been clearly confirmed for your planned date.",
        ],
      },
      {
        title: "Share Reports",
        points: [
          "Keep recent blood and urine tests, scans, discharge summaries and prescriptions ready. These records help in judging whether a stay is appropriate and whether any condition requires care elsewhere first.",
          "Mention allergies, infections, falls, memory problems, tobacco or alcohol use and previous reactions to medicines. Hidden information can create risk for the patient and others staying in the same environment.",
        ],
      },
      {
        title: "Confirm in Writing",
        points: [
          "Once admission is discussed, ask for the date, arrival time, expected length of stay, estimated charges and advance payment terms by message. Clear confirmation prevents differences between what relatives understood and what was actually offered.",
        ],
      },
    ],
  },
  {
    title: "Questions to Ask Before Admission",
    subs: [
      {
        title: "Rooms and Attendant",
        points: [
          "Ask about room type, sharing, bathrooms, bedding, hot water, electricity backup and access for wheelchair users. Check whether one attendant can stay, where that person sleeps and whether any separate amount applies.",
          "Ask about visiting hours, valuables, mobile charging and quiet times. These practical matters affect comfort greatly, particularly for older patients who have not stayed away from home for some years.",
        ],
      },
      {
        title: "Food and Fluids",
        points: [
          "Confirm meal timings, the type of food served and whether special restrictions for diabetes, kidney disease, allergies or swallowing difficulty can be managed. Never assume that one common diet is safe for every patient.",
          "Carry your written fluid, salt, potassium or protein advice if a specialist has given it. Ask before bringing outside food, and tell the team if the served food does not suit the patient.",
        ],
      },
      {
        title: "Medical Support",
        points: [
          "Ask who is available at night, how often the patient is reviewed and where the patient would be taken in an emergency. You should know the nearest equipped hospital and how transport would be arranged.",
          "Clarify how your present medicines will be given and recorded. Keep a complete list with timings, and do not stop or combine anything without a clear decision from the people responsible for treatment.",
        ],
      },
      {
        title: "Charges",
        points: [
          "Request separate estimates for bed, food, medicines, tests, therapies and attendant. Ask how extra days are billed, what happens if the stay ends early and which payment methods are accepted.",
          "Do not assume that insurance or a government scheme covers an Ayurvedic stay. Check the policy wording and ask the insurer before admission, then collect itemised bills and discharge papers.",
        ],
      },
    ],
  },
  {
    title: "What a Stay Based Plan May Include",
    subs: [
      {
        title: "Medicines and Diet",
        points: [
          "The plan may combine Ayurvedic medicines, regular meals and lifestyle correction according to individual assessment. The in house pharmacy tradition supports preparation of traditional medicines under organised conditions.",
          "Ask what each medicine is for, when it is taken and what reactions to report. Rash, repeated vomiting, yellow eyes, new swelling or reduced urine should be reported immediately and not left for the next day.",
        ],
      },
      {
        title: "Panchakarma",
        points: [
          "Panchakarma may be considered to support cleansing, balance and recovery after assessment. Procedures are not given to everyone and may be unsuitable in weakness, pregnancy or advanced kidney, heart and liver disease.",
        ],
      },
      {
        title: "Yoga, Meditation and Naturopathy",
        points: [
          "Gentle yoga, breath awareness, meditation and nature based routines may support calm and discipline. Participation should match the ability of the patient, with permission to rest or decline an activity that feels unsafe.",
        ],
      },
      {
        title: "Physiotherapy and Testing",
        points: [
          "Physiotherapy can support movement and strength, while the pathology lab offers blood and urine testing. Ask which of these will be part of your stay and whether they are included in the estimate.",
        ],
      },
    ],
  },
  {
    title: "Concerns Often Enquired About",
    subs: [
      {
        title: "Kidney and Liver",
        points: [
          "Families enquire about kidney failure, swelling, stones, fatty liver and jaundice. A stay is considered only according to stability and reports, and Ayurvedic care remains supportive alongside specialist advice.",
        ],
      },
      {
        title: "Diabetes, Heart and Blood Pressure",
        points: [
          "Routine and diet guidance may support metabolic health. Sugar and pressure need regular monitoring during a stay, since changes in food and activity can alter the effect of medicines already being taken.",
        ],
      },
      {
        title: "Cancer Supportive Care and Women Wellness",
        points: [
          "Cancer supportive care focuses on diet, strength and emotional balance, not on replacing oncology treatment. Women wellness concerns are handled with privacy, and pregnancy must be disclosed before any plan.",
        ],
      },
    ],
  },
  {
    title: "Packing Checklist",
    subs: [
      {
        title: "Documents",
        points: [
          "Carry identification for patient and attendant, medical records, prescriptions, insurance papers if relevant and a list of emergency contacts. Add the name and number of your treating specialist in Haldwani.",
        ],
      },
      {
        title: "Personal Items",
        points: [
          "Pack comfortable clothes, seasonal warm layers, toiletries, towel, footwear with good grip, spectacles, hearing aid and walking support. Label personal items and avoid carrying jewellery or large amounts of cash.",
        ],
      },
      {
        title: "Medicines",
        points: [
          "Bring enough regular medicines for the full stay with a few extra days. Insulin and other sensitive items need proper storage, so ask about refrigeration before leaving home.",
        ],
      },
    ],
  },
  {
    title: "Travel and Discharge",
    subs: [
      {
        title: "Reaching From Haldwani",
        points: [
          "Moradabad is about 105 to 120 kilometres by road, usually two and a half to three hours. The main branch is in Bilari tehsil, so allow additional time and confirm the route by phone.",
        ],
      },
      {
        title: "Before Going Home",
        points: [
          "Collect a discharge summary, medicine instructions, diet advice, test reports and the follow up date. Ask which symptoms need urgent care and share these papers with your local specialist in Haldwani.",
        ],
      },
      {
        title: "After Returning to Haldwani",
        points: [
          "Continue only the medicines and routine written in your discharge advice, and book a review with your local specialist. Bring the new reports so that every provider knows what changed during the stay.",
          "Ease back into work and travel gradually. Keep the follow up date, repeat tests when advised and call early if appetite, sleep, swelling, readings or other symptoms begin to move in a worrying direction.",
        ],
      },
    ],
  },

];

const faqs = [
  {
    q: "Is indoor admission available?",
    a: "The website lists in-patient care. Call to confirm current availability.",
  },
  {
    q: "Can I get admitted directly?",
    a: "Please confirm first. Assessment may be needed.",
  },
  {
    q: "Can an attendant stay?",
    a: "Ask the hospital before travelling.",
  },
  {
    q: "Are meals provided?",
    a: "Confirm meal arrangements and charges by phone.",
  },
  {
    q: "How long is the stay?",
    a: "It depends on assessment and the planned programme.",
  },
  {
    q: "Are emergencies admitted?",
    a: "Emergencies should go to an equipped emergency hospital.",
  },
  {
    q: "Is the hospital in Haldwani?",
    a: "No. It is in Moradabad district.",
  },
  {
    q: "How do I enquire?",
    a: "Call or WhatsApp 8126364606.",
  },
];

const bookingPoints = [
  "A safe stay begins with honest information and clear answers. Share your reports, confirm every arrangement and keep your local care team informed before choosing indoor Ayurvedic care.",
  "Call or WhatsApp 8126364606 to ask about admission. This content is general information and does not replace personal medical advice or emergency treatment.",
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

export default function AyurvedicHospitalIndoorAdmissionHaldwani() {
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
                Enquire Before You Travel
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