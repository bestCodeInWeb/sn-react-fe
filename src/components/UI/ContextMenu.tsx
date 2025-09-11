import React, { useState, useEffect, useRef, ReactElement, Fragment, useMemo } from 'react';
import { createPortal } from 'react-dom';

export interface IContextMenuItem {
  text: string;
  onSelect(item: IContextMenuItem): void;
  color?: string;
  subItems?: IContextMenuItem[];
}

export interface IContextMenuProps {
  state: boolean;
  setState(state: boolean): void;
  children: ReactElement<{ onClick?: (event: React.MouseEvent) => void }>;
  items: IContextMenuItem[];
}

const ContextMenu: React.FC<IContextMenuProps> = ({ state, setState, children, items }) => {
  const activatorRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);

  // Логика позиционирования
    function getPositions(activator: HTMLElement) {
    const positions = activator.getBoundingClientRect();

    return {
      top: `${positions.bottom + window.scrollY + 12}px`,
      left: `${positions.right + window.scrollX - 260}px`,
    };
  }

  // Логика закрытия по клику вне компонента
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        state &&
        optionsRef.current &&
        !optionsRef.current.contains(event.target as Node)
      ) {
        setState(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [state, setState]);

  return (
    <Fragment>
      <div ref={activatorRef}>
        {children}
      </div>

      {state && createPortal(
        <div
          ref={optionsRef}
          className="absolute z-10 bg-white rounded-lg overflow-hidden shadow-xs w-64 border border-gray-200"
          style={getPositions(activatorRef.current!)}
        >
          {items.map((item) => (
            <div
              key={item.text}
              style={item.color ? { color: item.color } : {}}
              className={`px-4 py-2 cursor-pointer hover:bg-gray-200 active:bg-gray-300 transition duration-300`}
              onClick={() => {
                item.onSelect(item);
                setState(false);
              }}
            >
              {item.text}
            </div>
          ))}
        </div>,
        document.body
      )}
    </Fragment>
  );
};

export default ContextMenu;
