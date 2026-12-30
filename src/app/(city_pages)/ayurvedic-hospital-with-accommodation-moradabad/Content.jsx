import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Patients travelling from distant villages or other districts often prefer to stay near the place of care, especially when therapies, diet changes and repeated reviews are being considered together.",
  "Those searching for an Ayurvedic hospital with accommodation in Moradabad should know exactly what is available, including the room, food, nursing support, attendant rules and expected daily charges.",
  "Balprada Ayurvedic Hospital and Research Center offers consultation, herbal medicines, diet guidance, supportive therapies and pathology support, with its main ashram and clinic in Tehsil Bilari.",
  "The website describes ashram-based healing, but patients should confirm directly whether a stay or admission can be arranged for their condition before they travel.",
];

const sections = [
  {
    title: "About the Balprada Ashram Setting",
    groups: [
      {
        sub: "Main Branch in Bilari",
        points: [
          "The main branch is at Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415, away from the busy city centre.",
          "A quieter rural setting may help patients follow regular meals, rest and relaxation, although comfort preferences and travel needs differ from one family to another.",
          "The ashram and clinic are open seven days a week, while the listed consultation hours are 10:00 AM to 2:00 PM, which should not be read as overnight care.",
        ],
      },
      {
        sub: "Moradabad Branch",
        points: [
          "The city branch is located at F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, and is useful for local consultation planning.",
          "A vaidya is available there on Sundays, and visitors should call 9410447000 first to confirm the timing and the purpose of their visit.",
          "Stay related questions should be asked clearly, because a consultation at the city branch does not mean that accommodation is provided at that location.",
        ],
      },
    ],
  },
  {
    title: "What to Confirm Before You Travel",
    groups: [
      {
        sub: "Room and Stay Arrangements",
        points: [
          "Ask whether accommodation is currently available, whether it is a private room or shared space and whether advance booking or medical assessment is required.",
          "Check bathroom access, clean bedding, drinking water, electricity backup, heating or cooling and security, as these practical points affect comfort and rest.",
          "Confirm arrival and departure timing, the expected length of stay, identity documents needed and what happens if the patient must leave early.",
        ],
      },
      {
        sub: "Food and Attendant Support",
        points: [
          "Ask whether meals are provided, at what times they are served and how diets are adjusted for diabetes, kidney disease, allergies or swallowing difficulty.",
          "Find out whether one family attendant can stay, where that person will sleep and eat, and whether separate charges or visiting hour rules apply.",
          "Patients who need help with walking, bathing, toileting or medicines should explain this beforehand and not assume that nursing assistance will be available.",
        ],
      },
      {
        sub: "Charges and Payment",
        points: [
          "Request an estimate that separates room rent, food, consultation, medicines, Panchakarma sittings, laboratory tests and attendant costs.",
          "Ask how deposits, unused days and cancellations are handled, and keep written receipts for every payment made during the period of care.",
        ],
      },
    ],
  },
  {
    title: "Who May Consider Residential Care",
    groups: [
      {
        sub: "Possible Situations",
        points: [
          "A stay may be worth discussing for stable patients who live far away and have been advised several therapy sittings over consecutive days.",
          "People who find it difficult to organise meals, sleep and routine at home may benefit from a more structured environment, if suitable arrangements exist.",
          "Elderly patients or those with joint and back complaints may find daily travel tiring, but their safety and support needs must be assessed first.",
        ],
      },
      {
        sub: "When Home Based Follow Up May Be Better",
        points: [
          "Many mild or long standing concerns can be managed through OPD consultation, medicines and routine changes without the expense of staying away from home.",
          "Patients with work, childcare or caregiving duties may prefer scheduled visits, provided that their condition is stable and follow up instructions are clear.",
        ],
      },
      {
        sub: "When an Ashram Stay Is Not Suitable",
        points: [
          "Chest pain, severe breathlessness, fainting, seizures, stroke signs, heavy bleeding or serious injury need an emergency hospital and not a residential wellness arrangement.",
          "Very low urine output, worsening swelling, deep jaundice, confusion or vomiting blood require immediate medical assessment, and waiting for therapy can be dangerous.",
          "People who need dialysis, oxygen, intensive monitoring or regular injections should confirm that these needs are met by an appropriately equipped medical facility.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns Supported",
    groups: [
      {
        sub: "Kidney and Liver Care",
        points: [
          "Kidney and urinary care includes kidney failure support, stones and swelling, with diet, fluids, medicines and reports considered according to the individual condition.",
          "Liver and digestive care covers fatty liver, jaundice and weak digestion, while serious liver disease must remain under close specialist supervision.",
        ],
      },
      {
        sub: "Joints, Spine and Lifestyle Concerns",
        points: [
          "Patients with joint pain or slip disc complaints may ask about supportive care, after suitable examination and review of scans where these are available.",
          "Diabetes, thyroid imbalance, blood pressure and obesity need regular monitoring, along with realistic advice about food, activity, sleep and stress.",
        ],
      },
      {
        sub: "Cancer Support and Women Wellness",
        points: [
          "Cancer supportive care focuses on strength, diet and stress, and it should not delay or replace surgery, chemotherapy, radiotherapy or oncology review.",
          "Women wellness care addresses menstrual health, hormonal balance and weakness, with special caution during pregnancy, breastfeeding or heavy bleeding.",
        ],
      },
    ],
  },
  {
    title: "Care and Therapies Available",
    groups: [
      {
        sub: "Consultation and Herbal Medicines",
        points: [
          "The first consultation reviews the main complaint, past illnesses, digestion, sleep, routine, current treatment and reports before a plan is suggested.",
          "Balprada prepares Ayurvedic medicines in its own pharmacy, and patients should understand the dose, timing, food advice and duration of every product.",
          "Existing prescriptions such as insulin, blood pressure tablets or heart medicines should never be stopped suddenly during a stay or afterwards.",
        ],
      },
      {
        sub: "Panchakarma and Supportive Facilities",
        points: [
          "Panchakarma, yoga, naturopathy, meditation and physiotherapy are listed facilities, and only those suited to the person should be included in the plan.",
          "Food, rest and daily routine guidance form part of Panchakarma care, because preparation and recovery matter as much as the procedure itself.",
          "Purification therapies require caution in pregnancy, weakness, kidney disease, heart disease and recent surgery, so share your full medical history honestly.",
        ],
      },
      {
        sub: "Pathology Support",
        points: [
          "The pathology lab supports blood, urine and other diagnostic testing, which may help record a starting point and follow changes over time.",
          "Ask which tests are done on site, when samples are collected and whether any investigation must be completed at another centre.",
        ],
      },
    ],
  },
  {
    title: "A Typical Care Journey",
    groups: [
      {
        sub: "Before and During Your Visit",
        points: [
          "Begin with a phone call describing the condition, age, mobility and present treatment, so the team can tell you whether visiting is appropriate.",
          "Attend the consultation with reports and medicines, and discuss the aim of care, proposed therapies, likely duration and all expected expenses.",
          "If a stay is offered, understand the daily schedule, meal plan, emergency arrangement and the person to contact if symptoms change.",
        ],
      },
      {
        sub: "After Returning Home",
        points: [
          "Keep written instructions for medicines, diet and activity, and arrange a follow up date before leaving so that progress can be reviewed.",
          "Report rash, swelling, yellow eyes, persistent vomiting, breathing difficulty or unusual weakness promptly, and do not continue a suspected product.",
          "Some concerns improve gradually over weeks or months, while others may not reverse, and no stay or therapy can guarantee a cure.",
        ],
      },
    ],
  },
  {
    title: "What to Pack for an Approved Stay",
    groups: [
      {
        sub: "Medical Items",
        points: [
          "Carry old prescriptions, recent blood reports, scans, discharge summaries, allergy details and enough of your current medicines for the whole period.",
          "Bring required devices such as spectacles, hearing aid, walking stick, glucose meter or blood pressure monitor, each labelled with the patient name.",
        ],
      },
      {
        sub: "Personal Items",
        points: [
          "Pack comfortable cotton clothes, warm layers according to season, towels, toiletries, slippers, a phone charger and basic personal hygiene supplies.",
          "Avoid carrying large amounts of cash or valuables, and do not bring tobacco, alcohol or outside remedies without discussing the rules.",
        ],
      },
    ],
  },
  {
    title: "Why Patients Consider Balprada",
    groups: [
      {
        sub: "Points of Interest",
        points: [
          "Consultation, in house medicines, supportive facilities and pathology services can reduce the need to visit many separate places for planned care.",
          "A free OPD on the 15th of every month offers an opportunity for first discussion, although stay, food, tests and medicines may carry charges.",
          "Families can visit and ask questions before committing, which is a sensible way to judge cleanliness, facilities, access and suitability.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada provide accommodation?",
    a: "Please call to confirm. Details of rooms and admission are not listed on the website.",
  },
  {
    q: "What are the stay charges?",
    a: "No rates are published. Ask for a written estimate.",
  },
  {
    q: "Can a family member stay with the patient?",
    a: "Confirm attendant rules before travelling.",
  },
  {
    q: "Is food included?",
    a: "Ask directly, and mention any medical diet restrictions.",
  },
  {
    q: "Is emergency care available at night?",
    a: "No round the clock service is listed. Use an emergency hospital.",
  },
  {
    q: "Is Panchakarma available?",
    a: "It is listed among the facilities. Suitability is decided after assessment.",
  },
  {
    q: "When is the free OPD?",
    a: "It is held on the 15th of every month.",
  },
  {
    q: "How can I enquire about a stay?",
    a: "Call 8126364606 for the main branch or 9410447000 for the Moradabad branch.",
  },
];

export default function BalpradaAyurvedicHospitalWithAccommodation() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Hospital with Accommodation in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Planning a Stay for Ayurvedic Care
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
                          <li key={point}>{point}</li>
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