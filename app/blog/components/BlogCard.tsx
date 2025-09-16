type BlogCardProps = {
  id: string;
  title: string;
};

export default function BlogCard({ id, title }: BlogCardProps) {
  return (
    <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow mt-4">
      <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900">ID: {id}</h5>
      <p className="mb-3 font-normal text-gray-700">Judul Blog: {title}</p>
    </div>
  );
}
