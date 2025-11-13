import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { RestaurantCardProps } from '../types/restaurant';
import { fallbackImageUrl } from '../utils/contants';

const RestaurantCard = ({ restaurant, onDelete, onRatingUpdate }: RestaurantCardProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draftRating, setDraftRating] = useState(restaurant.rating);
  const [imageSrc, setImageSrc] = useState(restaurant.image || fallbackImageUrl);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraftRating(restaurant.rating);
  }, [restaurant.rating]);

  useEffect(() => {
    setImageSrc(restaurant.image || fallbackImageUrl);
  }, [restaurant.image, restaurant.id]);

  const confirmDelete = () => {
    setMenuOpen(false);
    if (window.confirm(`Delete ${restaurant.name}?`)) {
      onDelete(restaurant.id);
    }
  };

  const startEdit = () => {
    setMenuOpen(false);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setDraftRating(restaurant.rating);
  };

  const handleRatingSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextRating = Math.min(5, Math.max(1, Number(draftRating.toFixed(1))));
    onRatingUpdate(restaurant.id, nextRating);
    setIsEditing(false);
  };

  return (
    <div className="card">
      <div className="cardMedia">
        <img
          src={imageSrc}
          alt={restaurant.name}
          loading="lazy"
          onError={() => setImageSrc(fallbackImageUrl)}
        />
        <div className="cardBadges">
          <span className="pricePill">{restaurant.priceRange}</span>
        </div>
        <div className="cardMenu" ref={menuRef}>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="18" height="4" viewBox="0 0 18 4" xmlns="http://www.w3.org/2000/svg">
              <circle cx="2" cy="2" r="2" />
              <circle cx="9" cy="2" r="2" />
              <circle cx="16" cy="2" r="2" />
            </svg>
          </button>
          {menuOpen && (
            <div role="menu" className="cardMenuPopover">
              <button type="button" onClick={startEdit}>
                Edit rating
              </button>
              <button type="button" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="cardContent">
        <div className="cardTitleRow">
          <div>
            <h3>{restaurant.name}</h3>
            <p className="cardMeta">
              {restaurant.type} • {restaurant.location}
            </p>
          </div>
          <div className="ratingChip">
            <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.5l2.7 6 6.3.5-4.8 4.1 1.5 6.2L12 15.8 6.3 19.3l1.5-6.2-4.8-4.1 6.3-.5z" />
            </svg>
            <span>{restaurant.rating.toFixed(1)}</span>
          </div>
        </div>
        {restaurant.description && (
          <p className="cardDescription">{restaurant.description}</p>
        )}
      </div>

      {isEditing && (
        <form className="ratingEditor" onSubmit={handleRatingSubmit}>
          <label>
            <span>Update rating</span>
            <input
              type="range"
              min={1}
              max={5}
              step={0.1}
              value={draftRating}
              onChange={(event) => setDraftRating(Number(event.target.value))}
            />
          </label>
          <div className="ratingEditorRow">
            <strong>{draftRating.toFixed(1)} / 5</strong>
            <div>
              <button type="button" className="secondaryButton" onClick={cancelEdit}>
                Cancel
              </button>
              <button type="submit" className="primaryButton">Save</button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default RestaurantCard;
