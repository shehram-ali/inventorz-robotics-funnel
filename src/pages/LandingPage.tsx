import { useNavigate } from "react-router-dom";
import { Lock, Check } from "lucide-react";
import Logo from "@/components/Logo";
import kitBox from "@/assets/kit-box.png";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Logo />
      
      <main className="container mx-auto px-4 pb-12">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 text-orange-title mb-6">
            <Lock className="w-5 h-5" />
            <span className="uppercase tracking-wide">
              Unlock the <span className="underline font-bold">New Learning Mechanism</span>
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 mb-12">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-orange-title mb-4">
              FREE
            </h1>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              AI & ROBOTICS<br />
              MASTERCLASS<br />
              FOR <span className="text-orange-title">PARENTS</span>
            </h2>
          </div>

          <div className="relative">
            <img 
              src={kitBox} 
              alt="Mission 1 Laser Tripwire Kit" 
              className="w-72 md:w-96 object-contain"
            />
            <div className="absolute bottom-4 right-0 bg-green-cta text-foreground px-4 py-2 rounded-lg text-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎁</span>
                <div className="text-left">
                  <div className="text-sm font-bold">WATCH THE MASTERCLASS TO</div>
                  <div className="text-sm">
                    GET KIT WORTH <span className="price-crossed">180 AED</span> FOR <span className="font-bold">FREE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What You'll Learn Section */}
        <div className="max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-orange-title text-center mb-6">
            In the masterclass we are going to discuss
          </h3>
          <ul className="space-y-4 text-lg text-foreground">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-title flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-background" />
              </div>
              <span>4 things parents should absolutely avoid for their child's success with AI and robotics.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-title flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-background" />
              </div>
              <span>Discussion with a moon rover scientist with NASA about the best way to guide your kids get started.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-title flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-background" />
              </div>
              <span>Uncovering a new learning mechanism that parents can use to teach AI and robotics to their kids in a physical, hands-on and fun way.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-title flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-background" />
              </div>
              <span>You're also get a kit for free by the end of the class for you to have your kids started directly.</span>
            </li>
          </ul>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => navigate("/video")}
            className="gradient-button text-primary-foreground text-xl md:text-2xl px-12 py-5"
          >
            <div className="flex items-center gap-3">
              <Lock className="w-6 h-6" />
              <div>
                <div className="font-bold">UNLOCK THE FREE MASTERCLASS</div>
                <div className="text-sm font-normal">Click here to get your masterclass for FREE</div>
              </div>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
