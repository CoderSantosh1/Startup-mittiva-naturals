import { Button } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-6 text-center">
      <div className="animate-rise">
        <p className="font-display text-8xl font-bold text-clay">404</p>
        <p className="mb-8 mt-3 text-lg">This field is empty.</p>
        <Button href="/">Back home</Button>
      </div>
    </section>
  );
}
