import React, { useState, MouseEvent } from 'react';
import BaseButton from '../UI/BaseButton';
import BasePopup from './BasePopup';
import { XMarkIcon } from '@heroicons/react/24/solid';
import AgeSlider from '../UI/AgeSlider';
import Input from '../UI/Input';

// Определяем интерфейс для пропсов
interface PeopleFiltersPopupProps {
  state: boolean;
  onClose: () => void;
  onApply: () => void;
}

const PeopleFiltersPopup: React.FC<PeopleFiltersPopupProps> = ({ state, onClose, onApply }) => {
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [nameOrEmail, setNameOrEmail] = useState('');

  const closePopup = () => {
    onClose();
  };

  const toggleGenderFilter = (value: string) => {
    setGenderFilters(prevFilters =>
      prevFilters.includes(value)
        ? prevFilters.filter(v => v !== value)
        : [...prevFilters, value]
    );
  };

  const handleRangeUpdate = (range: [number, number]) => {
    console.log('Chosen age:', range);
  };

  const handleApply = () => {
    onApply();
  };

  return (
    <BasePopup isVisible={state} onClose={closePopup}>
      <div>
        <div className="flex justify-end">
          <XMarkIcon
            className="w-6 h-6 text-gray-800 hover:text-gray-600 transition duration-300 cursor-pointer"
            onClick={closePopup}
          />
        </div>

        <h2 className="font-semibold text-xl mb-5">Filters</h2>

        <div className="mb-5">
          <Input
            placeholder='Name or email or @username'
            value={nameOrEmail}
            onChange={(e: any) => setNameOrEmail(e.target.value)}
          />
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-1">Gender</p>

          <div className="flex gap-1">
            <div
              className={`
                py-1 px-2 rounded-full border border-orange-500 cursor-pointer transition-colors duration-200 
                ${genderFilters.includes('Male') ? 'bg-orange-500 text-white' : 'bg-white text-orange-500'}
              `}
              onClick={() => toggleGenderFilter('Male')}
            >
              Male
            </div>

            <div
              className={
                `py-1 px-2 rounded-full border border-orange-500 cursor-pointer transition-colors duration-200 
                ${genderFilters.includes('Female') ? 'bg-orange-500 text-white' : 'bg-white text-orange-500'}
              `}
              onClick={() => toggleGenderFilter('Female')}
            >
              Female
            </div>
          </div>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-1">Age range</p>

          <AgeSlider
            min={18}
            max={65}
            initialRange={[25, 45]}
            onChange={handleRangeUpdate}
          />
        </div>

        <div className="mb-5">
          <BaseButton
            mode="primary"
            className="w-full"
            onClick={handleApply}
          >
            Apply
          </BaseButton>
        </div>
      </div>
    </BasePopup >
  );
};

export default PeopleFiltersPopup;
