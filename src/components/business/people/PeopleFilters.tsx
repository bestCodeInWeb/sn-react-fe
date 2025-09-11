import React, { useState } from 'react';
import { FunnelIcon } from '@heroicons/react/24/solid';
import Input from '../../UI/Input';
import BaseButton from '../../UI/BaseButton';
import AgeSlider from '../../UI/AgeSlider';
import PeopleFiltersPopup from '../../popups/PeopleFiltersPopup';

const PeopleFilters: React.FC = () => {
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [isPeopleFiltersPopupOpen, setIsPeopleFiltersPopupOpen] = useState(false);
  const [nameOrEmail, setNameOrEmail] = useState('');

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

  const onApply = async () => {
    // Логика применения фильтров
    console.log('Applying filters:', { genderFilters, nameOrEmail });
  };

  return (
    <>
      <div className="hidden lg:block lg:w-[300px] rounded-xl p-3 bg-gray-200">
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
              className={`py-1 px-2 rounded-full border border-orange-500 cursor-pointer transition-colors duration-200 ${
                genderFilters.includes('Male') ? 'bg-orange-500 text-white' : 'bg-white text-orange-500'
              }`}
              onClick={() => toggleGenderFilter('Male')}
            >
              Male
            </div>

            <div
              className={`py-1 px-2 rounded-full border border-orange-500 cursor-pointer transition-colors duration-200 ${
                genderFilters.includes('Female') ? 'bg-orange-500 text-white' : 'bg-white text-orange-500'
              }`}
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
            onClick={onApply}
          >
            Apply
          </BaseButton>
        </div>
      </div>

      <BaseButton
        className="lg:hidden"
        mode="primary"
        onClick={() => setIsPeopleFiltersPopupOpen(!isPeopleFiltersPopupOpen)}
      >
        <div className="flex items-center justify-center gap-2">
          <FunnelIcon className="size-5 text-white" />
          Filters
        </div>
      </BaseButton>

      <PeopleFiltersPopup state={isPeopleFiltersPopupOpen} onClose={() => setIsPeopleFiltersPopupOpen(false)} onApply={onApply} />
    </>
  );
};

export default PeopleFilters;
