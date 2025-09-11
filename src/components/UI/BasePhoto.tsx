import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/solid';
import BasePopup from '../popups/BasePopup';

interface IProps {
  photo: string;
}

const BasePhoto: React.FC<IProps> = ({ photo }) => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <div
        className="relative cursor-pointer group overflow-hidden flex justify-center items-center bg-gray-800 rounded-lg"
        onClick={() => setShowPopup(true)}
      >
        <img
          src={photo}
          alt="User Avatar"
          className="max-h-[70vh] object-cover"
        />
      </div>

      <BasePopup isVisible={showPopup} onClose={() => setShowPopup(false)}>
        <div className="relative">
          <button
            onClick={() => setShowPopup(false)}
            className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:bg-gray-100 transition-colors z-[1]"
          >
            <XMarkIcon className="w-6 h-6 text-gray-600 hover:text-gray-800 transition duration-300 cursor-pointer" />
          </button>

          <img
            src={photo}
            alt="Full Size Avatar"
            className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-lg object-contain"
          />
        </div>
      </BasePopup>
    </>
  );
};

export default BasePhoto;
