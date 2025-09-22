import React from "react";


// Small Button primitive so this file is standalone. Replace with your app's Button if you have one.
const Button = ({ children, className = "", ...props }) => (
<button className={`mlp-btn ${className}`} {...props}>
{children}
</button>
);


function Navbar() {
const [open, setOpen] = React.useState(false);


return (
<header className="mlp-navbar">
<div className="mlp-navbar__inner">
<a href="#" className="mlp-brand" aria-label="Genzic home">
<div className="mlp-brand__logo">R</div>
<span className="mlp-brand__text">React Langing Page</span>
</a>


<nav className="mlp-nav" role="navigation" aria-label="Primary">
<a className="mlp-nav__link" href="#features">Features</a>
<a className="mlp-nav__link" href="#pricing">Pricing</a>
<a className="mlp-nav__link" href="#about">About</a>
<a className="mlp-nav__cta" href="#get"><Button>Get Started</Button></a>
</nav>


<button
className="mlp-hamburger"
onClick={() => setOpen((s) => !s)}
aria-expanded={open}
aria-label={open ? "Close menu" : "Open menu"}
>
<svg
className={`mlp-hamburger__icon ${open ? "open" : ""}`}
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
xmlns="http://www.w3.org/2000/svg"
aria-hidden
>
<path className="line top" d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
<path className="line mid" d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
<path className="line bot" d="M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
</svg>
</button>
</div>


<div className={`mlp-mobile ${open ? "open" : ""}`} role="menu">
<a className="mlp-mobile__link" href="#features">Features</a>
<a className="mlp-mobile__link" href="#pricing">Pricing</a>
<a className="mlp-mobile__link" href="#about">About</a>
<div className="mlp-mobile__cta"><Button className="w-full">Get Started</Button></div>
</div>
</header>
);
}
export default Navbar;