import React from 'react';
import './NavMob.css';

// You need to import your category icon assets here
import allIcon from '../assets/Frame 1000003868.png';
import fruitsIcon from '../assets/Frame 1000003869.png';
import preparedIcon from '../assets/Frame 1000003870.png';
import cannedIcon from '../assets/Frame 1000003871.png';
import frozenIcon from '../assets/Frame 1000003872.png';

const getCategoryIcon = (categoryName) => {
    switch(categoryName) {
      case 'All': return allIcon;
      case 'Fruits & Vegetables': return fruitsIcon;
      case 'Prepared Foods': return preparedIcon;
      case 'Canned Foods': return cannedIcon;
      case 'Frozen Foods': return frozenIcon;
      default: return '';
    }
};

const NavMob = ({ categories }) => {
  return (
    <div className="mobile-categories-bar">
      {categories.map((cat, index) => (
        <div className="mobile-category-item" key={index}>
          <div className="mobile-category-icon-wrapper">
            <img src={getCategoryIcon(cat.name)} alt={cat.name} />
          </div>
          <p className="mobile-category-text">{cat.name}</p>
        </div>
      ))}
    </div>
  );
};

export default NavMob;