import { useMemo } from 'react';

const useOpts = () => {
  const isMobile = window.innerWidth < 812 || (navigator.hardwareConcurrency || 8) <= 4;
  const OPTS = useMemo(
    () => ({
      intensity: 5,
      force: 1,
      curl: 1,
      radius: isMobile ? 0.11 : 0.14,
      swirl: isMobile ? 4 : 8,

      pressure: 0.8,
      densityDissipation: isMobile ? 0.92 : 0.965,
      velocityDissipation: 0.93,

      fluidColor: '#f0f4f1',
      backgroundColor: '#070410',

      showBackground: false,

      dyeRes: isMobile ? 96 : 224,
      simRes: isMobile ? 32 : 64,
    }),
    [],
  );
  return OPTS;
};
export default useOpts;
