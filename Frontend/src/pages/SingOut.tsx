interface SignOutProps {
  onSignOut?: () => void;
}

function SignOut({ onSignOut }: SignOutProps) {
  const handleSignOut = () => {
    localStorage.removeItem("token");
    onSignOut?.();
  };

  return (
    <div>
      <h1>Sign out</h1>
      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={handleSignOut}
        type="button"
      >
        Sign out
      </button>
    </div>
  );
}

export default SignOut;