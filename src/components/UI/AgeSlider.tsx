import React, { useState, useMemo } from 'react';
import ReactSlider from 'react-slider';

interface AgeSliderProps {
  min?: number;
  max?: number;
  initialRange?: [number, number];
  onChange: (value: [number, number]) => void;
}

const AgeSlider: React.FC<AgeSliderProps> = ({
  min = 18,
  max = 65,
  initialRange = [25, 45],
  onChange,
}) => {
  const [ageRange, setAgeRange] = useState<[number, number]>(initialRange);

  const minAgeText = useMemo(() => ageRange[0], [ageRange]);
  const maxAgeText = useMemo(() => {
    return ageRange[1] >= max ? `${max}+` : ageRange[1];
  }, [ageRange, max]);

  const handleSliderChange = (value: number | number[]) => {
    if (Array.isArray(value)) {
      setAgeRange(value as [number, number]);
      onChange(value as [number, number]);
    }
  };

  return (
    <div className="w-full">
      <div className="relative">
        <div className="flex justify-between text-sm font-medium text-gray-500 mb-4">
          <span>{minAgeText}</span>
          <span>{maxAgeText}</span>
        </div>
        <ReactSlider
          className="relative h-2 rounded-full bg-gray-300"
          thumbClassName="absolute h-5 w-5 rounded-full border-2 border-orange-500 bg-white cursor-pointer shadow-md -top-1.5"
          trackClassName="h-2"
          value={ageRange}
          min={min}
          max={max}
          onChange={handleSliderChange}
          renderTrack={(props, state) => (
            <div
              {...props}
              className={`h-2 ${state.index === 1 ? 'bg-orange-500' : ''}`}
            />
          )}
        />
      </div>
    </div>
  );
};

export default AgeSlider;
