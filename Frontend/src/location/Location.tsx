
  import { useEffect, useRef, useState } from "react";
  import type { CSSProperties } from "react";

  export interface LocationData {
    latitude?: number;
    longitude?: number;
    address: string;
  }

  interface LocationProps {
    onLocationSelect: (location: LocationData) => void;
  }

  const actionStyle: CSSProperties = {
    border: "1px solid #0f766e",
    borderRadius: "8px",
    padding: "10px 16px",
    background: "#0f766e",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  };

  async function getAddress(latitude: number, longitude: number) {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
      );

      if (!response.ok) {
        throw new Error("Could not get address");
      }

      const data = await response.json();

      return data.display_name;
    } catch {
      return `${latitude}, ${longitude}`;
    }
  }

  export default function Location({
    onLocationSelect,
  }: LocationProps) {
    const [address, setAddress] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isLiveTracking, setIsLiveTracking] = useState(false);
    const [manualAddress, setManualAddress] = useState("");
    const addressRef = useRef(address);
    const latestLivePosition = useRef<[number, number] | null>(null);
    const lastLiveGeocodeAt = useRef(0);
    const onLocationSelectRef = useRef(onLocationSelect);

    useEffect(() => {
      onLocationSelectRef.current = onLocationSelect;
    }, [onLocationSelect]);

    const updateLocation = async (latitude: number, longitude: number) => {
      setLoading(true);
      setError("");

      const selectedAddress = await getAddress(latitude, longitude);

      addressRef.current = selectedAddress;
      setAddress(selectedAddress);

      onLocationSelect({
        latitude,
        longitude,
        address: selectedAddress,
      });

      setLoading(false);
    };

    const handleCurrentLocation = () => {
      setError("");
      latestLivePosition.current = null;
      setIsLiveTracking(false);

      if (!navigator.geolocation) {
        setError("Your browser does not support location detection.");
        return;
      }

      setLoading(true);

      navigator.geolocation.getCurrentPosition(
        async (result) => {
          const latitude = result.coords.latitude;
          const longitude = result.coords.longitude;

          await updateLocation(latitude, longitude);
        },
        (err) => {
          setLoading(false);

          if (err.code === 1) {
            setError(
              "Location permission denied. Allow location access, then try again."
            );
          } else if (err.code === 2) {
            setError("Your current location is unavailable.");
          } else {
            setError("Location request timed out. Please try again.");
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0,
        }
      );
    };

    // const handleLiveTracking = () => {
    //   setError("");

    //   if (!isLiveTracking && !navigator.geolocation) {
    //     setError("Your browser does not support location detection.");
    //     return;
    //   }

    //   if (isLiveTracking) {
    //     latestLivePosition.current = null;
    //   } else {
    //     addressRef.current = "";
    //     setAddress("");
    //   }

    //   setIsLiveTracking((tracking) => !tracking);
    // };

    const handleManualAddress = () => {
      const selectedAddress = manualAddress.trim();

      if (!selectedAddress) {
        setError("Enter a pickup location.");
        return;
      }

      latestLivePosition.current = null;
      setIsLiveTracking(false);
      addressRef.current = selectedAddress;
      setAddress(selectedAddress);
      setError("");

      onLocationSelect({
        address: selectedAddress,
      });
    };

    useEffect(() => {
      if (!isLiveTracking) {
        return;
      }

      const geolocation = navigator.geolocation;
      if (!geolocation) {
        return;
      }

      lastLiveGeocodeAt.current = 0;

      const watchId = geolocation.watchPosition(
        (result) => {
          const latitude = result.coords.latitude;
          const longitude = result.coords.longitude;
          const currentPosition: [number, number] = [latitude, longitude];

          latestLivePosition.current = currentPosition;
          setError("");

          onLocationSelectRef.current({
            latitude,
            longitude,
            address: addressRef.current || `${latitude}, ${longitude}`,
          });

          const now = Date.now();
          if (now - lastLiveGeocodeAt.current >= 10000) {
            lastLiveGeocodeAt.current = now;

            void getAddress(latitude, longitude).then((selectedAddress) => {
              const latestPosition = latestLivePosition.current;
              if (
                latestPosition?.[0] !== latitude ||
                latestPosition[1] !== longitude
              ) {
                return;
              }

              addressRef.current = selectedAddress;
              setAddress(selectedAddress);
              onLocationSelectRef.current({
                latitude,
                longitude,
                address: selectedAddress,
              });
            });
          }
        },
        (locationError) => {
          setIsLiveTracking(false);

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
        {
          enableHighAccuracy: true,
          maximumAge: 1000,
          timeout: 20000,
        }
      );

      return () => {
        geolocation.clearWatch(watchId);
        latestLivePosition.current = null;
      };
    }, [isLiveTracking]);

    return (
      <div className="location-container" style={{ display: "grid", gap: "12px" }}>
        <h3 style={{ margin: 0, fontSize: "1.125rem", fontWeight: 700 }}>
          Choose a pickup location
        </h3>
        <p style={{ margin: 0, color: "#475569" }}>
          Use your current position, keep it updated live, or enter an address.
        </p>

        <div
          className="location-actions"
          style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
        >
          <button
            type="button"
            onClick={handleCurrentLocation}
            disabled={loading}
            style={{ ...actionStyle, opacity: loading ? 0.65 : 1 }}
          >
            {loading ? "Getting location..." : "Use current location"}
          </button>

          {/* <button
            type="button"
            onClick={handleLiveTracking}
            aria-pressed={isLiveTracking}
            style={{
              ...actionStyle,
              background: isLiveTracking ? "#b42318" : "#fff",
              borderColor: isLiveTracking ? "#b42318" : "#cbd5e1",
              color: isLiveTracking ? "#fff" : "#0f172a",
            }}
          >
            {isLiveTracking ? "Stop live location" : "Use live location"}
          </button> */}
        </div>

        <div style={{ display: "grid", gap: "8px" }}>
          <label htmlFor="manual-pickup-location" style={{ fontWeight: 600 }}>
            Or enter a pickup location
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <input
              id="manual-pickup-location"
              type="text"
              value={manualAddress}
              onChange={(event) => setManualAddress(event.target.value)}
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
                cursor: manualAddress.trim() ? "pointer" : "not-allowed",
              }}
            >
              Use this address
            </button>
          </div>
        </div>

        {isLiveTracking && (
          <p
            role="status"
            style={{
              margin: 0,
              borderRadius: "8px",
              padding: "10px 12px",
              background: "#ecfdf5",
              color: "#047857",
            }}
          >
            Live location is on. Your selected location will follow your device
            until you stop sharing.
          </p>
        )}

        {loading && <p>Finding address...</p>}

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

        {error && (
          <p
            className="location-error"
            role="alert"
            style={{ margin: 0, color: "#b42318" }}
          >
            {error}
          </p>
        )}

        <p style={{ margin: 0, color: "#64748b", fontSize: "0.875rem" }}>
          Enter a general area only. Share exact pickup details privately.
        </p>
      </div>
    );
  }
