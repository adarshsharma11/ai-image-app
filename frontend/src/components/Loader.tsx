// export default function Loader() {
//   return <div className="p-4 text-gray-500">Generating...</div>;
// }

export default function Loader() {
  return (
    <div className="p-6">
      <div className="animate-pulse h-64 rounded-2xl bg-white/10" />Generating...
    </div>
  );
}