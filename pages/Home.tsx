import React from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import SectionTitle from "../components/ui/SectionTitle";
import VideoSection from "../components/videos/VideoSection";

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section - Focused on Woven Fabric */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 text-white pt-20">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=2000"
            alt="Woven Fabric Bags"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-black !leading-tight mb-6">
              متخصصون في <br />
              <span className="text-[#145D31]">الجمبو والسلينج باج</span> <br />
              والشكائر المنسوجة
            </h1>

            <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed font-light">
              نضع بين أيديكم خبرتنا الطويلة في مجال التعبئة والتغليف المنسوج،
              لنقدم لكم حلولاً آمنة وفعّالة تناسب مختلف الاحتياجات الزراعية
              والصناعية.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button>شاهد منتجاتنا</Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  className="price-order text-white border-white hover:bg-white"
                >
                  طلب عرض سعر
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:block animate-fade-in-up delay-200">
            <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl h-[28rem]">
              {/* Badge */}
              <div className="absolute -top-6 -right-6 z-20 bg-[#145D31] p-6 rounded-2xl shadow-xl">
                <p className="text-3xl font-black mb-1">100%</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">
                  نسيج صناعي ممتاز
                </p>
              </div>

              {/* Image Container */}
              <div className="w-full h-full rounded-2xl overflow-hidden  bg-white flex items-center justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}images/hero.jpeg`}
                  alt="Industrial Woven Bag"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Video Gallery Section - Real factory vertical videos */}
      <VideoSection />

      {/* Intro Section - From Email Content */}
      <section className="py-8 sm:py-12 bg-white relative overflow-hidden">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-20 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">
              شراكة موثوقة مع منتجاتنا عالية الجودة
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              نحن في{" "}
              <span className="text-[#145D31] font-bold">Dr. Jumbo Bag</span>{" "}
              نؤمن بالدور الحيوي للقطاع الزراعي والصناعي. لقد حرصنا دائمًا على
              أن تكون منتجاتنا المنسوجة ذات جودة عالية تلبي احتياجاتكم العملية،
              مع توفير أسعار تنافسية تمنحكم أفضل قيمة مقابل الاستثمار.
            </p>
            <div className="flex justify-center gap-12 flex-wrap">
              <div className="text-center">
                <span className="block text-4xl font-black text-[#145D31] mb-2">
                  +10
                </span>
                <span className="text-gray-500 text-sm">سنوات خبرة</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-black text-[#145D31] mb-2">
                  +500
                </span>
                <span className="text-gray-500 text-sm">عميل سعيد</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-black text-[#145D31] mb-2">
                  100%
                </span>
                <span className="text-gray-500 text-sm">التزام بالجودة</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "جودة التصنيع",
                desc: "نلتزم بالمعايير العالمية في التصنيع لضمان حلول آمنة وفعّالة تناسب مختلف الاستخدامات.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04c0 4.833 1.807 9.273 4.818 12.658a11.959 11.959 0 0011.604-5.04c2.535-3.41 3.996-7.622 3.996-12.214z",
              },
              {
                title: "أسعار تنافسية",
                desc: "نوازن بين الجودة الفائقة والسعر المناسب لنمنحكم أفضل عائد على استثماراتكم.",
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "دعم فني وتخصيص",
                desc: "فريقنا مستعد لتخصيص الأجولة المنسوجة حسب مقاساتكم واحتياجاتكم الخاصة.",
                icon: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-[#145D31]/30 hover:shadow-xl transition-all group animate-fade-in-up"
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:bg-[#145D31] group-hover:text-white transition-colors">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={item.icon}
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Production Focus - Purely Fabric/Woven Bags */}
      <section className="py-8 sm:py-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#145D31] rounded-full filter blur-[120px] opacity-10 -mr-48 -mt-48"></div>
        <Container>
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 animate-fade-in-up">
              <SectionTitle
                title="تخصصنا في الأجولة المنسوجة"
                titleColor="text-white"
              />
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                نحن لسنا مجرد مصنع، بل نحن شركاء نجاح في سلاسل التوريد الخاصة
                بكم. تخصصنا ينصب بالكامل على إنتاج الحقائب القماشية المنسوجة
                عالية القوة.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {[
                  "جمبو باج (Jumbo Bags)",
                  "سلينج باج (Sling Bags)",
                  "شكائر منسوجة (Woven Sacks)",
                  "طباعة شعار العميل والبيانات",
                  "أجولة مهواة للمحاصيل",
                  "مقاسات خاصة حسب الطلب",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#145D31]"></div>
                    <span className="font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/products">
                <Button className="mt-12">اكتشف كافة المواصفات</Button>
              </Link>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4 animate-fade-in-up delay-200">
              <img
                src={`${import.meta.env.BASE_URL}images/production-1.jpeg`}
                className="rounded-2xl shadow-lg border-2 border-white/10"
                alt="Production 1"
              />
              <img
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600"
                className="rounded-2xl shadow-lg border-2 border-white/10 mt-8"
                alt="Production 2"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Sectors Served Section */}
      <section className="py-8 sm:py-12 bg-white">
        <Container>
          <SectionTitle
            title="نخدم القطاع الزراعي والصناعي"
            subtitle="حلول تعبئة قماشية منسوجة تناسب مختلف الصناعات والاحتياجات."
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              "محطات التصدير الزراعي",
              "مصانع الأسمدة والكيماويات",
              "المطاحن ومصانع الأعلاف",
              "شركات مواد البناء",
              "الصناعات الغذائية",
              "شركات الشحن واللوجستيات",
              "قطاع التعدين والمواد الأولية",
              "مصانع البوليمرات والبلاستيك",
            ].map((sector, i) => (
              <div
                key={i}
                className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center text-center hover:bg-[#145D31]/5 transition-colors group"
              >
                <span className="font-bold text-slate-700 group-hover:text-[#145D31]">
                  {sector}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact CTA Section */}
      <section className="py-8 sm:py-12 bg-gray-50">
        <Container className="text-center">
          <div className="bg-[#145D31] rounded-[3rem] py-16 px-8 relative overflow-hidden shadow-2xl animate-fade-in-up">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl font-black text-white mb-6">
                نتطلع إلى بناء علاقة تعاون مثمرة معكم
              </h2>
              <p className="text-white/80 text-xl mb-10 leading-relaxed font-light">
                قائمة على الثقة والجودة والالتزام. فريق عمل{" "}
                <span className="font-bold">Dr. Jumbo Bag</span> مستعد لتقديم
                أفضل الحلول لكم.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://wa.me/201507751781"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="secondary"
                    className="text-[#145D31] hover:bg-gray-100"
                  >
                    واتساب: 01507751781
                  </Button>
                </a>
                <Link to="/contact">
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                  >
                    صفحة التواصل
                  </Button>
                </Link>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -mt-32 -ml-32"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full -mb-32 -mr-32"></div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
