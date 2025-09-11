import React, { useMemo } from 'react';

export interface ITab {
  name: string;
  disabled?: boolean;
  children: React.ReactNode;
}

export interface ITabs {
  active: string;
  setActive: (active: string) => void;
  children: any;
  tabWrapperClassName?: string;
}

export function Tab(props: ITab) {
  return (
    <div className='h-full'>
      {props.children}
    </div>
  );
}

const Tabs = (props: ITabs) => {
  const tabs = useMemo(
    () => Array.isArray(props.children) ? props.children : [props.children],
    [props.children],
  );

  const activeTab = useMemo(
    () => tabs.find((tab) => tab.props?.name === props.active)!,
    [props.active, tabs],
  );

  return (
    <div className='h-full'>
      <div className='overflow-hidden w-fit mb-5'>
        {tabs.map(tab => {
          return (
            <button
              key={tab.props?.name}
              className={
                [
                  'py-2 px-4 font-semibold text-app-sm border-2 border-transparent cursor-pointer',
                  tab === activeTab ? 'border-2 border-b-orange-500 border-t-orange-500 border-l-orange-500 border-r-orange-500 rounded-lg' : '',
                ].join(' ')
              }
              disabled={tab.props?.disabled}
              onClick={() => props.setActive(tab.props?.name)}
            >
              {tab.props?.name}
            </button>
          );
        })}
      </div>

      <div
        className={props.tabWrapperClassName?.concat(' ') ?? '' + 'h-full'}
      >
        {activeTab}
      </div>
    </div>
  )
}

export default Tabs;
