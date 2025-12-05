import Logo from "@/components/Logo";

const ExpiredPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Logo />
      
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-coral mb-6">
            OFFER EXPIRED
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Sorry, this special offer has expired.
          </p>
          <a
            href="/"
            className="gradient-button text-primary-foreground inline-block"
          >
            Return to Home
          </a>
        </div>
      </main>
    </div>
  );
};

export default ExpiredPage;
