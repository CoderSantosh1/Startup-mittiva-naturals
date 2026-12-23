import data from "@/data/data.json";
import Button from "@/components/ui/Button";

const notFoundData = data.common.NotFound;

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-6 text-center">
      <div className="animate-rise">
        <p className="font-display text-8xl font-bold text-clay">{notFoundData.code}</p>
        <p className="mb-8 mt-3 text-lg">{notFoundData.description}</p>
        <Button href={notFoundData.buttonUrl}>{notFoundData.buttonText}</Button>
      </div>
    </section>
  );
}
