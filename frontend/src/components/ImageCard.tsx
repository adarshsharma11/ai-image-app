interface Props {
  image: string;
}

export default function ImageCard({ image }: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
      <img
        src={image}
        alt="Generated"
        className="w-full object-cover"
      />
    </div>
  );
}