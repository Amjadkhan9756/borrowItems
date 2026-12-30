
import { useState } from "react";
import type { CSSProperties } from "react";

// Location data type
export interface LocationData {
  latitude?: number;
  longitude?: number;
  address: string;
}

// Props received from parent component
interface LocationProps {
  onLocationSelect: (location: LocationData) => void;
}

// Button styling
const actionStyle: CSSProperties = {
  border: "1px solid #0f766e",
  borderRadius: "8px",
  padding: "10px 16px",
  background: "#0f766e",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
};

// Convert coordinates into a readable address
async function getAddress(
  latitude: number,
  longitude: number
): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
    );

    if (!response.ok) {
      throw new Error("Could not get address");
    }

    const data = await response.json();

    return data.display_name || `${latitude}, ${longitude}`;

  } catch (error) {
    console.log("Address error:", error);

    return `${latitude}, ${longitude}`;
  }
}


// Main Location component
export default function Location({
  onLocationSelect,
}: LocationProps) {

  // Store selected address
  const [address, setAddress] = useState("");

  // Store manually entered address
  const [manualAddress, setManualAddress] = useState("");

  // Loading state
  const [loading, setLoading] = useState(false);

  // Error message
  const [error, setError] = useState("");


  // Get current GPS location
  const handleCurrentLocation = () => {
    setError("");

    // Check browser location support
    if (!navigator.geolocation) {
      setError("Your browser does not support location detection.");
      return;
    }

    setLoading(true);

    // Get current coordinates
    navigator.geolocation.getCurrentPosition(

      async (result) => {
        const latitude = result.coords.latitude;
        const longitude = result.coords.longitude;

        // Convert coordinates into an address
        const selectedAddress = await getAddress(
          latitude,
          longitude
        );

        // Update address on screen
        setAddress(selectedAddress);

        // Send location to parent component
        onLocationSelect({
          latitude,
          longitude,
          address: selectedAddress,
        });

        setLoading(false);
      },

      // Handle GPS errors
      (locationError) => {
        setLoading(false);

        if (locationError.code === 1) {
          setError(
            "Location permission denied. Allow location access, then try again."
          );
        } else if (locationError.code === 2) {
          setError("Your current location is unavailable.");
        } else {
          setError("Location request timed out. Please try again.");
        }
      },

      // GPS settings
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };


  // Handle manually entered address
  const handleManualAddress = () => {
    const selectedAddress = manualAddress.trim();

    // Check empty input
    if (!selectedAddress) {
      setError("Enter a pickup location.");
      return;
    }

    // Update selected address
    setAddress(selectedAddress);

    setError("");

    // Send address to parent component
    onLocationSelect({
      address: selectedAddress,
    });
  };


  // UI
  return (
    <div
      className="location-container"
      style={{
        display: "grid",
        gap: "12px",
      }}
    >

      <h3
        style={{
          margin: 0,
          fontSize: "1.125rem",
          fontWeight: 700,
        }}
      >
        Choose a pickup location
      </h3>

      <p style={{ margin: 0, color: "#475569" }}>
        Use your current position or enter an address.
      </p>


      {/* Current location button */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <button
          type="button"
          onClick={handleCurrentLocation}
          disabled={loading}
          style={{
            ...actionStyle,
            opacity: loading ? 0.65 : 1,
          }}
        >
          {loading
            ? "Getting location..."
            : "Use current location"}
        </button>
      </div>


      {/* Manual address input */}
      <div style={{ display: "grid", gap: "8px" }}>

        <label
          htmlFor="manual-pickup-location"
          style={{ fontWeight: 600 }}
        >
          Or enter a pickup location
        </label>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >

          <input
            id="manual-pickup-location"
            type="text"
            value={manualAddress}
            onChange={(event) =>
              setManualAddress(event.target.value)
            }
            placeholder="City, neighborhood, or general area"
            autoComplete="street-address"
            maxLength={200}
            style={{
              flex: "1 1 240px",
              minWidth: 0,
              border: "1px solid #cbd5e1",
              borderRadius: "8px",
              padding: "10px 12px",
            }}
          />

          <button
            type="button"
            onClick={handleManualAddress}
            disabled={!manualAddress.trim()}
            style={{
              ...actionStyle,
              opacity: manualAddress.trim() ? 1 : 0.6,
              cursor: manualAddress.trim()
                ? "pointer"
                : "not-allowed",
            }}
          >
            Use this address
          </button>

        </div>
      </div>


      {/* Loading message */}
      {loading && <p>Finding address...</p>}


      {/* Selected address */}
      {address && (
        <div
          className="selected-location"
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "12px 14px",
            background: "#f8fafc",
          }}
        >
          <h4>Selected pickup location</h4>
          <p>{address}</p>
        </div>
      )}


      {/* Error message */}
      {error && (
        <p
          className="location-error"
          role="alert"
          style={{
            margin: 0,
            color: "#b42318",
          }}
        >
          {error}
        </p>
      )}


      <p
        style={{
          margin: 0,
          color: "#64748b",
          fontSize: "0.875rem",
        }}
      >
        Enter a general area only. Share exact pickup details privately.
      </p>

    </div>
  );
}
