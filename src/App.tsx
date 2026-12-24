import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Menu, RotateCcw } from 'lucide-react';
import { CalculatorId, MENU_ITEMS } from './types/calculator';
import {
  BendCalculationsScreen,
  BendParams,
} from './components/screens/BendCalculationsScreen';
import { AngleParams, AngleScreen } from './components/screens/AngleScreen';
import {
  UChannelParams,
  UChannelScreen,
} from './components/screens/UChannelScreen';
import {
  LeafBrakeParams,
  LeafBrakeScreen,
} from './components/screens/LeafBrakeScreen';
import {
  HolesOnCircleScreen,
  HolesParams,
} from './components/screens/HolesOnCircleScreen';
import { AluminumRadiusScreen } from './components/screens/AluminumRadiusScreen';
import {
  OfflineIndicator,
  PWAInstallButton,
} from './components/PWAInstallButton';
import { DEFAULT_K_FACTOR } from './utils/bendMath';
import { assetUrl } from './utils/assetUrl';

const DEFAULT_BEND: BendParams = {
  t: 0.04,
  r: 0.094,
  a: 90.0,
  k: DEFAULT_K_FACTOR,
};
const DEFAULT_ANGLE: AngleParams = {
  t: 0.04,
  r: 0.094,
  a: 90.0,
  leg1: 0.75,
  leg2: 1.5,
};
const DEFAULT_UCHANNEL: UChannelParams = {
  t: 0.04,
  r: 0.094,
  a1: 90.0,
  a2: 90.0,
  leg1: 0.75,
  leg2: 1.5,
  leg3: 0.75,
};
const DEFAULT_LEAF_BRAKE: LeafBrakeParams = {
  t: 0.04,
  r: 0.094,
  a: 90.0,
  leg1: 0.75,
  leg2: 1.5,
};
const DEFAULT_HOLES: HolesParams = { r: 1.25, h: 8 };

const STORAGE_KEY = 'sheet-metal-bend-calc-v3';

interface SavedState {
  bend: BendParams;
  angle: AngleParams;
  uChannel: UChannelParams;
  leafBrake: LeafBrakeParams;
  holes: HolesParams;
  sharedKFactor: number;
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        bend: DEFAULT_BEND,
        angle: DEFAULT_ANGLE,
        uChannel: DEFAULT_UCHANNEL,
        leafBrake: DEFAULT_LEAF_BRAKE,
        holes: DEFAULT_HOLES,
        sharedKFactor: DEFAULT_K_FACTOR,
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    const parsedSharedK =
      typeof parsed.sharedKFactor === 'number' &&
      Number.isFinite(parsed.sharedKFactor)
        ? parsed.sharedKFactor
        : DEFAULT_K_FACTOR;
    return {
      bend: { ...DEFAULT_BEND, ...parsed.bend },
      angle: { ...DEFAULT_ANGLE, ...parsed.angle },
      uChannel: { ...DEFAULT_UCHANNEL, ...parsed.uChannel },
      leafBrake: { ...DEFAULT_LEAF_BRAKE, ...parsed.leafBrake },
      holes: { ...DEFAULT_HOLES, ...parsed.holes },
      sharedKFactor: parsedSharedK,
    };
  } catch {
    return {
      bend: DEFAULT_BEND,
      angle: DEFAULT_ANGLE,
      uChannel: DEFAULT_UCHANNEL,
      leafBrake: DEFAULT_LEAF_BRAKE,
      holes: DEFAULT_HOLES,
      sharedKFactor: DEFAULT_K_FACTOR,
    };
  }
}

interface NavHistoryState {
  mobileView?: 'menu' | 'detail';
  activeId?: CalculatorId;
}

