import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category = 'All', searchText = '' }) => {
  const { foodList = [] } = useContext(StoreContext); // default empty array

  const filteredFoods = foodList.filter(food => {
    const name = food.name || '';           // food.name missing అయితే empty string
    const foodCategory = food.category || 'Other'; // category missing అయితే default
    const search = searchText || '';        // searchText missing అయితే empty string

    return (category === 'All' || foodCategory === category) &&
           name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="container">
      <div className="row">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food, index) => (
            <FoodItem
              key={index}
              name={food.name || 'No Name'}
              description={food.description || 'No Description'}
              id={food.id}
              price={food.price || 0}
              imageUrl={food.imageUrl || '/placeholder.png'}
            />
          ))
        ) : (
          <div className="text-center mt-4">
            <h4>No food found</h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
