import { useEffect, useState } from 'react';

function getColumnCount(): number {
  if (typeof window === 'undefined') return 3;
  if (window.matchMedia('(min-width: 1024px)').matches) return 3;
  if (window.matchMedia('(min-width: 640px)').matches) return 2;
  return 1;
}

export function useColumnCount(): number {
  const [columns, setColumns] = useState<number>(getColumnCount);

  useEffect(() => {
    const lgQuery = window.matchMedia('(min-width: 1024px)');
    const smQuery = window.matchMedia('(min-width: 640px)');

    const update = () => setColumns(getColumnCount());
    update();

    lgQuery.addEventListener('change', update);
    smQuery.addEventListener('change', update);
    return () => {
      lgQuery.removeEventListener('change', update);
      smQuery.removeEventListener('change', update);
    };
  }, []);

  return columns;
}
