import Navbar from "../components/Navbar";
import Card from "./components/Card";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">About Page</h1>
        <Card title="Tentang Kami" description="Ini adalah halaman about praktikum 2." />
      </div>
    </>
  );
}
