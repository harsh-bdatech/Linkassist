"use client";

export default function HowItWorks({ steps }) {
  const defaultSteps = [
    {
      step: 1,
      title: "Enter Your Input",
      description: "Tell us what you need help with",
    },
    {
      step: 2,
      title: "AI Generates",
      description: "Our AI creates optimized content",
    },
    {
      step: 3,
      title: "Copy & Use",
      description: "Pick your favorite and start posting",
    },
  ];

  const displaySteps = steps || defaultSteps;

  return (
    <div className="mt-12 bg-linear-to-b from-muted/50 to-background border border-border rounded-xl p-8">
      <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
        How It Works
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {displaySteps.map((item) => (
          <div key={item.step} className="text-center">
            <div className="w-12 h-12 bg-[#0066B2]/10 text-[#0066B2] rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
              {item.step}
            </div>
            <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
