import React from "react";


function Features() {
  const items = [
    {
      icon: "🚀",
      title: "Fast Performance",
      desc: "Optimized for speed and smooth experience across all devices."
    },
    {
      icon: "🎨",
      title: "Modern Design",
      desc: "Clean, minimal and user-friendly layouts that stand out."
    },
    {
      icon: "🔒",
      title: "Secure",
      desc: "Built with best practices to keep your data safe and private."
    },
    {
      icon: "⚡",
      title: "Easy Integration",
      desc: "Connect with your favorite tools in just a few clicks."
    }
  ];

  return (
    <section className="features">
      <div className="features__inner">
        {items.map((item, index) => (
          <div key={index} className="feature-card">
            <div className="feature-card__icon">{item.icon}</div>
            <h3 className="feature-card__title">{item.title}</h3>
            <p className="feature-card__desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
