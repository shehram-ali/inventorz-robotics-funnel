import { useState } from "react";
import { Check } from "lucide-react";
import Logo from "@/components/Logo";

const UpsalePage = () => {
  const [selectedMissions, setSelectedMissions] = useState<number[]>([]);

  const missions = [
    {
      id: 1,
      name: "Mission 1 Laser Tripwire",
      description: "Kids build a laser security system, if you cut or obstruct the laser beam the buzzer screams. 10+ components. Cool project that teaches very important basic concepts of how sensors work etc, in a practical and fun way, as they solve a real problem they face, securing their cupboards etc. from friends and siblings.",
      price: 180,
      disabled: true,
    },
    {
      id: 2,
      name: "Mission 2 Flame Sensor Alarm",
      description: "Kids make a fire safety system, if the sensor detects any kind of flame 🔥 it starts to beep.",
      price: 180,
      disabled: false,
    },
    {
      id: 3,
      name: "Mission 3 Motion Controlled Fan",
      description: "Kids build a fan that turns off if no one is around and turns on if someone comes close to it. Eliminating the need for them to go and turn the fan on. This is a real problem they face where they forget to off the fan wasting electricity or they have to go and turn the fan on. Super fun project that again solves a real world problem.",
      price: 200,
      disabled: false,
    },
    {
      id: 4,
      name: "Mission 4 Self Watering Plant",
      description: "Kids make a plant that waters itself. How many of us have murdered plants by forgetting to water them? lol. They are automating a task they have to do everyday, and in the process they learn how pumps how relay works etc. They also eliminate the need of finding someone to take care of their plants when they are traveling. They are happy and the plants are happy, and they have learned concepts in the way that they can use to make many cooler projects.",
      price: 220,
      disabled: false,
    },
  ];

  const toggleMission = (id: number) => {
    if (missions.find((m) => m.id === id)?.disabled) return;
    setSelectedMissions((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const totalValue = missions.filter((m) => !m.disabled).reduce((sum, m) => sum + m.price, 0);
  const discountedPrice = 400;

  const handleAddToOrder = () => {
    // Integrate with Stripe
    alert("Redirecting to Stripe checkout...");
  };

  return (
    <div className="min-h-screen bg-background">
      <Logo />

      <main className="container mx-auto px-4 pb-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-bold text-coral mb-2">
            WAIT! YOUR ORDER IS <span className="underline">NOT</span> YET COMPLETE!
          </h1>
          <div className="bg-gradient-to-r from-secondary to-muted rounded-full py-3 px-8 inline-block mt-4">
            <span className="text-muted-foreground">ALMOST COMPLETE...</span>
          </div>
        </div>

        {/* Video Placeholder */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="aspect-video bg-card rounded-xl flex items-center justify-center border border-border">
            <p className="text-muted-foreground text-xl">Video Coming Soon</p>
          </div>
        </div>

        {/* Missions */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-foreground text-center mb-6">
            Complete Your Collection
          </h2>

          {missions.map((mission) => (
            <div
              key={mission.id}
              className={`product-card ${mission.disabled ? "disabled" : ""} ${selectedMissions.includes(mission.id) ? "selected" : ""} cursor-pointer`}
              onClick={() => toggleMission(mission.id)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-6 h-6 rounded border-2 flex items-center justify-center mt-1 ${mission.disabled ? "bg-muted border-muted" : selectedMissions.includes(mission.id) ? "bg-orange-title border-orange-title" : "border-muted-foreground"}`}>
                  {(mission.disabled || selectedMissions.includes(mission.id)) && (
                    <Check className="w-4 h-4 text-primary-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-orange-title mb-2">{mission.name}</h3>
                      <p className="text-foreground">{mission.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-xl font-bold text-orange-title">{mission.price} AED</div>
                      {mission.disabled && (
                        <span className="text-sm text-green-cta">Already purchased</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="text-center pt-8">
            <div className="text-xl mb-2">
              Value: <span className="price-crossed">{totalValue} AED</span>
            </div>
            <div className="text-3xl font-bold text-orange-title mb-6">
              Special Price: {discountedPrice} AED
            </div>
            <button
              onClick={handleAddToOrder}
              className="green-button text-foreground text-xl px-12 py-5"
              disabled={selectedMissions.length === 0}
            >
              ADD TO MY ORDER
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UpsalePage;
