import React from "react";
import Container from "../components/layout/Container";
import SectionTitle from "../components/ui/SectionTitle";

const About: React.FC = () => {
  return (
    <div className="py-8 sm:py-12">
      <Container>
        <SectionTitle
          title="عن Dr. Jumbo Bag"
          subtitle="قصة الخبرة والالتزام في صناعة الحقائب المنسوجة."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8 animate-fade-in-up">
            <div className="prose prose-lg text-gray-600 leading-relaxed font-light">
              <p>
                نحن في <strong>Dr. Jumbo Bag</strong> نعتبر أنفسنا شركاء في
                التنمية الصناعية والزراعية في مصر. منذ انطلاقتنا من مدينة العاشر
                من رمضان، وضعنا نصب أعيننا هدفاً واحداً: تقديم حلول تعبئة قماشية
                منسوجة تفوق التوقعات.
              </p>
              <p>
                نحن متخصصون حصرياً في إنتاج وتوريد الأجولة المنسوجة (Woven
                Fabric Bags). هذا التخصص الدقيق سمح لنا بالتركيز على كل تفصيلة
                في جودة النسيج، قوة الحلقات، ودقة الحياكة لضمان سلامة محتويات
                أجولتنا مهما كان وزنها.
              </p>
              <p>
                منتجاتنا تشمل الجمبو باج (Jumbo Bag)، السلينج باج (Sling Bag)،
                والشكائر المنسوجة المخصصة. نعتمد في تصنيعنا على أجود خامات
                البولي بروبيلين المنسوج المطابق للمواصفات القياسية.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:border-[#145D31]/30 transition-all group">
                <div className="w-12 h-12 bg-[#145D31]/10 rounded-xl flex items-center justify-center mb-6 text-[#145D31]">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-[#145D31] mb-4">
                  رؤيتنا
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  بناء علاقة تعاون مستدامة قائمة على الثقة المطلقة والجودة التي
                  لا تقبل المساومة مع كافة المحطات والمنشآت الزراعية والصناعية.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:border-[#145D31]/30 transition-all group">
                <div className="w-12 h-12 bg-[#145D31]/10 rounded-xl flex items-center justify-center mb-6 text-[#145D31]">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-[#145D31] mb-4">
                  رسالتنا
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  توفير حلول تعبئة قماشية منسوجة آمنة، متينة، واقتصادية، تساهم
                  في دعم القطاع الزراعي والصناعي الوطني وتعزز من قدرة عملائنا
                  التنافسية.
                </p>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in-up delay-200">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10 border-8 border-white bg-white">
              <img
                src={`${import.meta.env.BASE_URL}images/about.webp`}
                alt="Industrial Woven Production"
                className="w-full h-full object-cover aspect-[4/5] opacity-90"
              />
              <div className="absolute inset-0 bg-[#145D31]/5"></div>
            </div>
            {/* Decorative element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#145D31]/10 rounded-full -z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-60 h-60 border-2 border-[#145D31]/10 rounded-[3rem] -z-0"></div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mt-32">
          <SectionTitle title="قيمنا الجوهرية" centered />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                title: "الجودة الفائقة",
                desc: "نحرص دائماً على أن تكون منتجاتنا المنسوجة ذات جودة تلبي احتياجاتكم العملية.",
              },
              {
                title: "الالتزام التام",
                desc: "نلتزم بالمعايير العالمية في التصنيع لضمان حلول آمنة وفعّالة.",
              },
              {
                title: "الثقة المتبادلة",
                desc: "نتطلع إلى بناء علاقة تعاون قائمة على الثقة والشفافية مع شركائنا.",
              },
              {
                title: "التنافسية العادلة",
                desc: "نقدم أسعاراً تمنح عملائنا أفضل قيمة مقابل استثماراتهم.",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="text-center p-8 bg-gray-50 rounded-3xl border border-transparent hover:border-[#145D31]/20 hover:bg-white transition-all animate-fade-in-up"
              >
                <div className="text-4xl font-black text-[#145D31]/20 mb-4 font-mono">
                  0{idx + 1}
                </div>
                <h4 className="text-lg font-bold mb-3 text-slate-900">
                  {value.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default About;
