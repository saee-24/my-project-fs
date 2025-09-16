import React from 'react';
import HeadphonesImg from './Headphones.jpg';
import LaptopsImg from './Laptops.jpg';
import PhonesImg from './Phones.jpg';
import TabletsImg from './Tablets.jpg';


const categories = [
  { name: "Headphones", image: HeadphonesImg },
  { name: "Laptops", image: LaptopsImg },
  { name: "Phones", image: PhonesImg },
  { name: "Tablets", image: TabletsImg }
];
<Categories onCategoryClick={(category) => console.log(category)} />
const Categories = ({ onCategoryClick }) => {
  console.log("Categories loaded, list:", categories);

  return (
    <div className="categories-container">
      {categories.map(({ name, image }) => (
        <div key={name} className="category"
          onClick={() => onCategoryClick(name)}>
          <img src={image} alt={name} />
          <p>{name}</p>
        </div>
      ))}
    </div>
  );
};

export default Categories;
