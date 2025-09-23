import React from "react";

function Services() {
  const services = [
    {
      icon: "🌐",
      title: "Lorem ipsum dolor",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo."
    },
    {
      icon: "🛒",
      title: "Consectetur adipiscing",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo."
    },
    {
      icon: "☁️",
      title: "Lorem ipsum dolor",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo."
    },
    {
      icon: "🌍",
      title: "Consectetur adipiscing",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo."
    },
    {
      icon: "✈️",
      title: "Lorem ipsum dolor",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo."
    },
    {
      icon: "📊",
      title: "Consectetur adipiscing",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo."
    }
  ];

  return (
    <section className="services">
      <div className="services__header">
        <h2>OUR SERVICES</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit duis sed dapibus
          leonec.
        </p>
      </div>
      <div className="services__grid">
        {services.map((service, index) => (
          <div key={index} className="service__card">
            <div className="service__icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}