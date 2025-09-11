import { useState } from "react";
import MainLayout from "../components/layouts/MainLayout";
import Tabs, { Tab } from "../components/UI/Tabs";
import PeopleList from "../components/business/people/PeopleList";

const PeoplePage = () => {
  const [activeTab, setActiveTab] = useState('People');

  return (
    <MainLayout>
      <Tabs active={activeTab} setActive={setActiveTab}>
        <Tab name="People">
          <PeopleList people={[]} onGetPeople={() => {}} />
        </Tab>

        <Tab name="Followers">
          <PeopleList people={[]} onGetPeople={() => {}} />
        </Tab>

        <Tab name="Following">
          <PeopleList people={[]} onGetPeople={() => {}} />
        </Tab>
      </Tabs>
    </MainLayout>
  );
};

export default PeoplePage;
