import React from 'react';
import { IUser } from '../../../utils/types';
import PeopleFilters from './PeopleFilters';
import PersonItem from './PersonItem';

interface IProps {
  people: IUser[];
  onGetPeople: () => void;
}

const PeopleList: React.FC<IProps> = ({ people, onGetPeople }) => {
  return (
    <div className="flex gap-3 flex-col-reverse lg:flex-row">
      <div className="flex-grow-1">
        {!people?.length ? (
          <div className="mt-5">
            <p className="text-center text-gray-500 font-semibold">No people found with these filters.</p>
          </div>
        ) : (
          people.map((person) => (
            <PersonItem
              key={person.id}
              person={person}
              onGetUsers={onGetPeople}
            />
          ))
        )}
      </div>

      <PeopleFilters />
    </div>
  );
};

export default PeopleList;
