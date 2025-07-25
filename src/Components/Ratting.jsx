import React, { useState } from "react";
import StarRatings from "react-star-ratings";

const StarRatingInput = ({ rating, setRating }) => {
  return (
    <div className="my-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Rate Your Experience
      </label>
      <StarRatings
        rating={rating}
        starRatedColor="#facc15" // Tailwind's yellow-400
        starHoverColor="#fcd34d" // yellow-300 on hover
        changeRating={setRating}
        numberOfStars={5}
        name="rating"
        starDimension="30px"
        starSpacing="5px"
      />
    </div>
  );
};
export default StarRatingInput;