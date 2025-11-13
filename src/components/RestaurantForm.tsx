import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { PriceRange, RestaurantDraft } from '../types/restaurant';

interface RestaurantFormProps {
  onSubmit: (restaurant: RestaurantDraft) => void;
}

const priceOptions: PriceRange[] = ['$', '$$', '$$$'];

const emptyForm: RestaurantDraft = {
  name: '',
  type: '',
  image: '',
  location: '',
  rating: 4.5,
  description: '',
  priceRange: '$$',
};

const RestaurantForm = ({ onSubmit }: RestaurantFormProps) => {
  const [formData, setFormData] = useState<RestaurantDraft>(emptyForm);
  const [error, setError] = useState('');

  const disableSubmit = useMemo(() => {
    return !formData.name.trim() || !formData.type.trim() || !formData.location.trim();
  }, [formData]);

  const handleChange = (
    key: keyof RestaurantDraft,
    value: string,
  ) => {
    //get the existing list
    //append the list
    //set the new list
    setFormData((prev) => {
      if (key === 'rating') {
        const parsed = Number(value);
        return { ...prev, rating: isNaN(parsed) ? prev.rating : parsed };
      }
      return { ...prev, [key]: value };
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (formData.rating < 1 || formData.rating > 5) {
      setError('Rating must be between 1 and 5.');
      return;
    }

    const payload: RestaurantDraft = {
      name: formData.name.trim(),
      type: formData.type.trim(),
      image: formData.image.trim(),
      location: formData.location.trim(),
      rating: Number(formData.rating.toFixed(1)),
      description: formData.description?.trim(),
      priceRange: formData.priceRange,
    };

    onSubmit(payload);
    setFormData(emptyForm);
  };

  return (
    <form className="formContainer" onSubmit={handleSubmit}>
      <div className="formHeader">
        <div>
          <h2>Add a new restraunt</h2>
        </div>
        <button type="submit" className="primaryButton" disabled={disableSubmit}>
          Save
        </button>
      </div>

      <div className="formGrid">
        <label className="fieldGroup">
          <span>Name</span>
          <input
            name="name"
            value={formData.name}
            onChange={(event) => handleChange('name', event.target.value)}
            placeholder="Verdant Spoon"
            required
          />
        </label>

        <label className="fieldGroup">
          <span>Type of cuisine</span>
          <input
            name="type"
            value={formData.type}
            onChange={(event) => handleChange('type', event.target.value)}
            placeholder="Modern vegetarian"
            required
          />
        </label>

        <label className="fieldGroup">
          <span>Location</span>
          <input
            name="location"
            value={formData.location}
            onChange={(event) => handleChange('location', event.target.value)}
            placeholder="Portland"
            required
          />
        </label>

        <label className="fieldGroup">
          <span>Image URL</span>
          <input
            name="image"
            value={formData.image}
            onChange={(event) => handleChange('image', event.target.value)}
            placeholder="Unsplash photo link"
          />
        </label>

        <label className="fieldGroup">
          <span>Rating</span>
          <input
            name="rating"
            type="number"
            min={1}
            max={5}
            step={0.1}
            value={formData.rating}
            onChange={(event) => handleChange('rating', event.target.value)}
            required
          />
        </label>

        <label className="fieldGroup">
          <span>Price range</span>
          <select
            name="priceRange"
            value={formData.priceRange}
            onChange={(event) => handleChange('priceRange', event.target.value)}
          >
            {priceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="fieldGroup">
        <span>Description</span>
        <textarea
          name="description"
          rows={3}
          value={formData.description}
          onChange={(event) => handleChange('description', event.target.value)}
          placeholder="Short 2-3 line highlight"
        />
      </label>

      {error && <p className="formError">{error}</p>}
    </form>
  );
};

export default RestaurantForm;
