import React, { useRef, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Plane, Receipt, Laptop, HelpCircle } from 'lucide-react';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(390);

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/travel-budget', icon: Plane, label: 'Travel' },
    { path: '/expenses', icon: Receipt, label: 'Expenses' },
    { path: '/devices', icon: Laptop, label: 'Devices' },
    { path: '/support', icon: HelpCircle, label: 'Support' },
  ];

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const activeIndex = navItems.findIndex(item => item.path === location.pathname);
  const itemWidth = containerWidth / navItems.length;

  // ── Geometry ──
  const buttonSize = 52;
  const buttonHalf = buttonSize / 2;
  const gap = 5;                          // spacing between circle edge & cutout edge
  const R = buttonHalf + gap;             // arc radius matches button + gap

  // Floating button position: centered above its slot
  const buttonLeft = (activeIndex * itemWidth) + (itemWidth / 2) - buttonHalf;

  /**
   * SVG path: white rectangle with a semicircular notch cut INTO the top edge.
   *
   * Coordinate system:
   *   y = 0  → flat top of bar
   *   y = R  → deepest point of the semicircular notch (below bar top)
   *   y = 80 → bottom of bar
   *
   * The arc goes from (center-R, 0) to (center+R, 0) and dips DOWN to y=R.
   * Using sweep-flag=0 makes the arc curve downward when going left→right.
   */
  const getCurvePath = (index: number) => {
    const cx = (index * itemWidth) + (itemWidth / 2);
    const arcLeft = cx - R;
    const arcRight = cx + R;

    return [
      `M 0,0`,
      `L ${arcLeft},0`,
      // Arc curving DOWNWARD: sweep-flag=0 dips below the start/end y
      `A ${R},${R} 0 0 0 ${arcRight},0`,
      `L ${containerWidth},0`,
      `L ${containerWidth},80`,
      `L 0,80`,
      `Z`,
    ].join(' ');
  };

  // The viewBox needs extra space at top so the bar's y=0 isn't clipped.
  // We shift everything down by R so the notch zone (y=0 to y=R) and
  // bar body (y=0 to y=80) all fit. Total height = 80.
  // The SVG element itself is taller to accommodate the floating button area.

  return (
    <div ref={containerRef} className="fixed bottom-0 w-full max-w-iphone z-50">
      {/* Floating active button */}
      <div
        className="absolute transition-all duration-500 ease-in-out"
        style={{
          left: `${buttonLeft}px`,
          bottom: 48,
          zIndex: 30,
        }}
      >
        <button
          onClick={() => navigate(navItems[activeIndex]?.path || '/')}
          className="rounded-full bg-gradient-to-br from-yale-600 via-yale-700 to-oxford-800 flex items-center justify-center hover:scale-105 transition-transform duration-300 ring-[3px] ring-white/80"
          style={{
            width: buttonSize,
            height: buttonSize,
            boxShadow:
              '0 10px 25px -5px rgba(26,54,93,0.45), 0 4px 12px -2px rgba(38,69,103,0.25), 0 0 0 1px rgba(26,54,93,0.08)',
          }}
        >
          {React.createElement(navItems[activeIndex]?.icon || Home, {
            size: 22,
            className: 'text-white',
            strokeWidth: 2.5,
          })}
        </button>
      </div>

      {/* White bar with semicircular cutout */}
      <div className="relative" style={{ height: 72 }}>
        <svg
          className="absolute inset-0 w-full h-full overflow-visible"
          viewBox={`0 0 ${containerWidth} 80`}
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ filter: 'drop-shadow(0 -4px 12px rgba(26,54,93,0.08)) drop-shadow(0 -1px 3px rgba(0,0,0,0.04))' }}
        >
          <path
            d={getCurvePath(activeIndex)}
            fill="white"
            className="transition-all duration-500 ease-in-out"
          />
        </svg>

        {/* Navigation items */}
        <div className="absolute inset-0 flex items-end pb-4" style={{ zIndex: 10 }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => !isActive && navigate(item.path)}
                style={{ width: `${itemWidth}px` }}
                className="flex flex-col items-center justify-center gap-1 transition-all duration-300"
              >
                {!isActive ? (
                  <>
                    <Icon
                      size={23}
                      className="text-neutral-800 transition-colors duration-300"
                      strokeWidth={1.8}
                    />
                    <span className="text-[10px] font-semibold tracking-wide text-neutral-800 transition-colors duration-300">
                      {item.label}
                    </span>
                  </>
                ) : (
                  <div className="w-6 h-10" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BottomNav;
