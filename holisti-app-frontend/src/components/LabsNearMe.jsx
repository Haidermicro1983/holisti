import React, { useEffect, useState, useCallback } from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

const libraries = ["places"];

const mapContainerStyle = {
  width: "100%",
  height: "500px",
};

const centerDefault = {
  lat: 42.3223,
  lng: -83.1763,
};

export default function LabsNearMe() {
  const { booking, setBooking } = useBooking();
  const navigate = useNavigate();

  const [location, setLocation] = useState(centerDefault);
  const [labs, setLabs] = useState([]);
  const [searchMode, setSearchMode] = useState("location");

  const [zip, setZip] = useState("");
  const [zipLoading, setZipLoading] = useState(false);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries,
  });

  const activeLocation = location || centerDefault;

  // ---------------- GEO (SILENT UX) ----------------
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        setLocation(centerDefault);
      },
      {
        enableHighAccuracy: false,
        timeout: 4000,
        maximumAge: 60000,
      }
    );
  }, []);

  // ---------------- ZIP SEARCH ----------------
  const handleZipSearch = () => {
    if (!zip || !window.google) return;

    setZipLoading(true);

    const geocoder = new window.google.maps.Geocoder();

    geocoder.geocode({ address: zip }, (results, status) => {
      setZipLoading(false);

      if (status === "OK" && results?.[0]) {
        const loc = results[0].geometry.location;

        setLocation({
          lat: loc.lat(),
          lng: loc.lng(),
        });

        setSearchMode("location");
      }
    });
  };

  // ---------------- FETCH LABS ----------------
  const fetchNearbyLabs = useCallback((coords) => {
    if (!window.google?.maps) return;

    const service = new window.google.maps.places.PlacesService(
      document.createElement("div")
    );

    service.nearbySearch(
      {
        location: coords,
        radius: 8000,
        keyword: "Quest Diagnostics LabCorp diagnostic lab blood test",
      },
      (results, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          results
        ) {
          setLabs(results);
        } else {
          setLabs([]);
        }
      }
    );
  }, []);

  useEffect(() => {
    if (location && isLoaded) {
      fetchNearbyLabs(location);
    }
  }, [location, isLoaded, fetchNearbyLabs]);

  // ---------------- EXTERNAL LAB CLASSIFIER ----------------
  const classifyLab = (lab) => {
    const name = (lab.name || "").toLowerCase();
    const vicinity = (lab.vicinity || "").toLowerCase();

    if (name.includes("quest") || vicinity.includes("quest")) {
      return "quest";
    }

    if (name.includes("labcorp") || vicinity.includes("labcorp")) {
      return "labcorp";
    }

    return "local";
  };

  // ---------------- SELECT LAB ----------------
  const handleSelectLab = (lab) => {
    const type = classifyLab(lab);

    const baseLab = {
      id: lab.place_id,
      name: lab.name,
      address: lab.vicinity,
    };

    if (type === "quest") {
      window.open(
        "https://appointment.questdiagnostics.com/as-home",
        "_blank"
      );

      setBooking({
        ...booking,
        provider: "quest",
        lab: baseLab,
        status: "external_quest_selected",
      });

      // trigger backend email event (important flow step)
      fetch("/api/notifications/external-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: "quest",
          lab: baseLab,
          userEmail: booking?.email || null,
        }),
      });

      return;
    }

    if (type === "labcorp") {
      window.open(
        "https://www.labcorp.com/patients/labs-and-appointments",
        "_blank"
      );

      setBooking({
        ...booking,
        provider: "labcorp",
        lab: baseLab,
        status: "external_labcorp_selected",
      });

      fetch("/api/notifications/external-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: "labcorp",
          lab: baseLab,
          userEmail: booking?.email || null,
        }),
      });

      return;
    }

    setBooking({
      ...booking,
      provider: "local",
      lab: baseLab,
      status: "lab_selected",
    });

    navigate("/appointment");
  };

  if (!isLoaded) return <p className="p-6">Loading map...</p>;

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">
        Choose a Lab Near You
      </h1>

      <p className="text-gray-600 mb-4">
        Lab selection is free. You only pay for your tests.
      </p>

      {/* ZIP + LOCATION TABS */}
      <div className="bg-white border rounded-xl p-4 mb-4">

        <div className="flex gap-3 mb-3">

          <button
            onClick={() => setSearchMode("location")}
            className={`px-4 py-2 rounded ${
              searchMode === "location"
                ? "bg-green-600 text-white"
                : "border"
            }`}
          >
            Use My Location
          </button>

          <button
            onClick={() => setSearchMode("zip")}
            className={`px-4 py-2 rounded ${
              searchMode === "zip"
                ? "bg-green-600 text-white"
                : "border"
            }`}
          >
            Search ZIP
          </button>

        </div>

        {searchMode === "zip" && (
          <div className="flex gap-2">
            <input
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              placeholder="ZIP code"
              className="border px-3 py-2 rounded"
            />

            <button
              onClick={handleZipSearch}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              {zipLoading ? "Searching..." : "Search"}
            </button>
          </div>
        )}

      </div>

      {/* MAP */}
      <div className="rounded-xl overflow-hidden shadow mb-6">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={13}
          center={activeLocation}
        >
          <Marker position={location} label="You" />

          {labs.map((lab) =>
            lab.geometry?.location ? (
              <Marker
                key={lab.place_id}
                position={{
                  lat: lab.geometry.location.lat(),
                  lng: lab.geometry.location.lng(),
                }}
                label={lab.name?.slice(0, 1)}
              />
            ) : null
          )}
        </GoogleMap>
      </div>

      {/* LIST */}
      <div className="grid gap-4">
        {labs.map((lab) => (
          <div
            key={lab.place_id}
            className="border p-4 rounded-xl flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{lab.name}</h3>
              <p className="text-sm text-gray-600">{lab.vicinity}</p>
            </div>

            <button
              onClick={() => handleSelectLab(lab)}
              className="text-green-600 font-medium"
            >
              Select
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}