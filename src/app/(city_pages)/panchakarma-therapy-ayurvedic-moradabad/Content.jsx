import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Panchakarma is a group of traditional Ayurvedic procedures that is planned in stages, and it is much more than a relaxing oil massage or a quick weekend cleansing package.",
  "People searching for panchakarma therapy ayurvedic in Moradabad should first understand what happens, who may need caution and how preparation and aftercare affect the whole experience.",
  "Balprada Ayurvedic Hospital and Research Center lists Panchakarma among its facilities, with frequency and suitability decided after individual assessment and coordinated with the wider treatment plan.",
  "Panchakarma is not a guaranteed cure, scientific evidence for many uses remains limited, and it should never delay urgent medical treatment or stop necessary medicines.",
];

const sections = [
  {
    title: "The Ayurvedic Idea Behind Panchakarma",
    groups: [
      {
        sub: "Balance, Digestion and Ama",
        points: [
          "Ayurveda describes health as a balance among Vata, Pitta and Kapha, supported by good digestion and the regular removal of waste from the body.",
          "When digestion is weak, Ayurveda says that Ama, understood as poorly processed material, may build up and contribute to heaviness, dullness and discomfort.",
          "These are traditional concepts used to plan care, and they should not be read as the same thing as toxins measured in a modern laboratory.",
        ],
      },
      {
        sub: "Personalised Selection",
        points: [
          "Two people with a similar complaint may receive different advice, because age, strength, body constitution, season, digestion and existing illnesses are all considered.",
          "A therapy is chosen for a clear purpose, and not every person needs all five procedures or even any purification procedure at all.",
        ],
      },
    ],
  },
  {
    title: "Three Stages of Panchakarma",
    groups: [
      {
        sub: "Preparation",
        points: [
          "Preparation is called Purvakarma and commonly includes Snehana, which uses oil or ghee, and Swedana, which applies carefully controlled warmth or steam.",
          "Internal ghee or oil may affect digestion, cholesterol, diabetes or gall bladder complaints, so these conditions must be shared before anything is taken.",
          "Steam may be unsafe for some people with pregnancy, fever, dehydration, heart disease or poor heat sensation, and should always be supervised.",
        ],
      },
      {
        sub: "Main Procedures",
        points: [
          "The main stage is selected after assessment and may involve one or more procedures, performed with attention to strength, comfort and response.",
          "Patients should report dizziness, pain, repeated vomiting, breathlessness or unusual weakness immediately instead of treating every discomfort as a cleansing sign.",
        ],
      },
      {
        sub: "Aftercare",
        points: [
          "Paschat Karma is the recovery stage, where food is reintroduced gradually and adequate rest helps the body return to its normal routine.",
          "Heavy meals, alcohol, strenuous exercise, long travel or poor sleep may make recovery uncomfortable, so plan work and family duties in advance.",
        ],
      },
    ],
  },
  {
    title: "The Five Main Therapies",
    groups: [
      {
        sub: "Vamana",
        points: [
          "Vamana is supervised therapeutic vomiting, traditionally considered for selected Kapha related imbalances after preparation and detailed screening.",
          "It is generally not suited to pregnant women, very young or elderly people, weak patients or those with certain heart conditions.",
        ],
      },
      {
        sub: "Virechana",
        points: [
          "Virechana is planned purgation, traditionally used for selected Pitta related concerns and followed by rest and a light diet.",
          "Pregnancy, severe weakness, diarrhoea, bleeding problems and some digestive conditions call for avoidance, and fluid loss needs careful attention.",
        ],
      },
      {
        sub: "Basti",
        points: [
          "Basti is a medicated enema that Ayurveda closely associates with Vata disorders, including selected complaints of dryness, constipation, stiffness or pain.",
          "Rectal bleeding, some bowel diseases, recent surgery or other serious conditions may make it unsafe, so it should never be attempted at home.",
        ],
      },
      {
        sub: "Nasya",
        points: [
          "Nasya places medicated oil or liquid in the nostrils and is traditionally considered for selected head, nose and sinus related concerns.",
          "Fever, an active cold, pregnancy or a recent heavy meal are common reasons to postpone or avoid it after professional review.",
        ],
      },
      {
        sub: "Raktamokshana",
        points: [
          "Raktamokshana is a form of bloodletting used very selectively in classical Ayurveda, and it requires strict hygiene and careful patient selection.",
          "Anaemia, bleeding disorders, blood thinning medicines and weakness can make it dangerous, so disclose these before any discussion of the procedure.",
        ],
      },
    ],
  },
  {
    title: "Supportive Ayurvedic Therapies",
    groups: [
      {
        sub: "Abhyanga and Shirodhara",
        points: [
          "Abhyanga is a warm oil massage that may support relaxation and ease stiffness, but skin infection, fever, fresh injury or clot history needs caution.",
          "Shirodhara gently pours liquid over the forehead and may support calmness and sleep, although persistent insomnia or anxiety still deserves proper assessment.",
        ],
      },
      {
        sub: "Local Applications",
        points: [
          "Localised oil, warmth or herbal applications may be considered for comfort, but they should not be placed on wounds, numb areas or hot swollen joints.",
          "Ask what each supportive therapy is meant to achieve and whether it is part of preparation or a separate service with separate charges.",
        ],
      },
    ],
  },
  {
    title: "Concerns for Which People Ask About Panchakarma",
    groups: [
      {
        sub: "Joints and Spine",
        points: [
          "People with stiffness, back pain or arthritis may enquire about supportive therapies, after checking scans and ruling out fracture, infection or serious nerve pressure.",
          "New leg weakness, numbness around the groin or loss of bladder control requires emergency care rather than massage or an enema.",
        ],
      },
      {
        sub: "Digestion, Skin and Stress",
        points: [
          "Constipation, heaviness, some skin complaints, disturbed sleep and stress are commonly discussed, with food and routine changes forming an important part of care.",
          "Black stools, weight loss, severe allergy, chest pain or thoughts of self harm need prompt appropriate medical help before elective therapy.",
        ],
      },
      {
        sub: "Kidney, Liver and Metabolic Disease",
        points: [
          "Kidney, liver, heart and diabetes patients need special caution, because fluid shifts, herbal ingredients, fasting or purging can worsen their condition.",
          "Recent reports and specialist advice should be reviewed, and purification may be inappropriate even when the person strongly wishes to try it.",
        ],
      },
    ],
  },
  {
    title: "Assessment Before Therapy",
    groups: [
      {
        sub: "Information to Share",
        points: [
          "Mention all illnesses, operations, allergies, pregnancy or breastfeeding, menstrual concerns and any previous reaction to oil, steam, herbs or medicines.",
          "Bring prescriptions and names of blood thinners, diabetes medicines, blood pressure tablets and supplements, without stopping them on your own.",
        ],
      },
      {
        sub: "Reports and Testing",
        points: [
          "Blood, urine, kidney, liver, sugar or other tests may be advised according to your health, not as one fixed set for everyone.",
          "Balprada pathology support can assist with diagnostic testing, and abnormal results should be addressed before a procedure is planned.",
        ],
      },
    ],
  },
  {
    title: "Diet and Recovery",
    groups: [
      {
        sub: "Simple Food",
        points: [
          "Meals around therapy are usually fresh, warm and easy to digest, such as rice gruel or moong preparations, adjusted to diabetes and kidney needs.",
          "Drink fluids as advised for your condition, especially after purgation, while following restrictions already prescribed for heart or kidney disease.",
        ],
      },
      {
        sub: "Daily Routine",
        points: [
          "Rest well, protect yourself from extreme weather and return to exercise gradually rather than trying to make up for missed activity immediately.",
          "Note appetite, bowel habits, sleep, weakness and symptoms, and contact the team if recovery is not progressing as explained.",
        ],
      },
    ],
  },
  {
    title: "Questions to Ask Before You Begin",
    groups: [
      {
        sub: "Duration, Safety and Cost",
        points: [
          "Ask which therapy is proposed, why it is suitable, how many days are needed, what side effects may occur and who will monitor you.",
          "Request the expected cost of consultation, medicines, sittings, tests and any stay, and confirm cancellation and follow up arrangements in writing.",
          "Check hygiene, privacy, emergency referral plans and whether trained assistance appropriate to your needs will be available during the procedure.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada",
    groups: [
      {
        sub: "Branches and Timings",
        points: [
          "Moradabad branch: F-19, Sector-13, New Moradabad, Delhi Road, phone 9410447000, with Sunday vaidya availability after confirmation by phone.",
          "Bilari main branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, District Moradabad 244415, phone 8126364606, open daily from 10:00 AM to 2:00 PM.",
          "A free OPD consultation is offered on the 15th of every month, but therapies and medicines should not be assumed to be free.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "How many days does Panchakarma take?",
    a: "It depends on your condition and the therapies selected.",
  },
  {
    q: "Is Panchakarma painful?",
    a: "Some procedures can feel uncomfortable. Ask about expected effects and report distress.",
  },
  {
    q: "Can I do it at home?",
    a: "No. Purification procedures need proper supervision.",
  },
  {
    q: "Is it safe during pregnancy?",
    a: "Purification procedures are generally avoided during pregnancy.",
  },
  {
    q: "Will it help me lose weight?",
    a: "It is not a substitute for lasting diet and activity changes.",
  },
  {
    q: "Can I work during treatment?",
    a: "Some stages require rest. Discuss your schedule beforehand.",
  },
  {
    q: "Is admission or accommodation required?",
    a: "Confirm the need and availability with the hospital.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 9410447000 or 8126364606, or use the appointment page.",
  },
];

export default function BalpradaPanchakarmaTherapyAyurvedic() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Panchakarma Therapy Ayurvedic in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Panchakarma Care at Balprada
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
                Book a Consultation for Panchakarma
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