function getInitialNavState(): {
  activeId: CalculatorId;
  mobileView: 'menu' | 'detail';
} {
  if (typeof window !== 'undefined') {
    const state = window.history.state as NavHistoryState | null;
    const isValidId =
      state?.activeId &&
      MENU_ITEMS.some((item) => item.id === state.activeId);
    if (state?.mobileView === 'detail' || state?.mobileView === 'menu') {
      return {
        activeId: isValidId ? state.activeId! : 'angle',
        mobileView: state.mobileView,
      };
    }
  }
  return { activeId: 'angle', mobileView: 'menu' };
}

export default function App() {
  const [activeId, setActiveId] = useState<CalculatorId>(
    () => getInitialNavState().activeId
  );
  const [mobileView, setMobileView] = useState<'menu' | 'detail'>(
    () => getInitialNavState().mobileView
  );
  const [lastPickedId, setLastPickedId] = useState<CalculatorId | null>(() => {
    const initial = getInitialNavState();
    return initial.mobileView === 'detail' ? initial.activeId : null;
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [resetVersion, setResetVersion] = useState(0);

  useEffect(() => {
    const state = window.history.state as NavHistoryState | null;
    if (!state?.mobileView) {
      window.history.replaceState(
        { mobileView: 'menu' } satisfies NavHistoryState,
        ''
      );
    }

    const handlePopState = (event: PopStateEvent) => {
      const nextState = event.state as NavHistoryState | null;
      if (nextState?.mobileView === 'detail') {
        if (
          nextState.activeId &&
          MENU_ITEMS.some((item) => item.id === nextState.activeId)
        ) {
          setActiveId(nextState.activeId);
          setLastPickedId(nextState.activeId);
        }
        setMobileView('detail');
      } else {
        setMobileView('menu');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [bendParams, setBendParams] = useState<BendParams>(
    () => loadSavedState().bend
  );
  const [angleParams, setAngleParams] = useState<AngleParams>(
    () => loadSavedState().angle
  );
  const [uChannelParams, setUChannelParams] = useState<UChannelParams>(
    () => loadSavedState().uChannel
  );
  const [leafBrakeParams, setLeafBrakeParams] = useState<LeafBrakeParams>(
    () => loadSavedState().leafBrake
  );
  const [holesParams, setHolesParams] = useState<HolesParams>(
    () => loadSavedState().holes
  );
  const [sharedKFactor, setSharedKFactor] = useState<number>(
    () => loadSavedState().sharedKFactor
  );

  useEffect(() => {
    try {
      const payload: SavedState = {
        bend: bendParams,
        angle: angleParams,
        uChannel: uChannelParams,
        leafBrake: leafBrakeParams,
        holes: holesParams,
        sharedKFactor,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    bendParams,
    angleParams,
    uChannelParams,
    leafBrakeParams,
    holesParams,
    sharedKFactor,
  ]);

  const activeItem =
    MENU_ITEMS.find((item) => item.id === activeId) ?? MENU_ITEMS[0];

  const handleSelectMenu = (id: CalculatorId) => {
    setActiveId(id);
    setLastPickedId(id);
    if (window.innerWidth < 768) {
      const nextState: NavHistoryState = {
        mobileView: 'detail',
        activeId: id,
      };
      if (mobileView === 'menu') {
        window.history.pushState(nextState, '');
      } else {
        window.history.replaceState(nextState, '');
      }
    }
    setMobileView('detail');
  };

  const handleResetActive = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    if (activeId === 'bend-calculations') setBendParams({ ...DEFAULT_BEND });
    else if (activeId === 'angle') setAngleParams({ ...DEFAULT_ANGLE });
    else if (activeId === 'u-channel')
      setUChannelParams({ ...DEFAULT_UCHANNEL });
    else if (activeId === 'leaf-brake')
      setLeafBrakeParams({ ...DEFAULT_LEAF_BRAKE });
    else if (activeId === 'holes-on-circle')
      setHolesParams({ ...DEFAULT_HOLES });
    setResetVersion((v) => v + 1);
  };

  const handleApplyAluminumPreset = (thickness: number, radius: number) => {
    setBendParams((prev) => ({ ...prev, t: thickness, r: radius }));
    setAngleParams((prev) => ({ ...prev, t: thickness, r: radius }));
    setUChannelParams((prev) => ({ ...prev, t: thickness, r: radius }));
    setLeafBrakeParams((prev) => ({ ...prev, t: thickness, r: radius }));
  };

  const handleResetSharedKFactor = () => {
    setSharedKFactor(DEFAULT_K_FACTOR);
  };

  return (
    <div className="min-h-screen bg-[#e2e2e2] text-[#1f1f1f] flex flex-col md:flex-row">
      {/* Left Navigation Sidebar (Desktop always visible when sidebarOpen, Mobile shown when mobileView === 'menu') */}
      <aside
        className={`${
          mobileView === 'menu' ? 'flex' : 'hidden'
        } ${
          sidebarOpen ? 'md:flex' : 'md:hidden'
        } w-full md:w-80 lg:w-[340px] shrink-0 flex-col bg-[#e2e2e2] md:border-r md:border-[#c8c8c8] min-h-screen`}
      >
        {/* Menu Header Bar */}
        <header className="sticky top-0 z-20 h-12 bg-[#0a74d4] text-white flex items-center justify-between px-3 shrink-0 shadow-[0_1px_0_rgba(0,0,0,0.08)]">
          <button
            type="button"
            onClick={() => {
              if (window.innerWidth >= 768) {
                setSidebarOpen((prev) => !prev);
              } else {
                const current = window.history.state as NavHistoryState | null;
                if (current?.mobileView !== 'detail') {
                  window.history.pushState(
                    { mobileView: 'detail', activeId } satisfies NavHistoryState,
                    ''
                  );
                }
                setMobileView('detail');
              }
            }}
            aria-label="Toggle menu"
            className="min-w-[44px] min-h-[44px] -ml-1.5 flex items-center justify-center rounded hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Menu className="w-6 h-6 stroke-[2.1]" />
          </button>
          <div className="flex items-center gap-2">
            <img
              src={assetUrl('pwa-192x192.png')}
              alt="Bend Calculator icon"
              className="w-6 h-6 shrink-0"
            />
            <h1 className="text-[17px] font-normal tracking-tight whitespace-nowrap">
              Menu
            </h1>
          </div>
          <div className="min-w-[44px] flex justify-end">
            <PWAInstallButton variant="header" />
          </div>
        </header>

        {/* Menu List Items */}
        <nav aria-label="Calculator menu" className="flex-1 bg-[#e2e2e2]">
          {MENU_ITEMS.map((item) => {
            const isDesktopActive = item.id === activeId;
            const isMobileActive = item.id === lastPickedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectMenu(item.id)}
                className={`w-full flex items-center justify-between min-h-[54px] px-4 text-left border-b border-[#d4d4d4] transition-colors cursor-pointer ${
                  isMobileActive
                    ? 'bg-[#ffffff] text-[#111111] font-medium'
                    : 'bg-[#f5f5f5] hover:bg-[#eeeeee] text-[#222222] font-normal'
                } ${
                  isDesktopActive
                    ? 'md:bg-[#eaf2fb] md:hover:bg-[#eaf2fb] md:text-[#111111] md:font-medium'
                    : 'md:bg-[#f5f5f5] md:hover:bg-[#eeeeee] md:text-[#222222] md:font-normal'
                }`}
              >
                <span className="text-[16px] pr-3 leading-snug">
                  {item.title}
                </span>
                <ChevronRight
                  className={`w-5 h-5 shrink-0 ${
                    isMobileActive ? 'text-[#0a74d4]' : 'text-[#b5b5b5]'
                  } ${
                    isDesktopActive ? 'md:text-[#0a74d4]' : 'md:text-[#b5b5b5]'
                  }`}
                />
              </button>
            );
          })}
          <PWAInstallButton variant="row" />
        </nav>
      </aside>

      {/* Main Calculator / Reference Workspace */}
      <main
        className={`${
          mobileView === 'detail' ? 'flex' : 'hidden'
        } md:flex flex-1 min-w-0 flex-col bg-[#e2e2e2] min-h-screen`}
      >
        {/* Top Blue Header Bar */}
        <header className="sticky top-0 z-20 h-12 bg-[#0a74d4] text-white flex items-center justify-between px-2 sm:px-3 shrink-0 shadow-[0_1px_0_rgba(0,0,0,0.08)]">
          {/* Left slot: < Menu on mobile, or Menu toggle when sidebar is collapsed on desktop */}
          <div className="flex items-center min-w-[84px]">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 768) {
                  const current = window.history.state as NavHistoryState | null;
                  if (current?.mobileView === 'detail') {
                    window.history.back();
                  } else {
                    setMobileView('menu');
                  }
                } else {
                  setSidebarOpen((prev) => !prev);
                }
              }}
              className="min-h-[44px] px-2 -ml-1 flex items-center gap-0.5 text-[16px] font-normal text-white hover:bg-white/10 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {sidebarOpen ? (
                <>
                  <ChevronLeft className="w-5 h-5 stroke-[2.2] md:hidden" />
                  <Menu className="w-5 h-5 stroke-[2.1] hidden md:block mr-1.5" />
                  <span>Menu</span>
                </>
              ) : (
                <>
                  <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>

          {/* Center Title */}
          <h2 className="text-[17px] font-normal tracking-tight text-center truncate px-2">
            {activeItem.title}
          </h2>

          {/* Right Action: Reset defaults for numeric calculators */}
          <div className="flex items-center justify-end min-w-[84px]">
            {activeId !== 'aluminum-radius' && (
              <button
                type="button"
                onClick={handleResetActive}
                title="Reset to default dimensions"
                className="min-h-[40px] px-2.5 flex items-center gap-1.5 text-[13px] font-normal text-white/90 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Content Frame */}
        <div className="flex-1 w-full overflow-y-auto">
          <div
            key={`${activeId}-${resetVersion}`}
            className={
              activeId === 'aluminum-radius'
                ? 'w-full max-w-6xl mx-auto md:my-5 md:border md:border-[#c8c8c8] md:shadow-xs'
                : 'w-full max-w-2xl mx-auto md:my-5 md:border md:border-[#c8c8c8] md:shadow-xs'
            }
          >
            {activeId === 'bend-calculations' && (
              <BendCalculationsScreen
                params={bendParams}
                sharedKFactor={sharedKFactor}
                onChange={setBendParams}
                onApplySharedKFactor={setSharedKFactor}
                onResetSharedKFactor={handleResetSharedKFactor}
              />
            )}
            {activeId === 'angle' && (
              <AngleScreen
                params={angleParams}
                kFactor={sharedKFactor}
                onChange={setAngleParams}
                onResetKFactor={handleResetSharedKFactor}
              />
            )}
            {activeId === 'u-channel' && (
              <UChannelScreen
                params={uChannelParams}
                kFactor={sharedKFactor}
                onChange={setUChannelParams}
                onResetKFactor={handleResetSharedKFactor}
              />
            )}
            {activeId === 'leaf-brake' && (
              <LeafBrakeScreen
                params={leafBrakeParams}
                kFactor={sharedKFactor}
                onChange={setLeafBrakeParams}
                onResetKFactor={handleResetSharedKFactor}
              />
            )}
            {activeId === 'holes-on-circle' && (
              <HolesOnCircleScreen
                params={holesParams}
                onChange={setHolesParams}
              />
            )}
            {activeId === 'aluminum-radius' && (
              <AluminumRadiusScreen
                onApplyToCalculators={handleApplyAluminumPreset}
              />
            )}
          </div>
        </div>
      </main>

      <OfflineIndicator />
    </div>
  );
}
