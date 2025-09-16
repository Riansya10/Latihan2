import BlogCard from "../../components/BlogCard";

type Props = {
  params: { id: string; title: string };
};

export default function BlogDetailWithTitle({ params }: Props) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Blog: {params.title}</h1>
      <BlogCard id={params.id} title={params.title} />
    </div>
  );
}
