/// <reference types="vite/client" />
import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import statesUrl from "us-atlas/states-10m.json?url";
import { visitedPlaces } from "../../data/places";

export default function PlacesMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="places-map">
      <div
        className="places-map-visual"
        onMouseLeave={(event) => {
          if (!event.currentTarget.contains(document.activeElement))
            setSelectedId(null);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setSelectedId(null);
        }}
      >
        <ComposableMap
          projection="geoAlbersUsa"
          projectionConfig={{ scale: 1100 }}
          width={960}
          height={600}
          aria-label="Map of places visited in the United States"
        >
          <Geographies geography={statesUrl}>
            {({ geographies }) =>
              geographies.map((geography) => (
                <Geography
                  key={geography.rsmKey}
                  geography={geography}
                  className="places-state"
                />
              ))
            }
          </Geographies>
          {visitedPlaces.map((place) => (
            <Marker
              key={place.id}
              coordinates={[place.longitude, place.latitude]}
              className="places-map-marker"
              role="button"
              tabIndex={0}
              aria-label={
                place.memory ? `${place.name}: ${place.memory}` : place.name
              }
              aria-pressed={selectedId === place.id}
              onMouseEnter={() => setSelectedId(place.id)}
              onFocus={() => setSelectedId(place.id)}
              onClick={() => setSelectedId(place.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedId(place.id);
                }
              }}
            >
              <circle className="places-marker-hit" r={20} />
              <path
                className="places-marker-star"
                d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z"
              />
              {selectedId === place.id && (
                <foreignObject
                  x={place.longitude < -115 ? -25 : -180}
                  y={-92}
                  width={205}
                  height={78}
                  className="places-map-popup"
                  aria-hidden="true"
                >
                  <div className="places-map-popup-content">
                    <strong>{place.name}</strong>
                    {place.memory && <span>{place.memory}</span>}
                  </div>
                </foreignObject>
              )}
            </Marker>
          ))}
        </ComposableMap>
      </div>
    </div>
  );
}
