import React from 'react';
import { Brain, Code, Users, Database, ChevronRight } from 'lucide-react';

const CategorySelector = ({ onSelectCategory }) => {
  const categories = [
    { 
      id: 'algorithms', 
      name: 'Algorithms & Data Structures', 
      icon: Brain, 
      color: 'bg-purple-500',
      description: 'Sorting, searching, dynamic programming, and more'
    },
    { 
      id: 'coding', 
      name: 'Coding Problems', 
      icon: Code, 
      color: 'bg-blue-500',
      description: 'Live coding problems and implementation challenges'
    },
    { 
      id: 'system-design', 
      name: 'System Design', 
      icon: Database, 
      color: 'bg-green-500',
      description: 'Architecture, scalability, and design patterns'
    },
    { 
      id: 'behavioral', 
      name: 'Behavioral Questions', 
      icon: Users, 
      color: 'bg-orange-500',
      description: 'Leadership, teamwork, and problem-solving scenarios'
    }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-4 mb-8">
      {categories.map((category) => {
        const IconComponent = category.icon;
        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-indigo-200 group"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${category.color} text-white group-hover:scale-110 transition-transform`}>
                <IconComponent size={24} />
              </div>
              <div className="text-left flex-1">
                <h3 className="font-semibold text-gray-900 text-lg">{category.name}</h3>
                <p className="text-gray-600 text-sm mt-1">
                  {category.description}
                </p>
              </div>
              <ChevronRight className="text-gray-400 group-hover:text-indigo-500" size={20} />
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default CategorySelector;