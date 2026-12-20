import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title:
    "Online Ayurvedic Doctor Consultation for Haldwani: How to Enquire With Balprada",
  points: [
    "Online consultation can save a long journey for some Haldwani patients, particularly when the purpose is to understand next steps or discuss progress. It is helpful only when it is suitable, properly arranged and followed safely.",
    "Balprada Ayurvedic Hospital and Research Center, located in Moradabad district, accepts appointment enquiries through its website, phone and WhatsApp. Please ask whether a remote consultation is currently available for your concern before expecting one.",
    "Booking by WhatsApp is not the same as consulting by WhatsApp. This guide explains how to enquire, what to prepare, what online care cannot do and when a visit in person is the better choice.",
  ],
};

const sections = [
  {
    title: "What Online Consultation Means",
    subs: [
      {
        title: "Phone, Video and Message",
        points: [
          "A remote consultation may take place through a voice call, video call or written messages. Ask which method is offered, how long it is expected to take, what it costs and whether an appointment time will be fixed.",
          "Video can help show visible concerns and confirm who is speaking, while a phone call may work better where the internet is weak. Written messages are useful for records but can miss important details.",
        ],
      },
      {
        title: "How It Differs From a Hospital Visit",
        points: [
          "A physical visit allows direct examination, pulse assessment, on site testing and a clearer view of general strength. A screen or phone cannot provide the same information, so some decisions may have to wait.",
          "You may be asked to travel or get tests locally before advice or medicine is given. This is a sign of caution and not a failure of the online process.",
        ],
      },
    ],
  },
  {
    title: "Who May Find It Useful",
    subs: [
      {
        title: "Suitable Situations",
        points: [
          "Remote discussion may suit stable follow up, review of recent reports, questions about diet and routine or help in deciding whether a visit is necessary. Suitability is always judged according to the individual condition.",
          "Families from Kumaon areas with limited transport, older relatives or work duties may find an initial enquiry useful. It can prevent a trip for a service that is not available or appropriate.",
        ],
      },
      {
        title: "Situations Needing In-Person Care",
        points: [
          "Chest pain, severe breathlessness, stroke signs, heavy bleeding, fits, unconsciousness or major injury need emergency care in Haldwani immediately. Do not send messages and wait for a reply during an emergency.",
          "Reduced urine, rapidly increasing swelling, severe abdominal pain, high fever with confusion, black stool or repeated vomiting also require prompt examination. Online Ayurvedic guidance should not delay this care.",
          "New or unexplained lumps, weight loss, bleeding or persistent jaundice need proper investigation. A description over the phone cannot establish the cause or rule out a serious condition.",
        ],
      },
    ],
  },
  {
    title: "How to Make an Online Enquiry",
    subs: [
      {
        title: "Step One: Contact the Hospital",
        points: [
          "Call or WhatsApp 8126364606. Say that you are in Haldwani, ask whether online consultation is available and give the patient name, age, main concern and preferred time in a short, clear message.",
          "You can also use the appointment page on balpradaindia.com or email balpradaindia@gmail.com. A submitted form is a request, so wait for confirmation before treating the time as fixed.",
        ],
      },
      {
        title: "Step Two: Confirm the Details",
        points: [
          "Ask about the mode of consultation, fee, payment method, reports needed, expected response time and how any prescription will be shared. Confirm whether follow up questions are included or charged separately.",
          "Check cancellation expectations too. The website terms ask for appointment cancellation or rescheduling requests at least 24 hours in advance, and appointments may sometimes be rescheduled by the hospital.",
        ],
      },
      {
        title: "Step Three: Verify Identity",
        points: [
          "Telemedicine guidelines issued in 2020 for Ayurveda practitioners say consultations should not be anonymous. The practitioner should be registered, share name, qualification and registration details, and confirm the identity and age of the patient.",
          "Use only the numbers listed on the official website. Do not share reports or pay money to an unknown account suggested through comments, forwarded messages or an unexpected call claiming to represent the hospital.",
        ],
      },
    ],
  },
  {
    title: "Preparing for the Consultation",
    subs: [
      {
        title: "Collect Reports",
        points: [
          "Keep recent blood and urine tests, scans, discharge summaries and prescriptions ready. Take clear, complete photographs in good light, including the patient name, date, units and reference ranges printed on each page.",
          "Arrange files from oldest to newest and avoid sending cropped pieces. If a report is long, a single PDF is easier to review than many unclear pictures arriving in random order.",
        ],
      },
      {
        title: "List Medicines",
        points: [
          "Write the name, strength and timing of every tablet, injection, supplement and herbal product. Include pain relief taken occasionally, because it may matter for kidney, liver, stomach and blood pressure concerns.",
        ],
      },
      {
        title: "Record Symptoms and Readings",
        points: [
          "Note when symptoms started, what changes them and how often they occur. Add recent weight, temperature, sugar or blood pressure readings where you can measure them correctly at home.",
        ],
      },
      {
        title: "Prepare Your Space",
        points: [
          "Choose a quiet, well lit and private room, charge the phone and test the connection. The patient should be present and able to speak, with a family member helping only where needed.",
        ],
      },
    ],
  },
  {
    title: "During the Consultation",
    subs: [
      {
        title: "Share Honestly",
        points: [
          "Describe the main concern first and mention allergies, pregnancy, breastfeeding, surgery, long illnesses and tobacco or alcohol use. Leaving out details may lead to unsuitable advice that appears reasonable on incomplete information.",
          "A child should be accompanied by an adult. Caregivers speaking for a dependent person should explain their relationship and ensure that the patient has agreed, wherever the patient is able to decide.",
        ],
      },
      {
        title: "Ask Clear Questions",
        points: [
          "Ask what can and cannot be judged remotely, which tests are needed, what warning signs to watch and when to visit. Repeat the instructions back in your own words to check understanding.",
          "Request written advice with medicine names, dose, timing, duration and review date. Do not depend only on memory or on a relative passing the message from one phone call.",
        ],
      },
    ],
  },
  {
    title: "Medicines After an Online Consultation",
    subs: [
      {
        title: "Prescription and Supply",
        points: [
          "Advice may or may not include medicines, depending on the information available. Do not insist on a prescription if more examination or testing is considered necessary for safety.",
          "The website terms mention delivery of Ayurvedic products and organic food orders, with timelines varying by location. Ask whether your advised medicines can be sent to Haldwani, along with charges and expected time.",
        ],
      },
      {
        title: "Safe Use",
        points: [
          "Check the package, label and quantity on arrival. Keep medicines away from children and do not start if the name differs from your written advice or the seal appears damaged.",
          "Stop and seek care for rash, swelling, breathing difficulty, persistent vomiting, yellow eyes or reduced urine. Keep the packaging so that anyone treating you can see what was taken.",
        ],
      },
    ],
  },
  {
    title: "Concerns You May Enquire About",
    subs: [
      {
        title: "Kidney and Liver",
        points: [
          "You may ask about kidney function concerns, stones, swelling, fatty liver or jaundice. Reports are essential, and dialysis or specialist treatment must continue without interruption while any Ayurvedic support is discussed.",
        ],
      },
      {
        title: "Diabetes, Thyroid and Blood Pressure",
        points: [
          "Diet, sleep, activity and report review can be discussed. Do not alter insulin, thyroid or pressure medicines on the basis of an online conversation without agreement from the prescribing specialist.",
        ],
      },
      {
        title: "Women Wellness and Cancer Support",
        points: [
          "Menstrual, hormonal and weakness concerns can be raised privately. Cancer supportive enquiries should include full treatment records, and Ayurvedic preparations should be cleared with the oncology team before use.",
        ],
      },
    ],
  },
  {
    title: "Following Up From Home",
    subs: [
      {
        title: "Keep a Daily Note",
        points: [
          "Record medicine timing, appetite, sleep, bowel habit, symptoms and relevant readings in one notebook. A steady record makes remote discussion far more useful than a general statement that things feel slightly better or worse.",
          "Mark missed doses and any new medicine started by a local provider. This information helps separate the effect of one change from another and avoids unsafe combinations during the following weeks.",
        ],
      },
      {
        title: "Repeat Tests Locally",
        points: [
          "Ask which tests should be repeated and when, then use a reliable laboratory in Haldwani. Share complete reports with units and dates, and compare them with earlier values instead of looking at one number alone.",
          "Show new reports to your local specialist as well. A value that has moved in the wrong direction may need action sooner than the next planned Ayurvedic follow up.",
        ],
      },
      {
        title: "Know When to Change the Method",
        points: [
          "If symptoms are not settling, new problems appear or instructions remain unclear, ask whether an in-person review is needed. Continuing remote messages for months without examination may delay recognition of an important change.",
        ],
      },
    ],
  },
  {
    title: "Privacy of Your Information",
    points: [
      "The website privacy policy says patient records are kept confidential, with access limited to authorised staff involved in care. It does not explain separately how WhatsApp messages are stored or retained.",
      "Send only what is needed, double check the number, and ask before anyone records a call. Remove sensitive files from shared family phones if other people can open them.",
    ],
  },
  {
    title: "Common Difficulties and Simple Solutions",
    subs: [
      {
        title: "Weak Network",
        points: [
          "Keep a phone number ready for an audio call if video stops, and send files before the scheduled time. Confirm any dose or food instruction that was unclear because the connection broke during the conversation.",
        ],
      },
      {
        title: "Many Family Members Speaking",
        points: [
          "Let the patient explain symptoms first, then ask one relative to add dates, reports or concerns. Several voices speaking together can hide important details and leave the family with different versions of the advice.",
        ],
      },
      {
        title: "Language and Reading Needs",
        points: [
          "Say at the start if Hindi or another language is more comfortable. Ask for instructions that the person giving medicines can read, and request a verbal explanation again where written terms are difficult.",
        ],
      },
      {
        title: "Missed Calls",
        points: [
          "Save the official number and keep the phone available around the agreed time. If you miss the call, send one clear message with the patient name and wait for a new time instead of calling repeatedly.",
        ],
      },
    ],
  },
  {
    title: "When to Plan a Visit",
    subs: [
      {
        title: "Main Branch",
        points: [
          "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Consultation daily from 10:00 AM to 2:00 PM.",
        ],
      },
      {
        title: "Moradabad Branch",
        points: [
          "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad 244001. Sunday availability. Call 9410447000 before visiting.",
        ],
      },
      {
        title: "Travel",
        points: [
          "Moradabad is about 105 to 120 kilometres by road from Haldwani. Free OPD consultation on the 15th of every month is for planned visits, so do not assume it applies to online enquiries.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Is online consultation guaranteed?",
    a: "No. Ask whether it is available for your concern.",
  },
  {
    q: "Which number should I use?",
    a: "Call or WhatsApp 8126364606.",
  },
  {
    q: "Is it free on the 15th?",
    a: "Confirm by phone. Do not assume so.",
  },
  {
    q: "Can medicines be sent to Haldwani?",
    a: "Ask about availability, charges and delivery time.",
  },
  {
    q: "Do I need reports?",
    a: "Yes. Keep recent reports and prescriptions ready.",
  },
  {
    q: "Can it handle emergencies?",
    a: "No. Go to an emergency hospital.",
  },
  {
    q: "Can I stop current medicines?",
    a: "Not without advice from your prescribing specialist.",
  },
  {
    q: "Is a visit ever necessary?",
    a: "Yes, when examination or testing is needed.",
  },
];

const bookingPoints = [
  "Send your main concern, confirm whether remote consultation is possible and prepare your records. Choose an in-person visit or local care whenever your symptoms or the advice you receive call for it.",
  "Call or WhatsApp 8126364606 to enquire. This content is general information and does not replace personal medical advice or emergency treatment.",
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

export default function OnlineAyurvedicDoctorConsultationHaldwani() {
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
                Start With a Simple Enquiry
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