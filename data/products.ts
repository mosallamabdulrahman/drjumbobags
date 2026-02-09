import { Product, TagType } from '../types';

export const products: Product[] = [
  {
    id: 'jumbo-bag-expert',
    name: 'أجولة الجامبو المنسوجة (Jumbo Bag)',
    shortDescription:
      'أجولة قماشية منسوجة فائقة القوة مخصصة للأحمال الكبيرة في القطاع الزراعي والصناعي.',
    highlights: [
      'نسيج بولي بروبيلين منسوج بكثافة عالية',
      'حمولة تصل إلى 2000 كجم بأمان تام',
      'مطابقة لمعايير التصنيع العالمية',
      'مقاسات متنوعة وفتحات تعبئة حسب الطلب',
    ],
    applications: ['تعبئة المحاصيل الزراعية بالمحطات', 'تخزين المواد الخام الصناعية', 'نقل الأسمدة والكيماويات'],
    image: `${import.meta.env.BASE_URL}images/re.png`,
    tags: [TagType.Standard, TagType.CustomSize],
  },
  {
    id: 'sling-bag-pro',
    name: 'سلينج باج عالي المتانة (Sling Bag)',
    shortDescription:
      'حلول ذكية من القماش المنسوج لنقل وتعبئة الأجولة الصغيرة في شحنات كبيرة.',
    highlights: [
      'نسيج قوي يتحمل الرفع المتكرر بالأوناش',
      'يمنحكم أفضل قيمة مقابل الاستثمار',
      'مثالي لشحن الحاويات والتصدير',
      'تصميم مخصص لسهولة المناولة',
    ],
    applications: ['تصدير الأسمدة والحبوب', 'تجميع شكائر الأسمنت والمواد الجافة', 'اللوجستيات والشحن البحري'],
    image: `${import.meta.env.BASE_URL}images/jumbo-bags.png`,
    tags: [TagType.Filling, TagType.Standard],
  },
  {
    id: 'woven-sacks-heavy',
    name: 'شكائر منسوجة (Woven Sacks)',
    shortDescription:
      'جميع أنواع الشكائر المنسوجة بمقاسات مختلفة لتعبئة المنتجات الدقيقة والحبيبية.',
    highlights: [
      'جودة عالية تلبي الاحتياجات العملية',
      'إمكانية طباعة شعار العميل والبيانات الفنية',
      'ثبات ألوان الطباعة ومقاومة الرطوبة',
      'إغلاق محكم يمنع التسرب',
    ],
    applications: ['تعبئة الدقيق والسكر والأرز', 'أعلاف الدواجن والماشية', 'الحبيبات البلاستيكية والمواد الكيماوية'],
    image: `${import.meta.env.BASE_URL}images/products-1.jpeg`,
    tags: [TagType.Printing, TagType.Standard],
  },

  // ✅ Added products (with your image naming style)
  {
    id: 'bopp-laminated-sacks',
    name: 'شكائر منسوجة مغلفة BOPP (BOPP Laminated Bags)',
    shortDescription:
      'شكائر منسوجة مع تغليف BOPP لعرض أفضل وجودة طباعة أعلى ومقاومة أكبر للرطوبة.',
    highlights: [
      'تغليف BOPP لمظهر احترافي ولامع',
      'جودة طباعة عالية الدقة للشعارات والبيانات',
      'مقاومة ممتازة للرطوبة والغبار',
      'مقاسات وسماكات حسب متطلبات المنتج',
    ],
    applications: ['تعبئة السكر والأرز والدقيق', 'منتجات التجزئة المعروضة بالأسواق', 'أعلاف ومركزات عالية القيمة'],
    image: `${import.meta.env.BASE_URL}images/products-4.png`,
    tags: [TagType.Printing, TagType.Standard],
  },
  {
    id: 'valve-bags-cement',
    name: 'شكائر صمام للأسمنت (Valve Bags)',
    shortDescription:
      'شكائر صمام مصممة للتعبئة السريعة على خطوط الإنتاج مع إغلاق تلقائي وتقليل الفاقد.',
    highlights: [
      'مناسبة لخطوط التعبئة الأوتوماتيكية',
      'تقليل تطاير الغبار أثناء التعبئة',
      'إغلاق تلقائي بعد الملء',
      'قدرة تحمل عالية للنقل والتخزين',
    ],
    applications: ['تعبئة الأسمنت والجبس', 'المواد البودرية الصناعية', 'الدقيق والمواد الناعمة'],
    image: `${import.meta.env.BASE_URL}images/products-2.jpeg`,
    tags: [TagType.Filling, TagType.Standard],
  },
  {
    id: 'leno-mesh-bags',
    name: 'أجولة شبك لينـو (Leno Mesh Bags)',
    shortDescription:
      'أجولة شبكية للمنتجات الزراعية تسمح بالتهوية وتقلل الرطوبة للحفاظ على جودة المحصول.',
    highlights: [
      'تهوية ممتازة للمنتج داخل الشيكارة',
      'خفيفة الوزن وسهلة المناولة',
      'ألوان ومقاسات متعددة',
      'مناسبة للتخزين والنقل لمسافات طويلة',
    ],
    applications: ['تعبئة البصل والبطاطس', 'تعبئة الفاكهة والخضروات', 'التجميع بالمزارع ومحطات الفرز'],
    image: `${import.meta.env.BASE_URL}images/prodcuts-5.png`,
    tags: [TagType.Standard, TagType.CustomSize],
  },
  {
    id: 'fibc-liners',
    name: 'بطانات داخلية للأجولة الجامبو (FIBC Liners)',
    shortDescription:
      'بطانات داخلية (Liner) لزيادة الحماية من الرطوبة والتسرب للمواد الحساسة أو الدقيقة.',
    highlights: [
      'تحسين العزل ضد الرطوبة',
      'تقليل التسرب للمواد الدقيقة/البودر',
      'مناسبة للمواد الغذائية والكيماوية حسب المواصفات',
      'تتوفر بمقاسات متوافقة مع الجامبو باج',
    ],
    applications: ['المواد البودرية الدقيقة', 'الحبيبات البلاستيكية', 'منتجات حساسة للرطوبة'],
    image: `${import.meta.env.BASE_URL}images/products-1.png`,
    tags: [TagType.CustomSize, TagType.Standard],
  },
  {
    id: 'one-loop-bags',
    name: 'أجولة ون لوب (One-Loop Bags)',
    shortDescription:
      'تصميم عملي بحلقة رفع واحدة لتسهيل المناولة وتقليل وقت التحميل والتفريغ.',
    highlights: [
      'حلقة رفع واحدة لسهولة الرفع بالمعدات',
      'مناسبة للاستخدام السريع في المخازن',
      'تقلل زمن التحميل والتفريغ',
      'مقاسات وخيارات فتحات حسب الطلب',
    ],
    applications: ['التخزين بالمخازن', 'الشحن الداخلي والخارجي', 'مواد زراعية وصناعية متنوعة'],
    image: `${import.meta.env.BASE_URL}images/prodcuts-3.png`,
    tags: [TagType.Standard, TagType.Filling],
  },
];
