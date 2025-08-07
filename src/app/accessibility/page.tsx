export default function EmailForm() {
  return (
    <form className="p-4">
      <label htmlFor="email" className="block mb-1 font-medium">
        Email Address
      </label>
      <input
        id="email"
        type="email"
        placeholder="Enter your email"
        className="border p-2 w-full"
      />
      <button type="submit" className="mt-2 bg-blue-500 text-white px-4 py-2">
        Submit
      </button>
    </form>
  );
}
