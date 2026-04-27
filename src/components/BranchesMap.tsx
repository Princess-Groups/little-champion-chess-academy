import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const branches = [
  {
    id: 1,
    name: "Nagercoil",
    address: "Park Road, Carmel High Street, Ponnapa Nadar Colony",
    coords: [8.16475, 77.4226417] as [number, number],
    link: "https://www.google.com/maps/place/8%C2%B009'53.1%22N+77%C2%B025'21.5%22E/@8.16475,77.4200668,654m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d8.16475!4d77.4226417",
  },
  {
    id: 2,
    name: "Suchindram",
    address: "Karkad Road, Near P.R Hospital",
    coords: [8.1548733, 77.46894] as [number, number],
    link: "https://www.google.com/maps/place/8%C2%B009'17.5%22N+77%C2%B028'08.2%22E/@8.1548733,77.4663651,654m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d8.1548733!4d77.46894",
  },
  {
    id: 3,
    name: "Kottaram",
    address: "Santhaiyadi, Near Santhayadi Ammankovil",
    coords: [8.1112517, 77.5159083] as [number, number],
    link: "https://www.google.com/maps/place/8%C2%B006'40.5%22N+77%C2%B030'57.3%22E/@8.1112517,77.5133334,654m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d8.1112517!4d77.5159083",
  },
];

const makeIcon = (label: number) =>
  L.divIcon({
    className: "custom-branch-pin",
    html: `
      <div style="position: relative; width: 36px; height: 48px;">
        <svg viewBox="0 0 36 48" width="36" height="48" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="goldGrad${label}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde68a"/>
              <stop offset="50%" stop-color="#d4af37"/>
              <stop offset="100%" stop-color="#8b6914"/>
            </linearGradient>
          </defs>
          <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 30 18 30s18-16.5 18-30C36 8.06 27.94 0 18 0z"
                fill="url(#goldGrad${label})" stroke="#3d2914" stroke-width="1.5"/>
          <circle cx="18" cy="18" r="9" fill="#1a1209"/>
        </svg>
        <div style="position: absolute; top: 8px; left: 0; right: 0; text-align: center;
                    color: #fde68a; font-weight: 700; font-size: 14px; font-family: serif;
                    text-shadow: 0 1px 2px rgba(0,0,0,0.5);">${label}</div>
      </div>
    `,
    iconSize: [36, 48],
    iconAnchor: [18, 48],
    popupAnchor: [0, -44],
  });

const BranchesMap = () => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const center: [number, number] = [8.143625, 77.4691808];

  useEffect(() => {
    if (!mapRef.current) return;

    const map = L.map(mapRef.current, {
      center,
      zoom: 11,
      scrollWheelZoom: false,
      zoomControl: false,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    branches.forEach((branch) => {
      L.marker(branch.coords, { icon: makeIcon(branch.id) })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: serif; min-width: 180px;">
            <div style="font-weight: 700; font-size: 15px; color: #8b6914; margin-bottom: 4px;">
              ${branch.id} · ${branch.name}
            </div>
            <div style="font-size: 12px; color: #444; margin-bottom: 6px;">${branch.address}</div>
            <a href="${branch.link}" target="_blank" rel="noopener noreferrer" style="font-size: 12px; color: #d4af37; font-weight: 600;">
              Open in Google Maps →
            </a>
          </div>
        `);
    });

    const bounds = L.latLngBounds(branches.map((branch) => branch.coords));
    map.fitBounds(bounds, { padding: [32, 32], maxZoom: 12 });

    // Ensure correct sizing on mobile / after layout settles
    const invalidate = () => map.invalidateSize();
    const t1 = setTimeout(invalidate, 100);
    const t2 = setTimeout(invalidate, 400);
    window.addEventListener("resize", invalidate);
    window.addEventListener("orientationchange", invalidate);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", invalidate);
      window.removeEventListener("orientationchange", invalidate);
      map.remove();
    };
  }, []);

  return <div ref={mapRef} className="h-full min-h-[360px] w-full bg-background" />;
};

export default BranchesMap;