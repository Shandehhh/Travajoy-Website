import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Compass, MapPin, Navigation, Train } from 'lucide-react';
import { geoGraticule, geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';
import { useApp } from '../i18n/LanguageContext';
import { CountryId, DestinationInfo } from '../types/travel';
import { GRADIENTS } from '../styles/tokens';

const VIEW_W = 680;
const VIEW_H = 440;

const TARGET_COUNTRY_ISOS: Record<CountryId, Set<string>> = {
  'new-zealand': new Set(['554']),
  japan: new Set(['392']),
  'south-korea': new Set(['410']),
  europe: new Set([
    '250', '756', '380', '276', '040', '826', '724', '620', '528', '056',
    '442', '578', '752', '208', '246', '352', '372', '203', '616', '348',
    '191', '300', '705', '703',
  ]),
  australia: new Set(['036']),
  usa: new Set(['840']),
};

export const DestinationDetailMap: React.FC<{ destination: DestinationInfo }> = ({
  destination,
}) => {
  const { lang, navigate } = useApp();
  const spots = destination.featuredSpots;
  const [activeSpotId, setActiveSpotId] = useState<string>(spots[0]?.id || '');

  useEffect(() => {
    setActiveSpotId(destination.featuredSpots[0]?.id || '');
  }, [destination.id, destination.featuredSpots]);

  const activeIndex = Math.max(
    0,
    spots.findIndex((s) => s.id === activeSpotId)
  );
  const activeSpot = spots[activeIndex] || spots[0];

  const mapData = useMemo(() => {
    const topology = worldData as unknown as Parameters<typeof feature>[0];
    const countriesObj = (
      worldData as unknown as { objects: { countries: Parameters<typeof feature>[1] } }
    ).objects.countries;
    const allCountries = feature(topology, countriesObj) as unknown as GeoJSON.FeatureCollection;

    const { minLon, maxLon, minLat, maxLat } = destination.mapBounds;
    const boundsFeature: GeoJSON.Feature<GeoJSON.MultiPoint> = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'MultiPoint',
        coordinates: [
          [minLon, minLat],
          [maxLon, maxLat],
          [minLon, maxLat],
          [maxLon, minLat],
          ...spots.map((s) => s.lonLat),
        ],
      },
    };

    const projection = geoMercator()
      .fitExtent([[34, 34], [VIEW_W - 34, VIEW_H - 34]], boundsFeature)
      .clipExtent([[0, 0], [VIEW_W, VIEW_H]]);

    const pathGenerator = geoPath(projection);
    const graticuleStep = destination.id === 'south-korea' ? 2 : 5;
    const graticulePath = pathGenerator(geoGraticule().step([graticuleStep, graticuleStep])()) || '';

    const targetIsos = TARGET_COUNTRY_ISOS[destination.id];
    const landmassPaths = allCountries.features
      .filter((f) => String(f.id) !== '010')
      .map((f, idx) => {
        const d = pathGenerator(f) || '';
        const iso = String(f.id ?? '').padStart(3, '0');
        return {
          key: `${iso}-${idx}`,
          d,
          isTarget: targetIsos.has(iso),
        };
      })
      .filter((item) => item.d.length > 0);

    const plottedSpots = spots.map((spot, idx) => {
      const coords = projection(spot.lonLat) || [VIEW_W / 2, VIEW_H / 2];
      return {
        ...spot,
        num: idx + 1,
        x: coords[0],
        y: coords[1],
      };
    });

    const routeLine: GeoJSON.Feature<GeoJSON.LineString> = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates: spots.map((s) => s.lonLat),
      },
    };
    const routePath = pathGenerator(routeLine) || '';

    return {
      graticulePath,
      landmassPaths,
      plottedSpots,
      routePath,
    };
  }, [destination.id, destination.mapBounds, spots]);

  const activePlotted = mapData.plottedSpots[activeIndex] || mapData.plottedSpots[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left 7 cols: Natural Earth Regional Cartography */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#FF8A75]/25 bg-[#121316] p-4 text-[#FAFAFA] shadow-xl sm:p-5 lg:col-span-7"
        style={{ backgroundImage: GRADIENTS.darkMesh }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F3F4F6]/85">
            <Compass className="h-4 w-4 text-[#FF8A75]" aria-hidden="true" />
            <span>
              {lang === 'id'
                ? `Peta sebaran ${spots.length} destinasi unggulan di ${destination.name.id}`
                : `Interactive map of ${spots.length} key hubs in ${destination.name.en}`}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8A75]">
            {lang === 'id' ? 'Klik titik untuk detail' : 'Select pin for details'}
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#FF8A75]/18 bg-[#0D0F13]">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="block h-auto w-full select-none"
            role="img"
            aria-label={
              lang === 'id'
                ? `Peta interaktif wilayah ${destination.name.id}`
                : `Interactive regional map of ${destination.name.en}`
            }
          >
            <defs>
              <radialGradient id={`dest-ocean-${destination.id}`} cx="50%" cy="48%" r="68%">
                <stop offset="0%" stopColor="#261412" stopOpacity="0.52" />
                <stop offset="70%" stopColor="#121316" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#0A0B0E" stopOpacity="1" />
              </radialGradient>
            </defs>

            <rect x={0} y={0} width={VIEW_W} height={VIEW_H} fill={`url(#dest-ocean-${destination.id})`} />

            {mapData.graticulePath && (
              <path
                d={mapData.graticulePath}
                fill="none"
                stroke="#FF8A75"
                strokeOpacity={0.1}
                strokeWidth={0.65}
              />
            )}

            {/* Real Natural Earth landmasses */}
            <g>
              {mapData.landmassPaths.map((land) => (
                <path
                  key={land.key}
                  d={land.d}
                  fill={land.isTarget ? '#38120E' : '#1F2329'}
                  stroke={land.isTarget ? '#FF8A75' : '#3E444E'}
                  strokeOpacity={land.isTarget ? 0.65 : 0.45}
                  strokeWidth={land.isTarget ? 1.1 : 0.55}
                />
              ))}
            </g>

            {/* Suggested hub route sequence */}
            {mapData.routePath && (
              <path
                d={mapData.routePath}
                fill="none"
                stroke="#FF8A75"
                strokeWidth={1.6}
                strokeDasharray="5 5"
                strokeOpacity={0.68}
                strokeLinecap="round"
              />
            )}

            {/* Numbered interactive hub markers */}
            {mapData.plottedSpots.map((spot) => {
              const isActive = spot.id === activeSpot.id;
              return (
                <g
                  key={spot.id}
                  transform={`translate(${spot.x}, ${spot.y})`}
                  onClick={() => setActiveSpotId(spot.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveSpotId(spot.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${spot.num}. ${spot.name[lang]}`}
                  className="cursor-pointer focus:outline-none"
                >
                  {isActive && (
                    <circle r={20} fill="#E23D26" fillOpacity={0.25} stroke="#FF8A75" strokeWidth={1} />
                  )}
                  <circle
                    r={isActive ? 13 : 10.5}
                    fill={isActive ? '#CC2E18' : '#16191E'}
                    stroke={isActive ? '#FAFAFA' : '#FF8A75'}
                    strokeWidth={isActive ? 2 : 1.4}
                  />
                  <text
                    y={3.5}
                    textAnchor="middle"
                    fill="#FAFAFA"
                    fontSize={isActive ? 10.5 : 9.5}
                    fontWeight={700}
                    style={{ fontFamily: 'ui-monospace, monospace' }}
                  >
                    {spot.num}
                  </text>
                </g>
              );
            })}

            {/* Non-overlapping active callout tag anchored cleanly away from map edges */}
            {activePlotted && (() => {
              const showBelow = activePlotted.y < 70;
              const offsetY = showBelow ? 24 : -32;
              const anchorX = Math.max(95, Math.min(VIEW_W - 95, activePlotted.x));
              const pillW = Math.min(220, Math.max(124, activePlotted.name[lang].length * 7.4 + 28));
              return (
                <g transform={`translate(${anchorX}, ${activePlotted.y + offsetY})`} className="pointer-events-none">
                  <rect
                    x={-pillW / 2}
                    y={-12}
                    width={pillW}
                    height={22}
                    rx={6}
                    fill="#111111"
                    fillOpacity={0.94}
                    stroke="#FF8A75"
                    strokeWidth={1}
                  />
                  <text
                    y={3}
                    textAnchor="middle"
                    fill="#FAFAFA"
                    fontSize={10.5}
                    fontWeight={600}
                  >
                    {activePlotted.name[lang]}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Compact number legend strip beneath SVG */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {mapData.plottedSpots.map((spot) => {
            const isActive = spot.id === activeSpot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveSpotId(spot.id)}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors ${
                  isActive
                    ? 'border-[#FF8A75] bg-[#CC2E18] text-[#FAFAFA]'
                    : 'border-[#FAFAFA]/12 bg-[#1B1E24]/80 text-[#F3F4F6]/85 hover:border-[#FF8A75]/50'
                }`}
              >
                <span className="font-mono text-[10px] font-bold opacity-90">
                  {String(spot.num).padStart(2, '0')}
                </span>
                <span className="truncate font-medium">{spot.name[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right 5 cols: Active Sub-Destination Detailed Brief */}
      {activeSpot && (
        <div className="flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#111111]/8 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#CC2E18]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeSpot.areaLabel[lang]}</span>
              </div>
              <span className="tabular-nums font-mono text-xs font-semibold text-[#5A5F66]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(spots.length).padStart(2, '0')}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-[#111111]">
              {activeSpot.name[lang]}
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#F3F4F6]/75 p-3.5 text-xs">
              <div>
                <span className="block font-medium text-[#5A5F66]">
                  {lang === 'id' ? 'Saran lama tinggal' : 'Ideal stay'}
                </span>
                <span className="tabular-nums mt-0.5 block font-semibold text-[#111111]">
                  {activeSpot.recommendedNights[lang]}
                </span>
              </div>
              <div>
                <span className="block font-medium text-[#5A5F66]">
                  {lang === 'id' ? 'Cocok untuk' : 'Best for'}
                </span>
                <span className="mt-0.5 block font-semibold text-[#111111]">
                  {activeSpot.bestFor[lang]}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#5A5F66]">
              {activeSpot.summary[lang]}
            </p>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#CC2E18]/15 bg-[#FDECE8]/45 p-3.5 text-xs leading-relaxed text-[#111111]">
              <Train className="mt-0.5 h-4 w-4 shrink-0 text-[#CC2E18]" aria-hidden="true" />
              <div>
                <span className="font-semibold text-[#CC2E18]">
                  {lang === 'id' ? 'Akses & catatan rute: ' : 'Access & routing note: '}
                </span>
                <span>{activeSpot.accessNote[lang]}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#111111]/8 pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveSpotId(spots[(activeIndex - 1 + spots.length) % spots.length].id)
                }
                className="min-h-[36px] rounded-lg border border-[#111111]/15 px-3 text-xs font-semibold text-[#111111] transition-colors hover:border-[#CC2E18] hover:text-[#CC2E18]"
              >
                {lang === 'id' ? 'Sebelumnya' : 'Prev'}
              </button>
              <button
                type="button"
                onClick={() => setActiveSpotId(spots[(activeIndex + 1) % spots.length].id)}
                className="min-h-[36px] rounded-lg border border-[#111111]/15 px-3 text-xs font-semibold text-[#111111] transition-colors hover:border-[#CC2E18] hover:text-[#CC2E18]"
              >
                {lang === 'id' ? 'Berikutnya' : 'Next'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate(`rancang-trip?country=${destination.id}`)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#CC2E18] px-4 py-2 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#1B1E24]"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'id' ? 'Masukkan ke rute saya' : 'Include in my trip'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
