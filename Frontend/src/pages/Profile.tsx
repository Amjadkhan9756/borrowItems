
export default function (){
  return (
    <>
    <h1>
      hello 
    </h1>
    </>
  )
}












// import axios from 'axios';
// import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
// import { NavLink } from 'react-router-dom';

// type ProfileData = {
//   id: string;
//   name: string;
//   email: string;
//   username: string;
//   profilePicture: string;
//   bio: string;
//   createdAt: string;
// };

// const API_URL = 'http://localhost:3000';

// export default function Profile() {
//   const [profile, setProfile] = useState<ProfileData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [editing, setEditing] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [name, setName] = useState('');
//   const [username, setUsername] = useState('');
//   const [image, setImage] = useState<File | null>(null);
//   const [preview, setPreview] = useState('');
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const authHeaders = () => ({
//     Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
//   });

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const response = await axios.get(`${API_URL}/api/profile`, {
//           headers: authHeaders(),
//         });
//         setProfile(response.data.profile);
//       } catch (err) {
//         setError(axios.isAxiosError(err)
//           ? err.response?.data?.message ?? 'Unable to load profile.'
//           : 'Unable to load profile.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     void fetchProfile();
//   }, []);

//   const openEditor = () => {
//     if (!profile) return;
//     setName(profile.name);
//     setUsername(profile.username);
//     setImage(null);
//     setPreview(profile.profilePicture);
//     setError('');
//     setSuccess('');
//     setEditing(true);
//   };

//   const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   };

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setSaving(true);
//     setError('');
//     setSuccess('');

//     try {
//       const formData = new FormData();
//       formData.append('name', name.trim());
//       formData.append('username', username.trim());
//       if (image) formData.append('image', image);

//       const response = await axios.put(
//         `${API_URL}/api/updateUserProfile`,
//         formData,
//         { headers: authHeaders() },
//       );

//       setProfile(response.data.profile);
//       setEditing(false);
//       setSuccess('Profile updated successfully.');
//     } catch (err) {
//       setError(axios.isAxiosError(err)
//         ? err.response?.data?.message ?? 'Unable to update profile.'
//         : 'Unable to update profile.');
//     } finally {
//       setSaving(false);
//     }
//   };

//   const memberSince = profile?.createdAt
//     ? new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' })
//       .format(new Date(profile.createdAt))
//     : '—';

//   if (loading) {
//     return (
//       <section className="mx-auto w-full max-w-5xl">
//         <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
//       </section>
//     );
//   }

//   return (
//     <section className="mx-auto w-full max-w-5xl">
//       <div className="mb-5 sm:mb-7">
//         <p className="mb-1.5 text-sm font-semibold text-teal-700">Account</p>
//         <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">My profile</h1>
//       </div>

//       {error && (
//         <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
//           {error}
//         </div>
//       )}
//       {success && (
//         <div role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
//           {success}
//         </div>
//       )}

//       <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
//         <div className="relative h-32 overflow-hidden border-b border-teal-900/10 bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-600 sm:h-40">
//           <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[36px] border-white/10" />
//           <div className="absolute bottom-[-55px] right-32 h-40 w-40 rounded-full border-[26px] border-white/10" />
//         </div>

//         <div className="px-5 pb-5 sm:px-8 sm:pb-8">
//           <div className="-mt-12 mb-5 flex flex-col gap-4 sm:-mt-14 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
//             {profile?.profilePicture ? (
//               <img
//                 src={profile.profilePicture}
//                 alt={profile.name || 'Profile'}
//                 className="h-24 w-24 rounded-full border-[5px] border-white object-cover shadow-lg shadow-slate-900/10 sm:h-28 sm:w-28"
//               />
//             ) : (
//               <div className="flex h-24 w-24 items-center justify-center rounded-full border-[5px] border-white bg-slate-100 text-slate-600 shadow-lg shadow-slate-900/10 sm:h-28 sm:w-28">
//                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-11 w-11" aria-label="Profile">
//                   <circle cx="12" cy="8" r="3.5" />
//                   <path d="M5 21a7 7 0 0 1 14 0" />
//                 </svg>
//               </div>
//             )}

//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={openEditor}
//                 className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
//               >
//                 Edit profile
//               </button>
//               <NavLink
//                 to="/signout"
//                 className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
//               >
//                 Sign out
//               </NavLink>
//             </div>
//           </div>

//           <div className="border-b border-slate-200 pb-5 sm:pb-6">
//             <h2 className="text-xl font-bold text-slate-950">{profile?.name || 'BorrowCircle member'}</h2>
//             {profile?.username && (
//               <p className="mt-1 text-sm font-medium text-teal-700">@{profile.username}</p>
//             )}
//           </div>

//           <dl className="grid gap-3 py-5 sm:grid-cols-2 sm:gap-4 sm:py-6">
//             <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
//               <dt className="text-sm font-medium text-slate-500">Name</dt>
//               <dd className="mt-1.5 text-sm font-semibold text-slate-900">{profile?.name || '—'}</dd>
//             </div>
//             <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
//               <dt className="text-sm font-medium text-slate-500">Username</dt>
//               <dd className="mt-1.5 text-sm font-semibold text-slate-900">{profile?.username ? `@${profile.username}` : 'Not set'}</dd>
//             </div>
//             <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
//               <dt className="text-sm font-medium text-slate-500">Email</dt>
//               <dd className="mt-1.5 text-sm font-semibold text-slate-900">{profile?.email || '—'}</dd>
//             </div>
//             <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
//               <dt className="text-sm font-medium text-slate-500">Member since</dt>
//               <dd className="mt-1.5 text-sm font-semibold text-slate-900">{memberSince}</dd>
//             </div>
//           </dl>

//           <div className="grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2 sm:pt-6">
//             <NavLink to="/additem" className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/60 hover:shadow-md">
//               <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">+</span>
//               <span>
//                 <span className="block text-sm font-bold text-slate-900">Your items</span>
//                 <span className="mt-0.5 block text-xs text-slate-500">Manage items you have listed</span>
//               </span>
//             </NavLink>
//             <NavLink to="/yourorder" className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/60 hover:shadow-md">
//               <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">#</span>
//               <span>
//                 <span className="block text-sm font-bold text-slate-900">Your orders</span>
//                 <span className="mt-0.5 block text-xs text-slate-500">Review your borrowing activity</span>
//               </span>
//             </NavLink>
//             <NavLink to="/chat" className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/60 hover:shadow-md">
//               <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700">•••</span>
//               <span>
//                 <span className="block text-sm font-bold text-slate-900">Messages</span>
//                 <span className="mt-0.5 block text-xs text-slate-500">Chat with other members</span>
//               </span>
//             </NavLink>
//           </div>
//         </div>
//       </div>

//       {editing && (
//         <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 px-4 backdrop-blur-sm">
//           <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border border-white/70 bg-white p-5 shadow-2xl sm:p-7">
//             <div className="mb-5 flex items-center justify-between">
//               <h2 className="text-xl font-bold text-slate-950">Edit profile</h2>
//               <button type="button" onClick={() => setEditing(false)} className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100">×</button>
//             </div>

//             <button type="button" onClick={() => fileInputRef.current?.click()} className="mx-auto mb-5 block rounded-full">
//               {preview ? (
//                 <img src={preview} alt="Profile preview" className="h-24 w-24 rounded-full border-4 border-slate-100 object-cover" />
//               ) : (
//                 <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-100 bg-slate-100 text-slate-500">Photo</div>
//               )}
//             </button>
//             <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageChange} className="hidden" />

//             <label className="mb-4 block">
//               <span className="mb-1.5 block text-sm font-semibold text-slate-700">Name</span>
//               <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} required className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-500/10" />
//             </label>
//             <label className="mb-5 block">
//               <span className="mb-1.5 block text-sm font-semibold text-slate-700">Username</span>
//               <input value={username} onChange={(event) => setUsername(event.target.value)} maxLength={40} pattern="[A-Za-z0-9._-]+" required className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-500/10" />
//             </label>

//             {error && <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

//             <div className="flex justify-end gap-2">
//               <button type="button" onClick={() => setEditing(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Cancel</button>
//               <button type="submit" disabled={saving} className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
//                 {saving ? 'Saving…' : 'Save changes'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </section>
//   );
// }

