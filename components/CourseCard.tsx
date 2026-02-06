
import React from 'react';

interface CourseCardProps {
  title: string;
  description: string;
  icon: string;
  color: 'orange' | 'purple';
}

const CourseCard: React.FC<CourseCardProps> = ({ title, description, icon, color }) => {
  const colorClass = color === 'orange' ? 'bg-isi-orange' : 'bg-isi-purple';
  const textClass = color === 'orange' ? 'text-isi-orange' : 'text-isi-purple';
  
  return (
    <div className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className={`w-14 h-14 ${colorClass} text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
        <i className={`fas ${icon} text-2xl`}></i>
      </div>
      <h3 className={`text-xl font-bold mb-3 ${textClass}`}>{title}</h3>
      <p className="text-slate-600 leading-relaxed">
        {description}
      </p>
      <div className="mt-6">
        <button className="text-sm font-bold flex items-center gap-2 text-slate-400 group-hover:text-isi-orange transition-colors">
          MEHR ERFAHREN <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
