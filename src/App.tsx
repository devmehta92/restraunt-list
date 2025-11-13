import { useState } from 'react';
import { restrauntData } from '../data/restrauntList';
import RestaurantForm from './components/RestaurantForm';
import RestaurantGrid from './components/RestaurantGrid';
import type { Restaurant, RestaurantDraft } from './types/restaurant';
import './App.css';

const createId = () => {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const buildInitialRestaurants = (): Restaurant[] => {
  return restrauntData.map((entry) => ({
    id: createId(),
    name: entry.Name,
    type: entry.Type,
    image: entry.Image,
    location: entry.Location,
    rating: entry.Rating,
    description: entry.Description,
    priceRange: (entry['Price range']),
  }));

  //getRestrauntList(..).then(()=> {setState})
};

const App = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(buildInitialRestaurants);

  const handleAddRestaurant = (draft: RestaurantDraft) => {
    const next: Restaurant = {
      ...draft,
      id: createId(),
      image: draft.image,
      rating: (draft.rating),
    };

    setRestaurants((prev) => [next, ...prev]);
  };

  const handleDelete = (id: string) => {
    setRestaurants((prev) => prev.filter((restaurant) => restaurant.id !== id));
  };

  const handleRatingUpdate = (id: string, rating: number) => {
    setRestaurants((prev) =>
      prev.map((restaurant) =>
        restaurant.id === id ? { ...restaurant, rating: (rating) } : restaurant,
      )
    );
  };

  return (
    <div className="outerContainer">
      <div className="contentContainer">
        <div className="headerContainer">
          <h1 className="headerLabel">Restaurant guide</h1>
        </div>
        <RestaurantForm onSubmit={handleAddRestaurant} />
        <div className="listContainer">
          <div className="listHeader">
            <div>
              <h2>Restaurant List</h2>
              <p className="listSubtitle">
                {restaurants.length} {restaurants.length === 1 ? 'spot' : 'spots'}
              </p>
            </div>
          </div>
          <RestaurantGrid
            restaurants={restaurants}
            onDelete={handleDelete}
            onRatingUpdate={handleRatingUpdate}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
