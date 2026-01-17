import { LocalizationForm } from "@/components/app/LocalizationForm";

export default function AppPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            AI-Powered Music Localization
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Upload one song. Get multiple country-ready versions — same music, new language.
          </p>
        </div>
        <LocalizationForm />
      </div>
    </div>
  );
}
