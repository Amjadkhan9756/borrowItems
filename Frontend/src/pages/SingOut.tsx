

interface SignOutProps {
  onSignOut: () => void;
}

function SignOut({ onSignOut }: SignOutProps) {
  return (
    <div>
      <h1>Sign out</h1>
      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={onSignOut}
        type="button"
      >
        Sign out
      </button>
    </div>
  )
}
 export default SignOut;