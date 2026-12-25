
import axios from "axios";
import { useState, type FormEvent, type ChangeEvent } from "react";
import "./CreateItems.css";
import Location, { type LocationData } from "../location/Location";

// Maximum image size: 5 MB
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

interface CreateItemResponse {
  message: string;
  item?: {
    _id: string;
    name: string;
  };
}

interface ApiErrorResponse {
  message?: string;
}

function CreateItems() {
  const [image, setImage] = useState<File | null>(null);
  const [itemsName, setItemsName] = useState<string>("");
  const [itemsDescription, setItemsDescription] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [priceUnit, setPriceUnit] = useState<string>("day");
  const [availability, setAvailability] = useState<string>("available");
  const [condition, setCondition] = useState<string>("good");

  // Location states
  const [location, setLocation] = useState<string>("");
  const [coordinates, setCoordinates] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [paymentOption, setPaymentOption] = useState<string>("offline");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [category, setCategory] = useState("");

  // Image change handler
  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ): void => {
    const selectedImage = event.target.files?.[0] ?? null;

    if (!selectedImage) {
      setImage(null);
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(selectedImage.type)) {
      setImage(null);
      event.currentTarget.value = "";
      setError("Choose a JPEG, PNG, WebP, or GIF image.");
      return;
    }

    if (selectedImage.size > MAX_IMAGE_SIZE) {
      setImage(null);
      event.currentTarget.value = "";
      setError("Choose an image smaller than 5 MB.");
      return;
    }

    setImage(selectedImage);
    setError("");
  };

  // Location selection handler
  const handleLocationSelect = (selectedLocation: LocationData) => {
    setLocation(selectedLocation.address);

    if (
      typeof selectedLocation.latitude === "number" &&
      typeof selectedLocation.longitude === "number"
    ) {
      setCoordinates({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
      });
    } else {
      setCoordinates(null);
    }

    setError("");
  };

  // Form submit handler
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    setError("");
    setSuccess("");

    // Image validation
    if (!image) {
      setError("Choose a photo of your item before publishing.");
      return;
    }

    // Location validation
    if (!location.trim()) {
      setError("Please enter or detect your pickup location.");
      return;
    }

    const formData = new FormData();

    formData.append("category", category);
    formData.append("itemsName", itemsName);
    formData.append("image", image);
    formData.append("name", itemsName);
    formData.append("Description", itemsDescription);
    formData.append("price", price);
    formData.append("unit", priceUnit);
    formData.append("availability", availability);
    formData.append("condition", condition);

    // Pickup address
    formData.append("location", location);

    if (coordinates) {
      formData.append("coordinates", JSON.stringify(coordinates));
    }

    formData.append("paymentOption", paymentOption);

    try {
      setLoading(true);

      const response = await axios.post<CreateItemResponse>(
        "/api/createItems",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") ?? ""}`,
          },
        }
      );

      setSuccess(
        response.data.message ||
          "Your item is live. Thanks for sharing with the community!"
      );

    } catch (requestError: unknown) {
      if (axios.isAxiosError<ApiErrorResponse>(requestError)) {
        setError(
          requestError.response?.data?.message ??
            "We couldn't publish your item. Please try again."
        );
      } else {
        setError("We couldn't publish your item. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="create-items-page">

      <header className="create-items-intro">
        <p className="create-items-eyebrow">
          GIVE IT A SECOND LIFE
        </p>

        <h1>List an item</h1>

        <p>
          Share something useful with your community.
          Add the details and you’re ready to go.
        </p>
      </header>

      <form
        className="create-items-card"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >

        <div className="create-items-card-heading">
          <div>
            <p className="create-items-step">
              YOUR LISTING
            </p>

            <h2>Item details</h2>
          </div>

          <span className="create-items-required-note">
            * Required fields
          </span>
        </div>

        {/* Image upload */}
        <label className="create-items-upload">
          <input
            type="file"
            name="image"
            accept="image/jpeg,image/png,image/webp,image/gif"
            required
            onChange={handleImageChange}
          />

          <span
            className="create-items-upload-icon"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h2l1.2-1.5h6.6L16.5 6h2A1.5 1.5 0 0 1 20 7.5v10a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-10Z" />
              <circle cx="12" cy="12.5" r="3.2" />
            </svg>
          </span>

          <span className="create-items-upload-copy">
            <strong>
              {image ? image.name : "Add a clear photo of your item"}
            </strong>

            <span>
              {image ? "Photo selected" : "JPG, PNG, WebP or GIF · max 5 MB"}
            </span>
          </span>

          <span className="create-items-upload-action">
            Browse files
          </span>
        </label>

        <div className="create-items-fields">

          {/* Item name */}
          <label className="create-items-field create-items-field-wide">
            <span>
              Item name <b>*</b>
            </span>

            <input
              type="text"
              name="name"
              placeholder="e.g. Cordless drill"
              required
              maxLength={100}
              value={itemsName}
              onChange={(event) => setItemsName(event.target.value)}
            />
          </label>

          {/* Category */}
          <label className="create-items-field">
            <span>
              Item category <b>*</b>
            </span>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              required
            >
              <option value="">Select Category</option>
              <option value="Mobile">Mobile</option>
              <option value="Laptop">Laptop</option>
              <option value="Tool">Tool</option>
              <option value="Game">Game</option>
              <option value="Camera">Camera</option>
              <option value="Headphone">Headphone</option>
              <option value="Watch">Watch</option>
              <option value="Book">Book</option>
              <option value="Charger">Charger</option>
              <option value="PC">PC</option>
              <option value="Printer">Printer</option>
              <option value="TV">TV</option>
              <option value="Other">Other</option>
            </select>
          </label>

          {/* Price */}
          <label className="create-items-field">
            <span>
              Price <b>*</b>
            </span>

            <span className="create-items-price-row">
              <span className="create-items-price-input">
                <span aria-hidden="true">₹</span>

                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  required
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                />
              </span>

              <select
                aria-label="Price period"
                value={priceUnit}
                onChange={(event) => setPriceUnit(event.target.value)}
              >
                <option value="day">per day</option>
                <option value="week">per week</option>
                <option value="month">per month</option>
              </select>
            </span>
          </label>

          {/* Description */}
          <label className="create-items-field create-items-field-wide">
            <span>
              Description <b>*</b>
            </span>

            <textarea
              name="description"
              aria-describedby="create-items-description-help"
              placeholder="Include your condition, tell what your item is like."
              rows={4}
              maxLength={800}
              required
              value={itemsDescription}
              onChange={(event) => setItemsDescription(event.target.value)}
            />

            <span
              id="create-items-description-help"
              className="create-items-field-help"
            >
              Mention useful details and any known issues.
              Avoid personal or sensitive information.
              {itemsDescription.length}/800
            </span>
          </label>

          {/* Availability */}
          <label className="create-items-field">
            <span>
              Availability <b>*</b>
            </span>

            <select
              value={availability}
              onChange={(event) => setAvailability(event.target.value)}
            >
              <option value="available">Available to borrow</option>
              <option value="Not available">Not available</option>
              <option value="available only for sell">
                Available for sale
              </option>
            </select>
          </label>

          {/* Condition */}
          <label className="create-items-field">
            <span>
              Condition <b>*</b>
            </span>

            <select
              value={condition}
              onChange={(event) => setCondition(event.target.value)}
            >
              <option value="good">Good</option>
              <option value="usable">Usable</option>
            </select>
          </label>

          {/* GPS and live map location */}
          <div className="create-items-field create-items-field-wide">
            <Location onLocationSelect={handleLocationSelect} />

            <span className="create-items-field-help">
              Share a general area only. Arrange the exact pickup place privately.
            </span>
          </div>

          {/* Payment method */}
          <label className="create-items-field">
            <span>
              Payment method <b>*</b>
            </span>

            <select
              value={paymentOption}
              onChange={(event) => setPaymentOption(event.target.value)}
            >
              <option value="offline">Pay in person</option>
              <option value="online">Pay online</option>
            </select>
          </label>

        </div>

        {/* Error message */}
        {error && (
          <p
            className="create-items-message create-items-error"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Success message */}
        {success && (
          <p
            className="create-items-message create-items-success"
            role="status"
          >
            {success}
          </p>
        )}

        <div className="create-items-form-footer">
          <p>
            Your listing will be visible to BorrowItems members.
          </p>

          <button type="submit" disabled={loading}>
            {loading ? "Publishing…" : "Publish item"}

            {!loading && (
              <span aria-hidden="true">→</span>
            )}
          </button>
        </div>

      </form>
    </section>
  );
}

export default CreateItems;
