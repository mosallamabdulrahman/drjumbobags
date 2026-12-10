import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-8 sm:py-12 bg-white">
      <div className="text-center px-4 max-w-lg">
        <h1 className="text-9xl font-black text-slate-100 mb-4 select-none">
          404
        </h1>
        <div className="relative -mt-20">
          <h2 className="text-4xl font-extrabold text-[#145D31] mb-6">
            عذراً، الصفحة غير موجودة
          </h2>
          <p className="text-gray-500 mb-10 text-lg leading-relaxed">
            يبدو أنك وصلت لعنوان غير صحيح، أو تم نقل الصفحة لعنوان آخر.
          </p>
          <Link to="/">
            <Button>العودة للرئيسية</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
