
import React from "react";

import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import PhoneIcon from "@mui/icons-material/Phone";

const socialLinks = [
  {
    name: "WhatsApp",
    icon: <WhatsAppIcon />,
    className: "whatsapp",
    url: "https://wa.me/918848613225?text=Hello%20Bharath%20Two%20Wheelers",
  },
  {
    name: "Location",
    icon: <FmdGoodIcon />,
    className: "location",
    url: "https://maps.app.goo.gl/H2C7CpwRDGcPupfF6",
  },
  {
    name: "Call Us",
    icon: <PhoneIcon />,
    className: "phone",
    url: "tel:+918129343792",
  },
  {
    name: "Instagram",
    icon: <InstagramIcon />,
    className: "instagram",
    url: "https://www.instagram.com/bharath_two_wheelers?jplx=MTljbmlxcWt2cXF5aw==",
  },
];

export default function FollowUs() {
  return (
    <div className="follow-us-sidebar">
      <div className="follow-us-label">Follow Us</div>

      <div className="follow-us-icons">
        {socialLinks.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            title={item.name}
            className={`follow-us-icon ${item.className}`}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
