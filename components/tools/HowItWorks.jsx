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
    <div className="tv2-panel-soft mt-14">
      <div className="text-center">
        <div className="tv2-eyebrow">How it works</div>
        <h2
          className="mt-3"
          style={{
            font: "700 clamp(1.4rem,2.2vw,1.85rem)/1.15 var(--font-sans-brand), sans-serif",
            color: "#0F141A",
            letterSpacing: "-0.02em",
          }}
        >
          Three steps, under a minute.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {displaySteps.map((item) => (
          <div
            key={item.step}
            style={{
              background: "#fff",
              border: "1px solid rgba(15,20,26,0.08)",
              borderRadius: 16,
              padding: "22px 20px",
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9999,
                background: "#E5F1FB",
                color: "#003060",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                font: "700 13px/1 var(--font-sans-brand), sans-serif",
              }}
            >
              {item.step}
            </div>
            <h3
              className="mt-4"
              style={{
                font: "700 15.5px/1.25 var(--font-sans-brand), sans-serif",
                color: "#0F141A",
                letterSpacing: "-0.01em",
              }}
            >
              {item.title}
            </h3>
            <p className="tv2-sub mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
