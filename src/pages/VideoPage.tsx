import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import Logo from "@/components/Logo";
import CountdownTimer from "@/components/CountdownTimer";
import kitBox from "@/assets/kit-box.png";
import certificate from "@/assets/certificate.png";

const VideoPage = () => {
  const navigate = useNavigate();
  const [showOffer, setShowOffer] = useState(false);
  const [freeKitSelected, setFreeKitSelected] = useState(true);
  const [winterCampSelected, setWinterCampSelected] = useState(false);

  // For demo: show offer after 3 seconds (change to 50 minutes in production)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOffer(true);
    }, 3000); // Change to 50 * 60 * 1000 for 50 minutes
    return () => clearTimeout(timer);
  }, []);

  const calculateTotal = () => {
    let total = 0;
    if (freeKitSelected) total += 30; // Shipping only
    if (winterCampSelected) total += 600;
    return total;
  };

  const handleConfirmOrder = () => {
    // In production, integrate with Stripe here
    navigate("/upsale");
  };

  return (
    <div className="min-h-screen bg-background">
      <Logo />

      <main className="container mx-auto px-4 pb-12">
        {/* Video Embed */}
        <div className="max-w-4xl mx-auto mb-12">
          <div
            id="vidalytics_embed_feCrQ4aFjfowvTk8"
            style={{ width: "100%", position: "relative", paddingTop: "56.25%" }}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function (v, i, d, a, l, y, t, c, s) {
                    y='_'+d.toLowerCase();c=d+'L';if(!v[d]){v[d]={};}if(!v[c]){v[c]={};}if(!v[y]){v[y]={};}var vl='Loader',vli=v[y][vl],vsl=v[c][vl + 'Script'],vlf=v[c][vl + 'Loaded'],ve='Embed';
                    if (!vsl){vsl=function(u,cb){
                        if(t){cb();return;}s=i.createElement("script");s.type="text/javascript";s.async=1;s.src=u;
                        if(s.readyState){s.onreadystatechange=function(){if(s.readyState==="loaded"||s.readyState=="complete"){s.onreadystatechange=null;vlf=1;cb();}};}else{s.onload=function(){vlf=1;cb();};}
                        i.getElementsByTagName("head")[0].appendChild(s);
                    };}
                    vsl(l+'loader.min.js',function(){if(!vli){var vlc=v[c][vl];vli=new vlc();}vli.loadScript(l+'player.min.js',function(){var vec=v[d][ve];t=new vec();t.run(a);});});
                })(window, document, 'Vidalytics', 'vidalytics_embed_feCrQ4aFjfowvTk8', 'https://fast.vidalytics.com/embeds/Uff8eYqQ/feCrQ4aFjfowvTk8/');
              `,
            }}
          />
        </div>

        {/* Offer Section - appears after 50 minutes */}
        {showOffer && (
          <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
            {/* Countdown */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-coral mb-4">
                ⏰ LIMITED TIME OFFER - EXPIRES IN:
              </h2>
              <CountdownTimer initialSeconds={24 * 60 * 60} />
            </div>

            {/* Free Kit Option */}
            <div
              className={`product-card mb-6 cursor-pointer ${freeKitSelected ? "selected" : ""}`}
              onClick={() => setFreeKitSelected(!freeKitSelected)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-6 h-6 rounded border-2 flex items-center justify-center mt-1 ${freeKitSelected ? "bg-orange-title border-orange-title" : "border-muted-foreground"}`}>
                  {freeKitSelected && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex gap-4">
                      <img src={kitBox} alt="Laser Tripwire Kit" className="w-32 h-32 object-contain" />
                      <img src={certificate} alt="Certificate" className="w-32 h-24 object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-orange-title mb-2">Mission 1 Laser Tripwire Kit</h3>
                      <p className="text-foreground mb-2">
                        Kids build a laser security system, if you cut or obstruct the laser beam the buzzer screams.
                      </p>
                      <p className="text-foreground mb-2">10+ components</p>
                      <p className="text-muted-foreground text-sm">
                        Cool project that teaches very important basic concepts of how sensors work etc, in a practical and fun way,
                        as they solve a real problem they face, securing their cupboards etc. from friends and siblings.
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl price-crossed">180 AED</div>
                      <div className="text-3xl font-bold price-free">0 AED</div>
                      <div className="text-sm text-muted-foreground">+30 AED shipping</div>
                      <div className="text-xs text-coral mt-1">Limited to 1 per order</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Winter Camp Option */}
            <div
              className={`product-card mb-8 cursor-pointer ${winterCampSelected ? "selected" : ""}`}
              onClick={() => setWinterCampSelected(!winterCampSelected)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-6 h-6 rounded border-2 flex items-center justify-center mt-1 ${winterCampSelected ? "bg-orange-title border-orange-title" : "border-muted-foreground"}`}>
                  {winterCampSelected && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-orange-title mb-2">Winter Camp Course</h3>
                  <p className="text-foreground mb-2">
                    Complete hands-on AI & Robotics winter camp experience for your kids.
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-orange-title">600 AED</div>
                </div>
              </div>
            </div>

            {/* Total & Confirm */}
            <div className="text-center">
              <div className="text-2xl mb-4">
                Total: <span className="font-bold text-orange-title">{calculateTotal()} AED</span>
              </div>
              <button
                onClick={handleConfirmOrder}
                className="green-button text-foreground text-xl px-12 py-5"
                disabled={!freeKitSelected && !winterCampSelected}
              >
                CONFIRM ORDER
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default VideoPage;
