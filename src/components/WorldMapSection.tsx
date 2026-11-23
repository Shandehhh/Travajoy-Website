import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Compass, ZoomIn, ZoomOut } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { geoDistance, geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { getPackagesByCountry } from '../data/packages';
import { formatTripDate, getOpenTripsForCountry } from '../data/openTrips';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import { EASE_EDITORIAL, useMotionCapabilities } from '../motion/presets';
import { CountryId } from '../types/travel';
import { CountryLineArt } from './CountryLineArt';
import { EyebrowLabel, RouteCodePill } from './Motifs';

interface DestinationGeoSpec {
  id: CountryId;
  lonLat: [number, number];
  dx: number;
  dy: number;
  textAnchor: 'start' | 'middle' | 'end';
  approxHours: { id: string; en: string };
}

const ORIGIN_LON_LAT: [number, number] = [106.8456, -6.2088]; // Jakarta (CGK)

const DESTINATION_SPECS: DestinationGeoSpec[] = [
  {
    id: 'europe',
    lonLat: [8.5417, 47.3769],
    dx: 0,
    dy: -16,
    textAnchor: 'middle',
    approxHours: { id: '~15–17 jam (1 transit)', en: '~15–17h (1 stop)' },
  },
  {
    id: 'south-korea',
    lonLat: [126.978, 37.5665],
    dx: -12,
    dy: -14,
    textAnchor: 'end',
    approxHours: { id: '~7 jam langsung', en: '~7h nonstop' },
  },
  {
    id: 'japan',
    lonLat: [139.6917, 35.6895],
    dx: 12,
    dy: -12,
    textAnchor: 'start',
    approxHours: { id: '~7 jam 15 mnt', en: '~7h 15m nonstop' },
  },
  {
    id: 'australia',
    lonLat: [151.2093, -33.8688],
    dx: -12,
    dy: 16,
    textAnchor: 'end',
    approxHours: { id: '~7 jam langsung', en: '~7h nonstop' },
  },
  {
    id: 'new-zealand',
    lonLat: [174.7633, -36.8485],
    dx: 12,
    dy: 16,
    textAnchor: 'start',
    approxHours: { id: '~9–10 jam', en: '~9–10h flight' },
  },
  {
    id: 'usa',
    lonLat: [-118.2437, 34.0522],
    dx: 0,
    dy: -16,
    textAnchor: 'middle',
    approxHours: { id: '~19–22 jam (1 transit)', en: '~19–22h (1 stop)' },
  },
];

// ISO numeric codes matching Natural Earth countries-110m.json
const INDONESIA_ISO = '360';
const EUROPE_ISOS = new Set([
  '250', '756', '380', '276', '040', '826', '724', '620', '528', '056',
  '442', '578', '752', '208', '246', '352', '372', '203', '616', '348',
  '191', '300', '705', '703',
]);

function getCountryRegion(isoId: string | number | undefined): CountryId | 'indonesia' | null {
  const id = String(isoId ?? '').padStart(3, '0');
  if (id === INDONESIA_ISO) return 'indonesia';
  if (id === '392') return 'japan';
  if (id === '410') return 'south-korea';
  if (id === '036') return 'australia';
  if (id === '554') return 'new-zealand';
  if (id === '840') return 'usa';
  if (EUROPE_ISOS.has(id)) return 'europe';
  return null;
}

const VIEW_W = 960;
const VIEW_H = 476;

export const WorldMapSection: React.FC = () => {
  const { lang, dict, navigate, toUrl } = useApp();
  const { prefersReduced } = useMotionCapabilities();
  const [selectedId, setSelectedId] = useState<CountryId>('japan');
  const [hoveredId, setHoveredId] = useState<CountryId | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const selectedDest = DESTINATIONS.find((d) => d.id === selectedId) || DESTINATIONS[0];
  const topPackages = getPackagesByCountry(selectedId).slice(0, 2);
  const nextOpen = getOpenTripsForCountry(selectedId)[0];

  const cartography = useMemo(() => {
    const topology = worldData as unknown as Parameters<typeof feature>[0];
    const countriesObj = (
      worldData as unknown as { objects: { countries: Parameters<typeof feature>[1] } }
    ).objects.countries;
    const allCountries = feature(topology, countriesObj) as unknown as GeoJSON.FeatureCollection;

    // Exclude Antarctica ('010') so inhabited continents fill the frame generously
    const inhabitedFeatures = allCountries.features.filter((f) => String(f.id) !== '010');
    const inhabitedCollection: GeoJSON.FeatureCollection = {
      type: 'FeatureCollection',
      features: inhabitedFeatures,
    };

    // Centered around 152°E so Indonesia sits at the visual heart and all 6 regions + Pacific/Eurasia arcs fit without edge cuts
    const projection = geoNaturalEarth1()
      .rotate([-152, 0])
      .fitExtent([[18, 20], [VIEW_W - 18, VIEW_H - 18]], inhabitedCollection);

    const pathGenerator = geoPath(projection);
    const spherePath = pathGenerator({ type: 'Sphere' }) || '';
    const graticulePath = pathGenerator(geoGraticule10()) || '';

    const countryPaths = inhabitedFeatures.map((f, idx) => ({
      key: `${String(f.id ?? idx)}-${idx}`,
      d: pathGenerator(f) || '',
      region: getCountryRegion(f.id),
      name: (f.properties as { name?: string } | null)?.name || '',
    }));

    const originXY = projection(ORIGIN_LON_LAT) || [351, 298];

    const routes = DESTINATION_SPECS.map((spec) => {
      const targetXY = projection(spec.lonLat) || [0, 0];
      const arcFeature: GeoJSON.Feature<GeoJSON.LineString> = {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: [ORIGIN_LON_LAT, spec.lonLat],
        },
      };
      const arcPath = pathGenerator(arcFeature) || '';
      const distanceKm = Math.round(geoDistance(ORIGIN_LON_LAT, spec.lonLat) * 6371);

      return {
        ...spec,
        x: targetXY[0],
        y: targetXY[1],
        arcPath,
        distanceKm,
      };
    });

    return {
      spherePath,
      graticulePath,
      countryPaths,
      originXY,
      routes,
    };
  }, []);

  const activeRoute = cartography.routes.find((r) => r.id === selectedId) || cartography.routes[0];

  // Smooth zoom transform focusing midway between CGK origin and the active destination
  const zoomTransform = useMemo(() => {
    if (!zoomed) {
      return { scale: 1, x: 0, y: 0 };
    }
    const scale = 1.65;
    const focusX = (cartography.originXY[0] + activeRoute.x) / 2;
    const focusY = (cartography.originXY[1] + activeRoute.y) / 2;
    const rawTx = VIEW_W / 2 - focusX * scale;
    const rawTy = VIEW_H / 2 - focusY * scale;
    const minTx = VIEW_W - VIEW_W * scale;
    const minTy = VIEW_H - VIEW_H * scale;
    return {
      scale,
      x: Math.min(0, Math.max(minTx, rawTx)),
      y: Math.min(0, Math.max(minTy, rawTy)),
    };
  }, [zoomed, cartography.originXY, activeRoute.x, activeRoute.y]);

  const formatKm = (km: number) => km.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US');

  return (
    <section
      className="relative overflow-hidden bg-[#2B0B08] py-16 text-[#FFF8F0] lg:py-24"
      style={{ backgroundImage: GRADIENTS.darkMesh }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <EyebrowLabel tone="champagne">
              {lang === 'id' ? 'Jangkauan Rute Dari Indonesia' : 'Routes From Jakarta & Bali'}
            </EyebrowLabel>
            <h2
              className="mt-2 font-semibold text-[#FFF8F0]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              {lang === 'id' ? (
                <>
                  Enam wilayah yang kami{' '}
                  <em className="font-normal italic text-[#E5B466]">pegang langsung</em>
                </>
              ) : (
                <>
                  Six regions we know{' '}
                  <em className="font-normal italic text-[#E5B466]">firsthand</em>
                </>
              )}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#FCE8E0]/80">
            {lang === 'id'
              ? 'Klik langsung negara di peta atau pilih rute di bawah untuk melihat jarak penerbangan, kode bandara, dan jadwal terdekat.'
              : 'Click any highlighted region or destination pin to inspect great-circle distance, gateway codes, and upcoming departures.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Real Natural Earth SVG Atlas */}
          <div className="relative rounded-2xl border border-[#E5B466]/22 bg-[#1D0604]/75 p-3.5 shadow-[0_24px_50px_-14px_rgba(15,3,2,0.65)] backdrop-blur-sm sm:p-5 lg:col-span-7">
            {/* Top atlas telemetry strip */}
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-[#FCE8E0]/80">
                <Compass className="h-3.5 w-3.5 text-[#E5B466]" aria-hidden="true" />
                <span className="tabular-nums font-mono">
                  CGK → {AIRPORT_CODES[activeRoute.id]} · ~{formatKm(activeRoute.distanceKm)} km ·{' '}
                  {activeRoute.approxHours[lang]}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-[#E5B466]/30 bg-[#2B0B08]/90 px-2.5 py-1 text-[11px] font-medium text-[#FEEDD6] transition-colors hover:border-[#E5B466] hover:bg-[#7C180D]"
                aria-pressed={zoomed}
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5 text-[#E5B466]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Lihat Dunia' : 'Full Atlas'}</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5 text-[#E5B466]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Perbesar Rute' : 'Focus Route'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E5B466]/15 bg-[#240806]">
              <svg
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                className="block h-auto w-full select-none"
                role="img"
                aria-label={
                  lang === 'id'
                    ? 'Peta dunia Travajoy dari Indonesia ke 6 wilayah tujuan'
                    : 'Travajoy world route atlas from Indonesia to 6 destination regions'
                }
              >
                <defs>
                  <clipPath id="travajoy-atlas-sphere">
                    <path d={cartography.spherePath} />
                  </clipPath>
                  <radialGradient id="travajoy-ocean-grad" cx="46%" cy="50%" r="65%">
                    <stop offset="0%" stopColor="#4A110B" stopOpacity="0.55" />
                    <stop offset="65%" stopColor="#2B0B08" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#170403" stopOpacity="0.98" />
                  </radialGradient>
                </defs>

                <motion.g
                  animate={{
                    scale: zoomTransform.scale,
                    x: zoomTransform.x,
                    y: zoomTransform.y,
                  }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.55, ease: EASE_EDITORIAL }
                  }
                  style={{ transformOrigin: '0px 0px' }}
                >
                  {/* Ocean sphere backdrop */}
                  <path
                    d={cartography.spherePath}
                    fill="url(#travajoy-ocean-grad)"
                    stroke="rgba(229, 180, 102, 0.25)"
                    strokeWidth="1"
                  />

                  {/* Curved Natural Earth latitude/longitude graticules */}
                  <g clipPath="url(#travajoy-atlas-sphere)">
                    <path
                      d={cartography.graticulePath}
                      fill="none"
                      stroke="rgba(229, 180, 102, 0.09)"
                      strokeWidth="0.65"
                      strokeDasharray="2 3"
                    />

                    {/* Real Natural Earth country polygons */}
                    <g>
                      {cartography.countryPaths.map((c) => {
                        const isIndo = c.region === 'indonesia';
                        const isRegion = c.region && c.region !== 'indonesia';
                        const isSelectedRegion = c.region === selectedId;
                        const isHoveredRegion = c.region === hoveredId;

                        let fill = 'rgba(255, 248, 240, 0.10)';
                        let stroke = 'rgba(229, 180, 102, 0.16)';
                        let strokeWidth = 0.45;

                        if (isIndo) {
                          fill = 'rgba(254, 237, 214, 0.34)';
                          stroke = 'rgba(229, 180, 102, 0.72)';
                          strokeWidth = 0.85;
                        } else if (isSelectedRegion) {
                          fill = 'rgba(229, 180, 102, 0.42)';
                          stroke = '#E5B466';
                          strokeWidth = 0.95;
                        } else if (isHoveredRegion) {
                          fill = 'rgba(226, 61, 38, 0.52)';
                          stroke = '#FEEDD6';
                          strokeWidth = 0.85;
                        } else if (isRegion) {
                          fill = 'rgba(226, 61, 38, 0.26)';
                          stroke = 'rgba(254, 237, 214, 0.34)';
                          strokeWidth = 0.6;
                        }

                        return (
                          <path
                            key={c.key}
                            d={c.d}
                            fill={fill}
                            stroke={stroke}
                            strokeWidth={strokeWidth}
                            onClick={
                              isRegion
                                ? () => setSelectedId(c.region as CountryId)
                                : undefined
                            }
                            onMouseEnter={
                              isRegion
                                ? () => setHoveredId(c.region as CountryId)
                                : undefined
                            }
                            onMouseLeave={
                              isRegion ? () => setHoveredId(null) : undefined
                            }
                            className={
                              isRegion
                                ? 'cursor-pointer transition-colors duration-200'
                                : undefined
                            }
                          >
                            <title>{c.name}</title>
                          </path>
                        );
                      })}
                    </g>

                    {/* Real spherical Great-Circle geodesic arcs */}
                    {cartography.routes.map((route) => {
                      const isSelected = route.id === selectedId;
                      return (
                        <g key={`arc-${route.id}`}>
                          {isSelected && (
                            <path
                              d={route.arcPath}
                              fill="none"
                              stroke="rgba(226, 61, 38, 0.42)"
                              strokeWidth="5"
                              strokeLinecap="round"
                            />
                          )}
                          <motion.path
                            d={route.arcPath}
                            fill="none"
                            stroke={
                              isSelected ? '#E5B466' : 'rgba(254, 237, 214, 0.24)'
                            }
                            strokeWidth={isSelected ? 2 : 0.95}
                            strokeDasharray={isSelected ? '5 4' : '2.5 4'}
                            strokeLinecap="round"
                            initial={
                              prefersReduced ? false : { pathLength: 0, opacity: 0.35 }
                            }
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
                          />
                        </g>
                      );
                    })}
                  </g>

                  {/* Origin Marker: Jakarta / Bali */}
                  <g className="pointer-events-none">
                    <circle
                      cx={cartography.originXY[0]}
                      cy={cartography.originXY[1]}
                      r="5.5"
                      fill="#FEEDD6"
                      stroke="#E23D26"
                      strokeWidth="2.2"
                    />
                    <g
                      transform={`translate(${cartography.originXY[0] - 8}, ${cartography.originXY[1] + 10})`}
                    >
                      <rect
                        x="-68"
                        y="0"
                        width="68"
                        height="18"
                        rx="5"
                        fill="rgba(23, 4, 3, 0.86)"
                        stroke="rgba(229, 180, 102, 0.4)"
                        strokeWidth="0.8"
                      />
                      <text
                        x="-34"
                        y="12.2"
                        textAnchor="middle"
                        fill="#FEEDD6"
                        fontSize="9.5"
                        fontWeight="700"
                        letterSpacing="0.8"
                      >
                        CGK / DPS
                      </text>
                    </g>
                  </g>

                  {/* 6 Destination Gateway Pins */}
                  {cartography.routes.map((pin) => {
                    const dest = DESTINATIONS.find((d) => d.id === pin.id);
                    const isSelected = pin.id === selectedId;
                    const label = dest?.name[lang] || pin.id;
                    const labelWidth = Math.max(58, label.length * 6.5 + 16);
                    const lx = pin.x + pin.dx;
                    const ly = pin.y + pin.dy;
                    const boxX =
                      pin.textAnchor === 'middle'
                        ? lx - labelWidth / 2
                        : pin.textAnchor === 'end'
                        ? lx - labelWidth
                        : lx;

                    return (
                      <g
                        key={pin.id}
                        onClick={() => setSelectedId(pin.id)}
                        onMouseEnter={() => setHoveredId(pin.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(pin.id);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={label}
                        aria-pressed={isSelected}
                        className="cursor-pointer focus:outline-none"
                      >
                        {!prefersReduced && (
                          <motion.circle
                            cx={pin.x}
                            cy={pin.y}
                            r={isSelected ? 13 : 9}
                            fill={
                              isSelected
                                ? 'rgba(229, 180, 102, 0.32)'
                                : 'rgba(226, 61, 38, 0.24)'
                            }
                            animate={{
                              scale: [1, 1.38, 1],
                              opacity: [0.65, 0.15, 0.65],
                            }}
                            transition={{
                              duration: 2.6,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        )}
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r={isSelected ? 6.5 : 4.8}
                          fill={isSelected ? '#E5B466' : '#E23D26'}
                          stroke="#FFF8F0"
                          strokeWidth="1.8"
                        />
                        {/* Clean pill label so adjacent pins never collide or get lost on coastlines */}
                        <rect
                          x={boxX}
                          y={ly - 12}
                          width={labelWidth}
                          height="17"
                          rx="5"
                          fill={
                            isSelected
                              ? '#E5B466'
                              : 'rgba(23, 4, 3, 0.88)'
                          }
                          stroke={
                            isSelected
                              ? '#FFF8F0'
                              : 'rgba(229, 180, 102, 0.35)'
                          }
                          strokeWidth="0.8"
                        />
                        <text
                          x={boxX + labelWidth / 2}
                          y={ly - 0.5}
                          textAnchor="middle"
                          fill={isSelected ? '#2B0B08' : '#FEEDD6'}
                          fontSize="9.5"
                          fontWeight={isSelected ? '700' : '600'}
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                </motion.g>
              </svg>
            </div>

            {/* Quick accessible country selector strip underneath map */}
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#FFF8F0]/10 pt-4">
              {DESTINATIONS.map((d) => {
                const active = d.id === selectedId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedId(d.id)}
                    onMouseEnter={() => setHoveredId(d.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#E5B466] text-[#2B0B08]'
                        : 'border border-[#FFF8F0]/15 bg-[#2B0B08]/70 text-[#FCE8E0] hover:border-[#E5B466]/55'
                    }`}
                  >
                    {d.name[lang]} · {AIRPORT_CODES[d.id]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Destination Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDest.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                className="relative overflow-hidden rounded-2xl border border-[#E5B466]/25 bg-[#FFF8F0] p-6 text-[#231917] shadow-xl sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <RouteCodePill to={AIRPORT_CODES[selectedDest.id] || 'INT'} />
                      <span className="font-mono text-[11px] font-medium text-[#6B5A55]">
                        ~{formatKm(activeRoute.distanceKm)} km
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
                      {selectedDest.name[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6B5A55]">
                      {selectedDest.tagline[lang]}
                    </p>
                  </div>
                  <CountryLineArt
                    country={selectedDest.id}
                    active
                    strokeColor="#C82F1B"
                    className="h-16 w-24 shrink-0 opacity-75"
                  />
                </div>

                <div className="mt-5 border-t border-dashed border-[#C82F1B]/20 pt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C82F1B]">
                    {lang === 'id' ? 'Contoh Rute' : 'Sample Trips'}
                  </span>
                  <div className="mt-2.5 space-y-2">
                    {topPackages.map((pkg) => (
                      <a
                        key={pkg.id}
                        href={toUrl(`paket/${pkg.slug}`)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`paket/${pkg.slug}`);
                        }}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#231917]/10 bg-white px-3.5 py-2.5 text-sm transition-colors hover:border-[#C82F1B]/40 hover:bg-[#FCE8E0]/45"
                      >
                        <div className="min-w-0">
                          <span className="block truncate font-semibold text-[#231917]">
                            {pkg.title[lang]}
                          </span>
                          <span className="tabular-nums text-xs text-[#6B5A55]">
                            {pkg.durationLabel[lang]} · {pkg.priceStart[lang]}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#C82F1B]" />
                      </a>
                    ))}
                  </div>
                </div>

                {nextOpen && (
                  <a
                    href={toUrl(`open-trip/${nextOpen.slug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`open-trip/${nextOpen.slug}`);
                    }}
                    className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#C82F1B]/20 bg-[#FCE8E0] px-4 py-3 text-xs font-medium text-[#C82F1B] hover:bg-[#F4CFC2]"
                  >
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Open Trip:{' '}
                        <strong className="tabular-nums">
                          {formatTripDate(nextOpen.startDate, lang)}
                        </strong>
                      </span>
                    </span>
                    <span className="underline">{dict.common.seeDetails}</span>
                  </a>
                )}

                <div className="mt-5 flex items-center justify-between pt-1">
                  <a
                    href={toUrl(`destinasi/${selectedDest.slug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`destinasi/${selectedDest.slug}`);
                    }}
                    className="editorial-link text-sm font-semibold text-[#C82F1B]"
                  >
                    <span>
                      {lang === 'id'
                        ? `Buka panduan ${selectedDest.name.id}`
                        : `Explore ${selectedDest.name.en} guide`}
                    </span>
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
