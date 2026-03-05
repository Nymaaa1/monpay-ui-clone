import iconEmail from "@/assets/img/icon/icon-email.png";
import iconPhone from "@/assets/img/icon/icon-phone-contact.png";
import iconLocation from "@/assets/img/icon/icon-location-pin.png";
import iconHeadset from "@/assets/img/icon/icon-headset.png";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(135deg, hsl(263,84%,55%) 0%, hsl(240,80%,58%) 35%, hsl(220,90%,56%) 60%, hsl(187,94%,43%) 100%)",
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "40px 15px 20px",
          color: "#fff",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 32,
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          {/* Customer Service */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={iconHeadset} alt="" style={{ width: 28, height: 28, filter: "brightness(0) invert(1)" }} />
            <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 0.3 }}>
              Хэрэглэгчийн үйлчилгээний төв
            </span>
          </div>

          {/* Email */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={iconEmail} alt="" style={{ width: 18, height: 18, filter: "brightness(0) invert(1)" }} />
            <span style={{ fontSize: 13 }}>merchantservice@mobicom.mn</span>
          </div>

          {/* Phone */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={iconPhone} alt="" style={{ width: 18, height: 18, filter: "brightness(0) invert(1)" }} />
            <span style={{ fontSize: 13 }}>+976 7577-1977</span>
          </div>

          {/* Location */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={iconLocation} alt="" style={{ width: 18, height: 18, filter: "brightness(0) invert(1)" }} />
            <span style={{ fontSize: 13 }}>
              Монгол улс, Улаанбаатар хот
            </span>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.25)",
            margin: "24px 0 16px",
          }}
        />

        {/* Copyright */}
        <p
          style={{
            textAlign: "center",
            fontSize: 12,
            margin: 0,
            opacity: 0.8,
          }}
        >
          ©2020 - Powered by MobiFinance. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
