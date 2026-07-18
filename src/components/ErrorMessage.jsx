export default function ErrorMessage({ visible }) {
  if (!visible) return null;
  return (
    <div id="error-container">
      <p>No user found. Please try another username.</p>
    </div>
  );
}
