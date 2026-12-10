import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-8 pb-4 sm:pt-12 sm:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div className="flex flex-col items-start -mt-3">
            {/* Logo Only Image */}
            <Link to="/" className="flex items-center">
              <div className="w-[6rem]">
                <img
                  src={`${import.meta.env.BASE_URL}images/logo.png`}
                  alt="Dr. Jumbo Bag"
                  className="h-full"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://picsum.photos/100/50?random=1";
                  }}
                />
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              الرواد في تصنيع أجولة الجامبو (FIBC) في مصر. نقدم حلولاً مبتكرة
              للتعبئة والتخزين للصناعات المختلفة بأعلى معايير الجودة العالمية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-r-4 border-[#145D31] pr-2">
              روابط سريعة
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  عن الشركة
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  منتجاتنا
                </Link>
              </li>
              <li>
                <Link
                  to="/#videos"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  فيديوهاتنا
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-r-4 border-[#145D31] pr-2">
              معلومات التواصل
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-[#145D31] font-bold">الموقع:</span>
                <span className="text-gray-400">العاشر من رمضان - مصر</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#145D31] font-bold">الهاتف:</span>
                <a
                  href="tel:01507751781"
                  dir="ltr"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  0150 775 1781
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#145D31] font-bold">الإيميل:</span>
                <a
                  href="mailto:info@drjumbobag.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  info@drjumbobag.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-gray-500 text-xs">
          <p>
            © {new Date().getFullYear()} دكتور جامبو باج. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
