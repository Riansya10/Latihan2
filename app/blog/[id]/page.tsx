type Props = {
  params: { id: string };
};

export default function BlogDetail({ params }: Props) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Blog ID: {params.id}</h1>
      <p>Ini adalah halaman blog dengan ID {params.id}</p>
    </div>
  );
}
