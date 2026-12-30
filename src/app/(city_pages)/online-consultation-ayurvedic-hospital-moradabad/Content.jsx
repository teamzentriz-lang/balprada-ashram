import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Many patients want to understand the next step before travelling, especially when they live in a village, care for elderly parents or cannot easily leave work and family duties.",
  "Those searching for online consultation with an Ayurvedic hospital in Moradabad can begin by contacting Balprada through phone or WhatsApp and using the website appointment form.",
  "This first contact helps with enquiries and visit planning, but it should not be understood as a complete medical examination, a confirmed video consultation or a final treatment plan.",
  "Balprada Ayurvedic Hospital and Research Center offers planned consultation, herbal medicines, diet guidance, supportive facilities and pathology support through its Bilari and Moradabad branches.",
];

const emailPoint = (
  <>
    Non urgent questions may also be sent to{" "}
    <a
      href="mailto:balpradaindia@gmail.com"
      className="text-blue-900 hover:underline"
    >
      balpradaindia@gmail.com
    </a>
    , with a clear subject line and a phone number on which you can be reached.
  </>
);

const sections = [
  {
    title: "Ways to Connect With Balprada",
    groups: [
      {
        sub: "Phone and WhatsApp",
        points: [
          "For the main branch in Tehsil Bilari, call or send a WhatsApp message to 8126364606 and briefly mention your name, town and main health concern.",
          "For the New Moradabad branch, call 9410447000 and confirm the day and timing before leaving home, particularly if you wish to visit on a Sunday.",
          "A short and clear message is easier to answer than many voice notes, so write the problem, its duration and what kind of help you are seeking.",
        ],
      },
      {
        sub: "Website Appointment Form",
        points: [
          "The appointment form lets you choose a preferred branch and a health concern, including kidney, liver, cancer support, heart, diabetes and thyroid or women health.",
          "After submitting the form, it is sensible to call or message as well, so that your contact details and visit plan are clearly understood.",
          "Do not treat a submitted form as a confirmed appointment until the hospital team has responded with the date, time and branch.",
        ],
      },
      {
        sub: "Email Enquiry",
        points: [
          emailPoint,
          "Email and messages may not be read immediately, so they should never be used to report sudden symptoms or a worsening medical condition.",
        ],
      },
    ],
  },
  {
    title: "Information to Keep Ready",
    groups: [
      {
        sub: "Basic Health Details",
        points: [
          "Keep the patient age, current weight if known, main symptoms, date of onset and factors that make the complaint better or worse ready before calling.",
          "Mention diabetes, blood pressure, kidney, liver or heart disease, past surgery, allergies and any recent hospital admission without leaving out important details.",
          "Tell the team if the patient is pregnant, may be pregnant or is breastfeeding, because this affects which medicines and therapies can be considered.",
        ],
      },
      {
        sub: "Reports and Prescriptions",
        points: [
          "Arrange recent blood tests, urine reports, scans, discharge summaries and prescriptions by date, so that changes in the condition can be followed easily.",
          "Photograph each page in good light with the patient name, date, values and units clearly visible, and share only the records that are requested.",
          "List every current medicine, supplement and herbal product, including dose and timing, especially tablets purchased from a chemist without a written prescription.",
        ],
      },
      {
        sub: "Questions to Ask",
        points: [
          "Ask whether your concern can be discussed remotely at the first stage or whether an in person assessment is needed before any advice.",
          "Confirm consultation charges, medicine costs, test requirements, branch, timing and whether another family member should accompany the patient.",
          "Ask how follow up is handled and do not assume that video calls, online payment or courier delivery of medicines are available.",
        ],
      },
    ],
  },
  {
    title: "Why an In Person Visit Still Matters",
    groups: [
      {
        sub: "Physical Assessment",
        points: [
          "Blood pressure, swelling, tenderness, breathing, movement, skin changes and general strength often need direct assessment and cannot be judged reliably from a message.",
          "Ayurvedic assessment may also consider constitution, digestion, tongue and pulse, along with a detailed discussion of sleep, routine, stress and food habits.",
          "A visit allows old reports and medicines to be reviewed together, which reduces confusion when a patient has been treated at several places.",
        ],
      },
      {
        sub: "Safe Treatment Decisions",
        points: [
          "Symptoms such as weakness, pain or acidity have many causes, so examination or testing may be required before a suitable plan can be chosen.",
          "Avoid taking medicines based only on another patient experience, a forwarded message or a short description that does not include existing illnesses.",
        ],
      },
    ],
  },
  {
    title: "OPD Timings and Branches",
    groups: [
      {
        sub: "Main Branch in Bilari",
        points: [
          "The address is Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415, with contact number 8126364606.",
          "Consultation runs daily from 10:00 AM to 2:00 PM, and calling in advance helps you avoid an unnecessary journey when plans change.",
        ],
      },
      {
        sub: "Moradabad Branch",
        points: [
          "The address is F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, with contact number 9410447000 for visit enquiries.",
          "A vaidya is available on Sundays, and patients should phone before coming to confirm availability, timing and suitability for their concern.",
        ],
      },
      {
        sub: "Free OPD Day",
        points: [
          "A free OPD consultation is offered on the 15th of every month, which may be useful for first time visitors and families watching their budget.",
          "Confirm the branch and arrangement in advance, and ask separately about medicines, pathology tests and therapies, which should not be assumed free.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns You Can Enquire About",
    groups: [
      {
        sub: "Kidney, Liver and Metabolic Health",
        points: [
          "Patients may enquire about kidney failure support, kidney stones, swelling, fatty liver, jaundice and weak digestion, while sharing relevant reports and current treatment.",
          "Diabetes, thyroid imbalance, blood pressure and obesity need regular test monitoring, and prescribed medicines should continue unless the prescriber changes them.",
        ],
      },
      {
        sub: "Women Wellness and Cancer Support",
        points: [
          "Women can enquire about menstrual health, hormonal balance, weakness and maternal wellbeing, and may request information about privacy before sharing sensitive details.",
          "Cancer supportive care focuses on strength, diet and stress, and it must not delay surgery, chemotherapy, radiotherapy or regular oncology follow up.",
        ],
      },
    ],
  },
  {
    title: "What Happens After You Contact Us",
    groups: [
      {
        sub: "Planning the Visit",
        points: [
          "Once your enquiry is answered, note the agreed branch, date and time, and save the contact number in case you are delayed or need to reschedule.",
          "Carry original reports and medicine containers where possible, since labels and complete documents provide more reliable information than memory or cropped photographs.",
          "Arrive a little early, especially with elderly patients, and mention walking difficulty or other support needs while arranging the appointment.",
        ],
      },
      {
        sub: "Following the Plan",
        points: [
          "After consultation, make sure you understand every medicine, its dose, timing, food advice, duration and the symptoms that should prompt stopping and seeking help.",
          "Note your progress in a simple diary and attend follow up as advised, because a plan may need changes when symptoms or test values change.",
          "No remote or in person consultation can guarantee a cure, and long standing conditions may improve slowly or need continued specialist care.",
        ],
      },
    ],
  },
  {
    title: "Protecting Your Health Information",
    groups: [
      {
        sub: "Sharing Records Carefully",
        points: [
          "Verify the phone number against the official website before sending medical records, and be cautious of unknown callers who claim to represent the hospital.",
          "Never share bank passwords, one time passwords or card PINs, and keep receipts whenever you make a payment for consultation, medicines or tests.",
          "Read the website privacy policy before submitting details, and ask who will view your reports if you have concerns about confidentiality.",
        ],
      },
    ],
  },
  {
    title: "When Not to Wait for a Reply",
    groups: [
      {
        sub: "Emergency Warning Signs",
        points: [
          "Chest pain, severe breathlessness, fainting, seizure, confusion, sudden weakness of the face or limbs and slurred speech require immediate emergency care.",
          "Heavy bleeding, vomiting blood, black stools, severe abdominal pain, serious injury or very low urine output must not be managed through phone messages.",
          "In India, call 112 for emergency assistance or 108 for an ambulance where available, and go to the nearest properly equipped hospital.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Is video consultation available?",
    a: "It is not listed on the website. Please contact the hospital to ask.",
  },
  {
    q: "Can I send reports on WhatsApp?",
    a: "Message first and confirm before sharing records.",
  },
  {
    q: "Can medicines be delivered by courier?",
    a: "Delivery is not mentioned. Confirm directly with the hospital.",
  },
  {
    q: "Is the first phone enquiry free?",
    a: "Charges for remote guidance are not listed. Please ask.",
  },
  {
    q: "Can a family member contact on my behalf?",
    a: "Yes, they can enquire. A patient assessment may still be required.",
  },
  {
    q: "When is the free OPD?",
    a: "It is on the 15th of every month.",
  },
  {
    q: "What are the consultation hours?",
    a: "They are 10:00 AM to 2:00 PM. Call to confirm the branch.",
  },
  {
    q: "How can I book a visit?",
    a: "Use the appointment page, or call 8126364606 or 9410447000.",
  },
];

export default function BalpradaOnlineConsultationAyurvedicHospital() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Online Consultation Ayurvedic Hospital in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Start Your Enquiry From Home
              </h2>

              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                {introPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>

                <div className="space-y-8 text-gray-700">
                  {section.groups.map((group) => (
                    <div key={group.sub}>
                      <h3 className="mb-3 font-semibold text-gray-900">
                        {group.sub}
                      </h3>
                      <ul className="list-disc space-y-3 pl-5">
                        {group.points.map((point) => (
                          <li
                            key={
                              typeof point === "string" ? point : "email-point"
                            }
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}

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
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-black" />
                  <div>
                    <p className="font-semibold">Moradabad Branch</p>
                    <p className="text-black">
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001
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