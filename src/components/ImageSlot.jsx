// Register every local image manually: import it below, then add a named slot to `images`.
// Do not scan the folder or construct image paths dynamically.
//
// Example: <ImageSlot name="logo" alt="Dream Service Software" />
//          → src/assets/images/logo.png is displayed.

import ankit from "../assets/images/ankit.jpeg";
import appStoreBadge from "../assets/images/appstore.png";
import blogHero from "../assets/images/bloghero.jpg";
import facebookIcon from "../assets/images/icon-facebook.png";
import commercialDashboard from "../assets/images/sales-CRM-Mockup.png";
import commercialPricing from "../assets/images/sales-CRM-Mockup-1.png";
import doorToDoorDashboard from "../assets/images/Group-444.png";
import dispatchServiceSetup from "../assets/images/group-449.png";
import leadNowBigBlueBug from "../assets/images/leadnow-big-blue-bug.svg";
import leadNowClark from "../assets/images/leadnow-clark.svg";
import leadNowCycle from "../assets/images/leadnow1.jpg";
import leadNowPeachtree from "../assets/images/leadnow-peachtree.svg";
import leadNowTurner from "../assets/images/leadnow-turner.png";
import leadNowViking from "../assets/images/leadnow-viking.png";
import instagramIcon from "../assets/images/insta.png";
import linkedinIcon from "../assets/images/icon-linkedin.png";
import whatsappIcon from "../assets/images/icon-whatsapp.png";
import quacitoLogo from "../assets/images/logo-quacito.png";
import logo from "../assets/images/logo.png";
import nitesh from "../assets/images/nitesh.jpg";
import peachtreeCustomerPhoto from "../assets/images/peachtree.jpg";
import platformChart from "../assets/images/platform-chart.png";
import routePlanningDay from "../assets/images/route-planning-day.png";
import routePlanningOptimizer from "../assets/images/route-planning-optimizer.jpg";
import doorToDoorTerritory from "../assets/images/plan-price.jpg";
import playStoreBadge from "../assets/images/playstore.png";
import rickey from "../assets/images/rickey.jpg";
import sameer from "../assets/images/sameer.jpg"; 
import doorToDoorClosing from "../assets/images/sell-take.jpg";
import doorToDoorBackOffice from "../assets/images/signed-door.jpg";
import dissatisfiedStat from "../assets/images/stat-dissatisfied.png";
import lostRevenueStat from "../assets/images/stat-lost-revenue.png";
import opsOverheadStat from "../assets/images/stat-ops-overhead.png";
import trusted1 from "../assets/images/trusted-1.png";
import trusted2 from "../assets/images/mccall.png";
import trusted3 from "../assets/images/jpmchale.svg";
import trusted4 from "../assets/images/clark-pest.png";
import trusted5 from "../assets/images/trusted-5.png";
import dispatchBoard from "../assets/images/vrm-Dispatch.png";
import udita from "../assets/images/udita.png";

const images = {
  ankit,
  "badge-app-store": appStoreBadge,
  "badge-google-play": playStoreBadge,
  "blog-hero": blogHero,
  "icon-facebook": facebookIcon,
  "commercial-dashboard": commercialDashboard,
  "commercial-pricing": commercialPricing,
  "door-to-door-dashboard": doorToDoorDashboard,
  "dispatch-service-setup": dispatchServiceSetup,
  "dispatch-board": dispatchBoard,
  "leadnow-big-blue-bug": leadNowBigBlueBug,
  "leadnow-clark": leadNowClark,
  "leadnow-cycle": leadNowCycle,
  "leadnow-peachtree": leadNowPeachtree,
  "leadnow-turner": leadNowTurner,
  "leadnow-viking": leadNowViking,
  "door-to-door-territory": doorToDoorTerritory,
  "door-to-door-closing": doorToDoorClosing,
  "door-to-door-back-office": doorToDoorBackOffice,
  "icon-instagram": instagramIcon,
  "icon-linkedin": linkedinIcon,
  "icon-whatsapp": whatsappIcon,
  "logo-quacito": quacitoLogo,
  logo,
  nitesh,
  "peachtree-customer-photo": peachtreeCustomerPhoto,
  "platform-chart": platformChart,
  "route-planning-day": routePlanningDay,
  "route-planning-optimizer": routePlanningOptimizer,
  rickey,
  sameer,
  "stat-dissatisfied": dissatisfiedStat,
  "stat-lost-revenue": lostRevenueStat,
  "stat-ops-overhead": opsOverheadStat,
  "trusted-1": trusted1,
  "trusted-2": trusted2,
  "trusted-3": trusted3,
  "trusted-4": trusted4,
  "trusted-5": trusted5,
  udita,
};

export default function ImageSlot({ name, alt = "", label, className = "", style }) {
  const src = images[name];

  if (src) {
    return <img className={`img-slot ${className}`} src={src} alt={alt} style={style} />;
  }

  return (
    <div
      className={`img-slot img-slot--placeholder ${className}`}
      style={style}
      role="img"
      aria-label={alt || name}
      title={`Import src/assets/images/${name}.png in ImageSlot.jsx`}
    >
      {label || name}
    </div>
  );
}
