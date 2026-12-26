import Button from "@/components/shared/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <span className="font-mono text-sm text-text-secondary">404</span>
        <h1 className="mt-2 font-serif text-4xl font-bold text-brand-charcoal md:text-5xl">
          העמוד לא נמצא
        </h1>
        <p className="mt-4 text-lg text-text-secondary">
          אולי הוא עבר למקום אחר, ואולי הוא לא היה קיים.
        </p>
        <div className="mt-8">
          <Button href="/he">חזרה לדף הבית</Button>
        </div>
      </div>
    </div>
  );
}
