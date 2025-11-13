import type { RestaurantGridProps } from '../types/restaurant';
import RestaurantCard from './RestaurantCard';

const RestaurantGrid = ({ restaurants, onDelete, onRatingUpdate }: RestaurantGridProps) => {
  if (!restaurants.length) {
    return <p className="emptyMessage">Add a restaurant to start your list.</p>;
  }

  return (
    <div className="cardGrid">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          onDelete={onDelete}
          onRatingUpdate={onRatingUpdate}
        />
      ))}
    </div>
  );
};

export default RestaurantGrid;
