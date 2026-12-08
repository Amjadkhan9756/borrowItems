

export default function YourItems() {
  return (
    <div>
      <h1>Your Items</h1>
    </div>
  )
}







































// import axios from "axios";
// import { useEffect, useState } from "react";

// const API_URL = "http://localhost:3000";

// type UserItem = {
//   _id: string;
//   name: string;
//   Description: string;
//   image: string;
// };

// type UserItemsResponse = {
//   youItems: UserItem[];
//   message?: string;
// };

// type ApiErrorResponse = {
//   message?: string;
// };

// export default function YourItems() {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [yourItems, setYourItems] = useState<UserItem[]>([]);

//   useEffect(() => {
//     const fetchYourItems = async () => {
//       setLoading(true);
//       setError("");

//       const token = localStorage.getItem("token");
//       if (!token) {
//         setError("Please sign in to view your items.");
//         setLoading(false);
//         return;
//       }

//       try {
//         const response = await axios.get<UserItemsResponse>(
//           `${API_URL}/api/getUserItems`,
//           { headers: { Authorization: `Bearer ${token}` } },
//         );

//         if (!Array.isArray(response.data.youItems)) {
//           throw new Error("The server returned an invalid items response.");
//         }

//         setYourItems(response.data.youItems);
//         setSuccess("Your items loaded successfully.");
//       } catch (requestError: unknown) {
//         setError(
//           axios.isAxiosError<ApiErrorResponse>(requestError)
//             ? requestError.response?.data?.message ?? "Failed to fetch your items."
//             : requestError instanceof Error
//               ? requestError.message
//               : "Failed to fetch your items.",
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     void fetchYourItems();
//   }, []);

//   return (
//     <section aria-labelledby="your-items-title">
//       <h1 id="your-items-title">Your Items</h1>
//       {loading && <p role="status">Loading your items...</p>}
//       {error && <p role="alert">{error}</p>}
//       {!loading && !error && success && <p role="status">{success}</p>}
//       {!loading && !error && yourItems.length === 0 && (
//         <p>You haven&apos;t listed any items yet.</p>
//       )}
//       {yourItems.map((item) => (
//         <article key={item._id}>
//           <h2>{item.name}</h2>
//           <p>{item.Description}</p>
//           <img src={item.image} alt={item.name} style={{ width: "200px" }} />
//         </article>
//       ))}
//     </section>
//   );
// }
