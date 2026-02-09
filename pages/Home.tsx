
import React from 'react';
'use client'; // ضروري في Next.js لاستخدام useState
import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';
import  { useState } from 'react';
import SectionTitle from '../components/ui/SectionTitle';

const Home: React.FC = () => {
const [isPlaying, setIsPlaying] = useState(false);
  const videoId = "dpXnlg5KN3w"; // معرف الفيديو الخاص بك
  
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
      <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
        متخصصون في <br />
        <span className="text-[#145D31]">الجمبو والسلينج باج</span> <br />
        والشكائر المنسوجة
      </h1>

      <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed font-light">
        نضع بين أيديكم خبرتنا الطويلة في مجال التعبئة والتغليف المنسوج، لنقدم لكم حلولاً آمنة وفعّالة تناسب مختلف الاحتياجات الزراعية والصناعية.
      </p>

      <div className="flex flex-wrap gap-4">
        <Link to="/products">
          <Button>شاهد منتجاتنا</Button>
        </Link>
        <Link to="/contact">
          <Button
            variant="outline"
            className="text-white border-white hover:bg-white hover:text-slate-800"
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


<section dir="rtl" className="py-16 bg-slate-50 relative overflow-hidden">
      {/* خلفية جمالية */}
      <div className="absolute top-0 start-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 -start-10 w-72 h-72 bg-[#145D31]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 -end-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <Container>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white rounded-[2rem] p-6 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              
              {/* === المحتوى (يمين) === */}
              <div className="text-start order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-[#145D31] px-3 py-1 rounded-full text-xs font-bold mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#145D31]"></span>
                  </span>
                  جودة لا تضاهى
                </div>

                <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 leading-snug">
                  شاهد التكنولوجيا خلف <br className="hidden md:block"/>
                  <span className="text-[#145D31]">أقوى الشكائر المنسوجة</span>
                </h2>

                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 max-w-md">
                  نحن لا نصنع مجرد شكائر، نحن نقدم حلولاً هندسية. شاهد في دقيقة واحدة كيف نضمن سلامة منتجاتك من خلال خطوط إنتاجنا المتطورة.
                </p>

                {/* المميزات */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { title: "خيوط بكر 100%", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" },
                    { title: "حياكة مزدوجة", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 hover:border-emerald-200 transition-colors group">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#145D31] shadow-sm group-hover:scale-110 transition-transform">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                           <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                        </svg>
                      </div>
                      <span className="text-sm font-bold text-slate-700">{item.title}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <a href="https://wa.me/201507751781" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-[#145D31] hover:bg-[#0f4625] text-white px-6 py-2.5 rounded-lg shadow-lg shadow-emerald-900/10 text-sm md:text-base transition-all transform hover:-translate-y-1">
                      تواصل معنا الآن
                    </Button>
                  </a>
                </div>
              </div>

              {/* === الفيديو (يسار) === */}
              <div className="relative flex justify-center items-center lg:justify-end order-1 lg:order-2">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-emerald-100 to-slate-100 rounded-full -z-10 blur-xl opacity-60" />

                {/* إطار الموبايل */}
                <div className="relative w-[220px] md:w-[240px] rotate-[-2deg] hover:rotate-0 transition-transform duration-500 ease-out group">
                  <div className="absolute inset-0 bg-black rounded-[2.5rem] blur-md opacity-20 translate-y-4 translate-x-4"></div>
                  
                  <div className="relative bg-slate-900 rounded-[2.2rem] p-2 border-[4px] border-slate-800 shadow-2xl">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-800 rounded-b-xl z-20"></div>
                    
                    {/* الشاشة */}
                    <div className="relative w-full aspect-[9/18] bg-black rounded-[1.8rem] overflow-hidden cursor-pointer" onClick={() => setIsPlaying(true)}>
                       
                       {!isPlaying ? (
                         /* الحالة 1: الفيديو لم يعمل بعد (صورة + زر تشغيل) */
                         <div className="w-full h-full relative group-hover:scale-105 transition-transform duration-700">
                           {/* صورة غلاف الفيديو من يوتيوب */}
                           <img 
                             src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} 
                             alt="Video Thumbnail" 
                             className="w-full h-full object-cover opacity-80"
                           />
                           {/* طبقة داكنة */}
                           <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
                           
                           {/* زر التشغيل */}
                           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 shadow-lg group-hover:scale-110 transition-transform">
                             <div className="w-12 h-12 bg-[#145D31] rounded-full flex items-center justify-center text-white ">
                               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                             </div>
                           </div>
                           
                           <p className="absolute bottom-8 w-full text-center text-white text-xs font-bold tracking-wide">اضغط للمشاهدة</p>
                         </div>
                       ) : (
                         /* الحالة 2: تم الضغط (تشغيل الفيديو تلقائياً بصوت) */
                         <iframe 
                          className="w-full h-full object-cover"
                          // autoplay=1 (يعمل تلقائي) & mute=0 (يوجد صوت) & rel=0 (بدون فيديوهات مقترحة)
                          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&rel=0&controls=1&modestbranding=1`} 
                          title="Factory Showcase" 
                          frameBorder="0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                          allowFullScreen
                        ></iframe>
                       )}

                    </div>
                  </div>

                  {/* الشارة العائمة */}
                  <div className="absolute bottom-6 -end-8 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/50 animate-bounce-slow hidden sm:block pointer-events-none">
                     <div className="flex items-center gap-2">
                        <div className="bg-green-100 p-1.5 rounded-full text-green-700">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold">خامات</p>
                          <p className="text-xs font-black text-slate-800">100% بكر</p>
                        </div>
                     </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </Container>
    </section>

      {/* Intro Section - From Email Content */}
      <section className="py-24 bg-white relative overflow-hidden">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-20 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">شراكة موثوقة مع منتجاتنا عالية الجودة</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              نحن في <span className="text-[#145D31] font-bold">Dr. Jumbo Bag</span> نؤمن بالدور الحيوي للقطاع الزراعي والصناعي. لقد حرصنا دائمًا على أن تكون منتجاتنا المنسوجة ذات جودة عالية تلبي احتياجاتكم العملية، مع توفير أسعار تنافسية تمنحكم أفضل قيمة مقابل الاستثمار.
            </p>
            <div className="flex justify-center gap-12 flex-wrap">
               <div className="text-center">
                  <span className="block text-4xl font-black text-[#145D31] mb-2">+10</span>
                  <span className="text-gray-500 text-sm">سنوات خبرة</span>
               </div>
               <div className="text-center">
                  <span className="block text-4xl font-black text-[#145D31] mb-2">+500</span>
                  <span className="text-gray-500 text-sm">عميل سعيد</span>
               </div>
               <div className="text-center">
                  <span className="block text-4xl font-black text-[#145D31] mb-2">100%</span>
                  <span className="text-gray-500 text-sm">التزام بالجودة</span>
               </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "جودة التصنيع",
                desc: "نلتزم بالمعايير العالمية في التصنيع لضمان حلول آمنة وفعّالة تناسب مختلف الاستخدامات.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04c0 4.833 1.807 9.273 4.818 12.658a11.959 11.959 0 0011.604-5.04c2.535-3.41 3.996-7.622 3.996-12.214z"
              },
              {
                title: "أسعار تنافسية",
                desc: "نوازن بين الجودة الفائقة والسعر المناسب لنمنحكم أفضل عائد على استثماراتكم.",
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              },
              {
                title: "دعم فني وتخصيص",
                desc: "فريقنا مستعد لتخصيص الأجولة المنسوجة حسب مقاساتكم واحتياجاتكم الخاصة.",
                icon: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              }
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-[#145D31]/30 hover:shadow-xl transition-all group animate-fade-in-up">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:bg-[#145D31] group-hover:text-white transition-colors">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Production Focus - Purely Fabric/Woven Bags */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#145D31] rounded-full filter blur-[120px] opacity-10 -mr-48 -mt-48"></div>
        <Container>
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 animate-fade-in-up">
              <SectionTitle title="تخصصنا في الأجولة المنسوجة" titleColor="text-white" />
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                نحن لسنا مجرد مصنع، بل نحن شركاء نجاح في سلاسل التوريد الخاصة بكم. تخصصنا ينصب بالكامل على إنتاج الحقائب القماشية المنسوجة عالية القوة.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {[
                  "جمبو باج (Jumbo Bags)",
                  "سلينج باج (Sling Bags)",
                  "شكائر منسوجة (Woven Sacks)",
                  "طباعة شعار العميل والبيانات",
                  "أجولة مهواة للمحاصيل",
                  "مقاسات خاصة حسب الطلب"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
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
               <img src={`${import.meta.env.BASE_URL}images/production-1.jpeg`} className="rounded-2xl shadow-lg border-2 border-white/10" alt="Production 1" />
               <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg border-2 border-white/10 mt-8" alt="Production 2" />
            </div>
          </div>
        </Container>
      </section>

      {/* Sectors Served Section */}
      <section className="py-24 bg-white">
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
              "مصانع البوليمرات والبلاستيك"
            ].map((sector, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center text-center hover:bg-[#145D31]/5 transition-colors group">
                <span className="font-bold text-slate-700 group-hover:text-[#145D31]">{sector}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-gray-50">
        <Container className="text-center">
          <div className="bg-[#145D31] rounded-[3rem] py-16 px-8 relative overflow-hidden shadow-2xl animate-fade-in-up">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl font-black text-white mb-6">نتطلع إلى بناء علاقة تعاون مثمرة معكم</h2>
              <p className="text-white/80 text-xl mb-10 leading-relaxed font-light">
                قائمة على الثقة والجودة والالتزام. فريق عمل <span className="font-bold">Dr. Jumbo Bag</span> مستعد لتقديم أفضل الحلول لكم.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                 <a href="https://wa.me/201507751781" target="_blank" rel="noopener noreferrer">
                    <Button variant="secondary" className="text-[#145D31] hover:bg-gray-100">واتساب: 01507751781</Button>
                 </a>
                 <Link to="/contact">
                    <Button variant="outline" className="border-white text-white hover:bg-white/10">صفحة التواصل</Button>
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
