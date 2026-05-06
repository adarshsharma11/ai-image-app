export default function MessageBubble({ msg }: any) {
  return (
    <div className="p-4">
      <p className="text-sm text-gray-500">{msg.prompt}</p>

      {msg.image && (
        <img
          src={msg.image}
          className="mt-2 rounded-lg w-64"
        />
      )}
    </div>
  );
}