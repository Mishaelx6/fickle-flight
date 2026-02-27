import { useState } from "react";

/* ─────────────────────────────────────────
   GLOBAL STYLES (injected once)
───────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Poppins', sans-serif; background: #f3f6fd; }
  input, button, select { font-family: 'Poppins', sans-serif; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes popIn {
    from { opacity: 0; transform: scale(0.92); }
    to   { opacity: 1; transform: scale(1); }
  }
`;

/* ─────────────────────────────────────────
   COLOURS  (exact from design)
───────────────────────────────────────── */
const C = {
  blue:       "#2C6BED",
  blueDark:   "#1B3F7A",
  blueLight:  "#EBF0FE",
  orange:     "#FF6B35",
  text:       "#1C1C1E",
  textSub:    "#6B7280",
  textLight:  "#9CA3AF",
  bg:         "#F3F6FD",
  white:      "#FFFFFF",
  border:     "#E5E7EB",
  heroBg:     "#1A3880",
  star:       "#F59E0B",
  green:      "#10B981",
};

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const POPULAR_DESTS = [
  { city:"Paris",   country:"France",  price:"$699",   img:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80" },
  { city:"Greece",  country:"GRC",     price:"$1,075", img:"https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=80" },
  { city:"Norway",  country:"NOR",     price:"$895",   img:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=80" },
  { city:"Iceland", country:"ICE",     price:"$1,245", img:"https://images.unsplash.com/photo-1474690870753-1b92efa1f2d8?w=400&q=80" },
];

const HOLIDAYS = [
  { name:"Bali",    sub:"ID",  price:"$899", img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80" },
  { name:"Swiss",   sub:"CH",  price:"$900", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80" },
  { name:"Boracay", sub:"PH",  price:"$699", img:"https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=400&q=80" },
  { name:"Palawan", sub:"PH",  price:"$789", img:"https://images.unsplash.com/photo-1573790387438-4da905039392?w=400&q=80" },
];

const STAYS = [
  { name:"Matterhorn Suites", loc:"Zermatt, CH",  price:"$175", rating:4.9, reviews:188, img:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80" },
  { name:"Discovery Shores",  loc:"Boracay, PH",  price:"$265", rating:4.6, reviews:215, img:"https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=400&q=80" },
  { name:"Arctic Hut",        loc:"Tromsø, NO",   price:"$430", rating:4.7, reviews:79,  img:"https://images.unsplash.com/photo-1551582045-6ec9c11d8697?w=400&q=80" },
  { name:"Lake Louise Inn",   loc:"Banff, CA",    price:"$244", rating:4.5, reviews:92,  img:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80" },
];

const FLIGHTS = [
  { airline:"Turkish Airlines",   logo:"🇹🇷", dep:"11:35 PM", depCode:"SIN", arr:"4:45 PM",  arrCode:"LAX", stops:"2 stops · 20h 10m",  price:"S$723",  badge:null },
  { airline:"Singapore Airlines", logo:"🇸🇬", dep:"8:45 PM",  depCode:"SIN", arr:"7:55 PM",  arrCode:"LAX", stops:"1 Stop · 21h 10m",   price:"S$900",  badge:"Cheapest" },
  { airline:"Japan C-Firms",      logo:"🇯🇵", dep:"9:20 PM",  depCode:"SIN", arr:"9:50 PM",  arrCode:"LAX", stops:"1 Stop · 17h 30m",   price:"S$859",  badge:null },
  { airline:"JAL",                logo:"🇯🇵", dep:"6:35 PM",  depCode:"SIN", arr:"9:50 PM",  arrCode:"LAX", stops:"1 Stop · 26h 15m",   price:"S$936",  badge:null },
  { airline:"Garuda Indonesia",   logo:"🇮🇩", dep:"8:20 PM",  depCode:"SIN", arr:"9:50 PM",  arrCode:"LAX", stops:"1 Stop · 17h 30m",   price:"S$936",  badge:null },
  { airline:"Turkish Airlines",   logo:"🇹🇷", dep:"11:35 PM", depCode:"SIN", arr:"4:45 PM",  arrCode:"LAX", stops:"2 stops · 20h 10m",  price:"S$873",  badge:null },
  { airline:"Japan C-Firms",      logo:"🇯🇵", dep:"10:25 PM", depCode:"SIN", arr:"9:10 AM",  arrCode:"LAX", stops:"1 Stop · 15h 45m",   price:"S$859",  badge:null },
];

const RECENTLY_BOOKED = [
  { price:"S$1023", from:"SIN", to:"LAX", airline:"Turkish Airlines",   ago:"2 hrs ago" },
  { price:"S$1504", from:"SFO", to:"SIN", airline:"Singapore Airlines", ago:"3 hrs ago" },
  { price:"S$954",  from:"LAX", to:"SIN", airline:"Japan Airlines",     ago:"4 hrs ago" },
];

const HOTELS = [
  { name:"Holiday Inn Express...",     loyalty:"Loyalty Member Deal", rating:4.7, reviews:"1,026", price:"S$286/night", img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
  { name:"Freehand Los Angeles",       loyalty:"Loyalty Member Deal", rating:4.3, reviews:"1,641", price:"S$196/night", img:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80" },
  { name:"The Westin Bonaventure...",  loyalty:"Loyalty Member Deal", rating:4.1, reviews:"2,002", price:"S$280/night", img:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80" },
  { name:"The Ritz-Carlton, L.A.",     loyalty:"Loyalty Member Deal", rating:4.7, reviews:"1,156", price:"S$286/night", img:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80" },
];

/* ─────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────── */
function Stars({ rating }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:1 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} style={{ color: i < Math.floor(rating) ? C.star : C.border, fontSize:11 }}>★</span>
      ))}
      <span style={{ fontSize:11, color:C.textSub, marginLeft:3 }}>{rating}</span>
    </span>
  );
}

function Navbar({ page, setPage }) {
  const links = ["Explore","Search","Hotels","Offers"];
  return (
    <nav style={{
      background: C.white, borderBottom:`1px solid ${C.border}`,
      display:"flex", alignItems:"center", padding:"0 24px", height:52,
      position:"sticky", top:0, zIndex:200,
      boxShadow:"0 1px 4px rgba(0,0,0,0.06)"
    }}>
      <button onClick={() => setPage("explore")} style={{
        background:"none", border:"none", cursor:"pointer",
        fontWeight:700, fontSize:16, color:C.blue,
        marginRight:32, fontFamily:"inherit", letterSpacing:"-0.3px"
      }}>
        FickleFlight<span style={{ color:C.orange }}>.</span>
      </button>
      <div style={{ display:"flex", flex:1 }}>
        {links.map(l => {
          const key = l.toLowerCase();
          const active = page === key;
          return (
            <button key={l} onClick={() => setPage(key)} style={{
              background:"none", border:"none", cursor:"pointer",
              padding:"0 16px", height:52, fontSize:13, fontWeight:active?700:500,
              color: active ? C.blue : C.textSub,
              borderBottom: active ? `3px solid ${C.blue}` : "3px solid transparent",
              fontFamily:"inherit", transition:"color 0.15s"
            }}>{l}</button>
          );
        })}
      </div>
      <div style={{
        width:34, height:34, borderRadius:"50%",
        background:`linear-gradient(135deg, ${C.blue}, #6B46C1)`,
        display:"flex", alignItems:"center", justifyContent:"center",
        color:C.white, fontWeight:700, fontSize:13
      }}>U</div>
    </nav>
  );
}

function SearchBar({ from, setFrom, to, setTo, date, setDate, onSearch }) {
  return (
    <div style={{
      display:"flex", alignItems:"stretch", background:C.white,
      borderRadius:10, overflow:"hidden",
      boxShadow:"0 4px 20px rgba(0,0,0,0.14)",
    }}>
      <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", padding:"8px 14px", flex:1, borderRight:`1px solid ${C.border}` }}>
        <span style={{ fontSize:9, fontWeight:600, color:C.textLight, textTransform:"uppercase", letterSpacing:0.6 }}>From</span>
        <input value={from} onChange={e=>setFrom(e.target.value)}
          style={{ border:"none", outline:"none", fontSize:13, fontWeight:500, color:C.text, background:"transparent", marginTop:2 }} />
      </div>
      <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", padding:"8px 14px", flex:1, borderRight:`1px solid ${C.border}` }}>
        <span style={{ fontSize:9, fontWeight:600, color:C.textLight, textTransform:"uppercase", letterSpacing:0.6 }}>Arrival</span>
        <input value={to} onChange={e=>setTo(e.target.value)}
          style={{ border:"none", outline:"none", fontSize:13, fontWeight:500, color:C.text, background:"transparent", marginTop:2 }} />
      </div>
      <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", padding:"8px 14px", flex:"0 0 130px", borderRight:`1px solid ${C.border}` }}>
        <span style={{ fontSize:9, fontWeight:600, color:C.textLight, textTransform:"uppercase", letterSpacing:0.6 }}>Date</span>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)}
          style={{ border:"none", outline:"none", fontSize:12, color:C.text, background:"transparent", marginTop:2 }} />
      </div>
      <button onClick={onSearch} style={{
        background:C.orange, color:C.white, border:"none",
        padding:"0 22px", fontWeight:700, fontSize:12,
        cursor:"pointer", whiteSpace:"nowrap", letterSpacing:0.4,
        fontFamily:"inherit"
      }}>SEARCH FLIGHTS</button>
    </div>
  );
}

function Newsletter() {
  return (
    <div style={{ position:"relative", overflow:"hidden" }}>
      {/* white cloud cutout on top */}
      <div style={{
        position:"absolute", top:0, left:"-5%", right:"-5%", height:50,
        background:C.bg,
        borderRadius:"0 0 50% 50%",
        zIndex:1
      }}/>
      <div style={{
        background:`linear-gradient(160deg, #0F2461 0%, #1B3A9A 50%, #2563EB 100%)`,
        padding:"60px 24px 48px", textAlign:"center", position:"relative", zIndex:0
      }}>
        <p style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.55)", letterSpacing:1.2, textTransform:"uppercase", marginBottom:6 }}>
          SUBSCRIBE TO OUR NEWSLETTER
        </p>
        <h2 style={{ fontSize:22, fontWeight:700, color:C.white, marginBottom:8 }}>Get weekly updates</h2>
        <p style={{ fontSize:13, color:"rgba(255,255,255,0.6)", marginBottom:22 }}>Fill in your details to join the party!</p>
        <div style={{ display:"flex", flexDirection:"column", gap:10, maxWidth:280, margin:"0 auto" }}>
          {["Your name","Email address"].map(ph => (
            <input key={ph} placeholder={ph} style={{
              padding:"10px 14px", borderRadius:6, border:"none",
              fontSize:13, outline:"none", color:C.text
            }}/>
          ))}
          <button style={{
            padding:"10px", background:C.orange, color:C.white,
            border:"none", borderRadius:6, fontWeight:700, fontSize:13,
            cursor:"pointer", fontFamily:"inherit"
          }}>Submit</button>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ background:"#1C2B4A", padding:"28px 32px", color:"#8A9BBE" }}>
      <div style={{ maxWidth:960, margin:"0 auto", display:"grid", gridTemplateColumns:"2.5fr 1fr 1fr 1fr", gap:24 }}>
        <div>
          <div style={{ fontWeight:800, fontSize:15, color:C.white, marginBottom:8 }}>
            FickleFlight<span style={{ color:C.orange }}>.</span>
          </div>
          <p style={{ fontSize:11, lineHeight:1.7, marginBottom:14 }}>
            FickleFlight is your one-stop travel portal. We offer hassle-free flight and hotel bookings.
            We also have all your flight needs in your online shop.
          </p>
          <div style={{ display:"flex", gap:8 }}>
            {["f","in","tw"].map(s=>(
              <div key={s} style={{
                width:26, height:26, borderRadius:5, background:"#2E3F60",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:10, fontWeight:700, color:C.white, cursor:"pointer"
              }}>{s}</div>
            ))}
          </div>
        </div>
        {[
          { h:"Company",  items:["About Us","News","Careers","How we work"] },
          { h:"Support",  items:["Account","Support Centre","FAQ","Accessibility"] },
          { h:"More",     items:["Covid Advisory","Airline Fees","Tips","Quarantine Rules"] },
        ].map(col=>(
          <div key={col.h}>
            <div style={{ fontSize:13, fontWeight:700, color:C.white, marginBottom:10 }}>{col.h}</div>
            {col.items.map(i=>(
              <div key={i} style={{ fontSize:12, marginBottom:6, cursor:"pointer" }}>{i}</div>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   PAGE 1 — EXPLORE / HOME
───────────────────────────────────────── */
function ExplorePage({ setPage, from, setFrom, to, setTo, date, setDate }) {
  const cats = [
    { icon:"🏨", label:"Hotel",       bg:"#FFE8E8" },
    { icon:"🎡", label:"Attractions", bg:"#FFF3DC" },
    { icon:"🍽", label:"Eats",        bg:"#E6F9EE" },
    { icon:"🚌", label:"Transport",   bg:"#E5EDFF" },
    { icon:"🚕", label:"Taxi",        bg:"#F0E5FF" },
    { icon:"🎬", label:"Movies",      bg:"#E8F9E8" },
  ];

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      {/* ── HERO ── */}
      <div style={{
        background:`linear-gradient(160deg, #0F2461 0%, #1B3A9A 45%, #2563EB 80%, #60A5FA 100%)`,
        padding:"44px 24px 80px", position:"relative", overflow:"hidden"
      }}>
        <div style={{
          position:"absolute", inset:0, opacity:0.06,
          backgroundImage:"radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize:"26px 26px"
        }}/>
        <div style={{
          position:"absolute", bottom:-2, left:"-5%", right:"-5%", height:60,
          background:C.bg, borderRadius:"50% 50% 0 0 / 100% 100% 0 0"
        }}/>

        <div style={{ textAlign:"center", position:"relative", marginBottom:24 }}>
          <h1 style={{ fontSize:26, fontWeight:800, color:C.white, letterSpacing:"-0.5px", marginBottom:8 }}>
            Let's explore &amp; travel the world
          </h1>
          <p style={{ fontSize:13, color:"rgba(255,255,255,0.7)" }}>
            Find the best destinations and the most popular stays!
          </p>
        </div>

        <div style={{ display:"flex", justifyContent:"center", gap:20, marginBottom:10, position:"relative" }}>
          {["Return","One-way"].map((t,i)=>(
            <label key={t} style={{ display:"flex", alignItems:"center", gap:6, color:C.white, fontSize:13, cursor:"pointer" }}>
              <input type="radio" name="trip" defaultChecked={i===0} style={{ accentColor:C.orange }}/>
              {t}
            </label>
          ))}
        </div>

        <div style={{ maxWidth:680, margin:"0 auto", position:"relative" }}>
          <p style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.55)", letterSpacing:1, textTransform:"uppercase", marginBottom:7 }}>
            SEARCH FLIGHTS
          </p>
          <SearchBar from={from} setFrom={setFrom} to={to} setTo={setTo}
            date={date} setDate={setDate} onSearch={()=>setPage("search")} />
        </div>
      </div>

      <div style={{ maxWidth:960, margin:"0 auto", padding:"24px 16px 48px" }}>

        {/* RECENT SEARCHES */}
        <section style={{ marginBottom:28 }}>
          <p style={{ fontSize:10, fontWeight:700, color:C.textLight, letterSpacing:1.1, textTransform:"uppercase", marginBottom:12 }}>
            RECENT SEARCHES
          </p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            {[
              { from:"SIN", to:"LAX", date:"7 Sep 2021" },
              { from:"MY",  to:"DUB", date:"9 Sep 2021" },
            ].map((s,i)=>(
              <div key={i} onClick={()=>setPage("search")} style={{
                background:C.white, borderRadius:10, padding:"10px 18px",
                border:`1px solid ${C.border}`, cursor:"pointer",
                display:"flex", alignItems:"center", gap:10,
                boxShadow:"0 1px 4px rgba(0,0,0,0.05)"
              }}>
                <span style={{ fontWeight:700, fontSize:14, color:C.blue }}>{s.from}</span>
                <span style={{ color:C.textLight, fontSize:12 }}>✈ ✈</span>
                <span style={{ fontWeight:700, fontSize:14, color:C.blue }}>{s.to}</span>
                <span style={{ fontSize:11, color:C.textSub }}>Depart On: {s.date}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FINDING FOR INTERESTS */}
        <section style={{ marginBottom:28 }}>
          <p style={{ fontSize:10, fontWeight:700, color:C.textLight, letterSpacing:1.1, textTransform:"uppercase", marginBottom:12 }}>
            FINDING FOR INTERESTS
          </p>
          <div style={{ display:"flex", gap:14 }}>
            {cats.map((c,i)=>(
              <div key={c.label} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5, cursor:"pointer" }}>
                <div style={{
                  width:54, height:54, borderRadius:14, background:c.bg,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:22,
                  border: i===0 ? `2px solid ${C.orange}` : `2px solid transparent`,
                  boxShadow:"0 2px 8px rgba(0,0,0,0.06)"
                }}>{c.icon}</div>
                <span style={{ fontSize:11, color:C.textSub, fontWeight:500 }}>{c.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* MOST POPULAR DESTINATIONS */}
        <section style={{ marginBottom:28 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:14 }}>
            <div>
              <p style={{ fontSize:10, fontWeight:600, color:C.textLight, letterSpacing:0.8, textTransform:"uppercase", marginBottom:2 }}>
                PLAN YOUR NEXT TRIP
              </p>
              <h2 style={{ fontSize:17, fontWeight:700, color:C.text }}>Most Popular Destinations</h2>
            </div>
            <span style={{ fontSize:12, color:C.blue, cursor:"pointer", fontWeight:600 }}>View all destinations →</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
            {POPULAR_DESTS.map(d=>(
              <div key={d.city} style={{
                borderRadius:14, overflow:"hidden", position:"relative",
                cursor:"pointer", boxShadow:"0 4px 16px rgba(0,0,0,0.12)",
                height:155
              }}>
                <img src={d.img} alt={d.city} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                <div style={{
                  position:"absolute", inset:0,
                  background:"linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 55%)"
                }}/>
                <div style={{ position:"absolute", bottom:10, left:12, right:12 }}>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.65)", marginBottom:2 }}>{d.country}</div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ color:C.white, fontWeight:700, fontSize:14 }}>{d.city}</span>
                    <span style={{ color:"#FBBF24", fontWeight:800, fontSize:12 }}>{d.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RECOMMENDED HOLIDAYS */}
        <section style={{ marginBottom:28 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <h2 style={{ fontSize:17, fontWeight:700, color:C.text }}>Recommended Holidays</h2>
            <span style={{ fontSize:12, color:C.blue, cursor:"pointer", fontWeight:600 }}>View all holidays →</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
            {HOLIDAYS.map(h=>(
              <div key={h.name} style={{
                borderRadius:14, overflow:"hidden", background:C.white,
                boxShadow:"0 2px 10px rgba(0,0,0,0.08)", cursor:"pointer"
              }}>
                <img src={h.img} alt={h.name} style={{ width:"100%", height:115, objectFit:"cover", display:"block" }}/>
                <div style={{ padding:"9px 11px" }}>
                  <div style={{ fontWeight:700, fontSize:13, color:C.text }}>{h.name}</div>
                  <div style={{ color:C.blue, fontWeight:800, fontSize:14, marginTop:2 }}>{h.price}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* POPULAR STAYS */}
        <section>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <h2 style={{ fontSize:17, fontWeight:700, color:C.text }}>Popular Stays</h2>
            <span style={{ fontSize:12, color:C.blue, cursor:"pointer", fontWeight:600 }}
              onClick={()=>setPage("hotels")}>View all stays →</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
            {STAYS.map(s=>(
              <div key={s.name} style={{
                borderRadius:14, overflow:"hidden", background:C.white,
                boxShadow:"0 2px 10px rgba(0,0,0,0.08)", cursor:"pointer"
              }}>
                <div style={{ position:"relative" }}>
                  <img src={s.img} alt={s.name} style={{ width:"100%", height:115, objectFit:"cover", display:"block" }}/>
                  <div style={{
                    position:"absolute", top:8, right:8,
                    background:"rgba(255,255,255,0.9)", borderRadius:"50%",
                    width:24, height:24, display:"flex", alignItems:"center",
                    justifyContent:"center", fontSize:13, color:"#E11D48"
                  }}>♡</div>
                </div>
                <div style={{ padding:"10px 11px" }}>
                  <div style={{ fontSize:10, color:C.textLight }}>{s.loc}</div>
                  <div style={{ fontWeight:600, fontSize:12, color:C.text, margin:"2px 0 4px" }}>{s.name}</div>
                  <Stars rating={s.rating}/>
                  <div style={{ fontSize:10, color:C.textLight }}>({s.reviews} reviews)</div>
                  <div style={{ fontSize:13, fontWeight:700, color:C.text, margin:"5px 0 8px" }}>
                    {s.price}<span style={{ fontSize:10, fontWeight:400, color:C.textSub }}>/night</span>
                  </div>
                  <button style={{
                    width:"100%", padding:"5px 0",
                    background:"transparent", border:`1px solid ${C.blue}`,
                    borderRadius:6, color:C.blue, fontWeight:600,
                    fontSize:10, cursor:"pointer", fontFamily:"inherit", letterSpacing:0.3
                  }}>MORE DETAILS</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Newsletter/>
      <Footer/>
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE 2 — SEARCH / FLIGHTS
───────────────────────────────────────── */
function SearchPage({ from, setFrom, to, setTo, date, setDate }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      {/* HERO */}
      <div style={{
        background:`linear-gradient(160deg, #0F2461 0%, #1B3A9A 50%, #2563EB 100%)`,
        padding:"32px 40px 70px", position:"relative", overflow:"hidden"
      }}>
        <div style={{
          position:"absolute", inset:0, opacity:0.06,
          backgroundImage:"radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize:"26px 26px"
        }}/>
        <div style={{
          position:"absolute", bottom:-2, left:"-5%", right:"-5%", height:55,
          background:C.bg, borderRadius:"50% 50% 0 0 / 100% 100% 0 0"
        }}/>
        <h1 style={{ fontSize:24, fontWeight:800, color:C.white, marginBottom:20, position:"relative", letterSpacing:"-0.3px" }}>
          Where are you off too?
        </h1>
        <div style={{ maxWidth:720, position:"relative" }}>
          <SearchBar from={from} setFrom={setFrom} to={to} setTo={setTo}
            date={date} setDate={setDate} onSearch={()=>{}} />
        </div>
      </div>

      <div style={{ maxWidth:980, margin:"0 auto", padding:"18px 16px 48px", display:"grid", gridTemplateColumns:"195px 1fr 238px", gap:18 }}>

        {/* LEFT: Filters */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {[
            { title:"Stops",             items:["1 Stop","2 Stops"],                           checked:[true,true] },
            { title:"Booking Options",   items:["Book on FickleFlight","Official Airline Websites"], checked:[true,true] },
            { title:"Flight Experience", items:["No overnight flights","No long layovers"],    checked:[false,false] },
            { title:"Airlines",          items:["Singapore Airlines","Qatar Airways"],         checked:[true,true] },
          ].map(f=>(
            <div key={f.title} style={{
              background:C.white, borderRadius:12, padding:"13px 13px",
              boxShadow:"0 1px 6px rgba(0,0,0,0.06)"
            }}>
              <p style={{ fontSize:12, fontWeight:700, color:C.text, marginBottom:9 }}>{f.title}</p>
              {f.items.map((item,i)=>(
                <label key={item} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7, cursor:"pointer" }}>
                  <input type="checkbox" defaultChecked={f.checked[i]} style={{ accentColor:C.blue, width:13, height:13 }}/>
                  <span style={{ fontSize:12, color:C.textSub }}>{item}</span>
                </label>
              ))}
            </div>
          ))}
        </div>

        {/* CENTER: Results */}
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
            <span style={{ fontSize:12, color:C.textSub }}>10 out of 177 Results</span>
            <span style={{ fontSize:12, color:C.textSub }}>10 out of 177 Results</span>
          </div>
          {FLIGHTS.map((f,i)=>(
            <div key={i} style={{
              background:C.white, borderRadius:12, padding:"11px 13px",
              boxShadow:"0 1px 6px rgba(0,0,0,0.07)", marginBottom:7,
              display:"flex", alignItems:"center", gap:10,
              cursor:"pointer",
              animation:`fadeUp 0.3s ease ${i*0.04}s both`
            }}>
              <div style={{
                width:36, height:36, borderRadius:8, background:C.blueLight,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:19, flexShrink:0
              }}>{f.logo}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:10, color:C.textLight, marginBottom:1 }}>{f.airline}</div>
                <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                  <span style={{ fontWeight:700, fontSize:13, color:C.text }}>{f.dep}</span>
                  <span style={{ fontSize:9, color:C.textLight }}>{f.depCode}</span>
                  <div style={{ flex:1, position:"relative", height:14, display:"flex", alignItems:"center", minWidth:60 }}>
                    <div style={{ height:1, background:C.border, width:"100%" }}/>
                    <div style={{
                      position:"absolute", left:"50%", transform:"translateX(-50%)",
                      background:C.white, padding:"0 3px", fontSize:8, color:C.textLight,
                      whiteSpace:"nowrap"
                    }}>{f.stops}</div>
                  </div>
                  <span style={{ fontWeight:700, fontSize:13, color:C.text }}>{f.arr}</span>
                  <sup style={{ fontSize:8, color:C.orange, fontWeight:700 }}>+1</sup>
                  <span style={{ fontSize:9, color:C.textLight }}>{f.arrCode}</span>
                </div>
              </div>
              <div style={{ textAlign:"right", flexShrink:0 }}>
                {f.badge && (
                  <div style={{
                    fontSize:9, fontWeight:700, color:C.green, background:"#D1FAE5",
                    borderRadius:4, padding:"2px 6px", marginBottom:3, display:"inline-block"
                  }}>{f.badge}</div>
                )}
                <div style={{ fontWeight:800, fontSize:14, color:C.text }}>{f.price}</div>
              </div>
            </div>
          ))}
          <div style={{ textAlign:"center", marginTop:14 }}>
            <button style={{
              background:C.blue, color:C.white, border:"none",
              borderRadius:8, padding:"10px 28px", fontWeight:700,
              fontSize:13, cursor:"pointer", fontFamily:"inherit"
            }}>Show more results</button>
          </div>
        </div>

        {/* RIGHT: Recently Booked + Play Video */}
        <div>
          <p style={{ fontSize:10, fontWeight:700, color:C.textLight, letterSpacing:0.9, textTransform:"uppercase", marginBottom:10 }}>
            RECENTLY BOOKED
          </p>
          {RECENTLY_BOOKED.map((b,i)=>(
            <div key={i} style={{
              background:C.white, borderRadius:10, padding:"11px 12px",
              boxShadow:"0 1px 6px rgba(0,0,0,0.07)", marginBottom:8
            }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                    <span style={{ fontWeight:700, fontSize:12, color:C.text }}>{b.from}</span>
                    <span style={{ color:C.textLight, fontSize:10 }}>→</span>
                    <span style={{ fontWeight:700, fontSize:12, color:C.text }}>{b.to}</span>
                  </div>
                  <div style={{ fontSize:10, color:C.textSub, marginTop:2 }}>{b.airline}</div>
                </div>
                <span style={{ fontWeight:800, fontSize:13, color:C.blue }}>{b.price}</span>
              </div>
              <div style={{ fontSize:10, color:C.textLight, marginTop:5 }}>Booked {b.ago}</div>
            </div>
          ))}

          {/* PLAY VIDEO BUTTON */}
          <div style={{ marginTop:16 }}>
            <button onClick={()=>setPlaying(p=>!p)} style={{
              width:"100%", padding:"11px 14px",
              background: playing
                ? `linear-gradient(135deg,#EF4444,#F97316)`
                : `linear-gradient(135deg,${C.blue},#1B3A9A)`,
              color:C.white, border:"none", borderRadius:10,
              fontWeight:700, fontSize:13, cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center", gap:8,
              fontFamily:"inherit", transition:"background 0.3s",
              boxShadow:`0 4px 14px rgba(44,107,237,0.35)`
            }}>
              <span style={{ fontSize:15 }}>{playing?"⏹":"▶"}</span>
              {playing ? "Stop Video" : "Play Promo Video"}
            </button>
            {playing && (
              <div style={{
                marginTop:10, borderRadius:10, overflow:"hidden",
                background:"#0F172A", aspectRatio:"16/9",
                display:"flex", alignItems:"center", justifyContent:"center",
                animation:"popIn 0.25s ease"
              }}>
                <div style={{ textAlign:"center", color:C.white }}>
                  <div style={{ fontSize:36, marginBottom:6 }}>✈</div>
                  <div style={{ fontSize:12, opacity:0.6, marginBottom:10 }}>FickleFlight — Fly Anywhere</div>
                  <div style={{ width:70, height:3, background:C.orange, borderRadius:2, margin:"0 auto" }}/>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Newsletter/>
      <Footer/>
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE 3 — HOTELS
───────────────────────────────────────── */
function HotelsPage() {
  const [popup,  setPopup]  = useState(null);
  const [tab,    setTab]    = useState("Recommended");

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      {/* HERO */}
      <div style={{
        background:`linear-gradient(160deg, #0F2461 0%, #2563EB 100%)`,
        padding:"26px 32px 22px", position:"relative", overflow:"hidden"
      }}>
        <div style={{
          position:"absolute", inset:0, opacity:0.06,
          backgroundImage:"radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize:"26px 26px"
        }}/>
        <h1 style={{ fontSize:22, fontWeight:800, color:C.white, marginBottom:12, position:"relative" }}>
          Stays in Los Angeles
        </h1>
        <div style={{ display:"flex", gap:8, position:"relative" }}>
          {["Recommended","Price","Rating"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{
              padding:"5px 16px", borderRadius:20,
              background: tab===t ? C.white : "rgba(255,255,255,0.18)",
              color: tab===t ? C.blue : C.white,
              border:"none", cursor:"pointer", fontSize:12,
              fontWeight:600, fontFamily:"inherit"
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:960, margin:"0 auto", padding:"18px 16px 48px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <span style={{ fontSize:12, color:C.textSub, fontWeight:500 }}>230+ results</span>
          <button style={{
            display:"flex", alignItems:"center", gap:5,
            background:C.white, border:`1px solid ${C.border}`,
            borderRadius:7, padding:"5px 12px", fontSize:12,
            cursor:"pointer", fontFamily:"inherit", color:C.textSub
          }}>⚙ Filters</button>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          {/* Hotel list */}
          <div>
            {HOTELS.map((h,i)=>(
              <div key={i} style={{
                background:C.white, borderRadius:14, padding:13,
                boxShadow:"0 2px 10px rgba(0,0,0,0.07)", marginBottom:11,
                display:"flex", gap:12, cursor:"pointer",
                animation:`fadeUp 0.3s ease ${i*0.06}s both`
              }}>
                <div style={{ position:"relative", flexShrink:0 }}>
                  <img src={h.img} alt={h.name}
                    style={{ width:86, height:78, objectFit:"cover", borderRadius:10 }}/>
                  <div style={{
                    position:"absolute", top:6, right:6,
                    background:"rgba(255,255,255,0.85)", borderRadius:"50%",
                    width:20, height:20, display:"flex", alignItems:"center",
                    justifyContent:"center", fontSize:11
                  }}>♡</div>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:10, color:C.orange, fontWeight:600, marginBottom:2 }}>{h.loyalty}</div>
                  <div style={{ fontWeight:700, fontSize:13, color:C.text, marginBottom:3 }}>{h.name}</div>
                  <Stars rating={h.rating}/>
                  <span style={{ fontSize:10, color:C.textLight, marginLeft:4 }}>({h.reviews} reviews)</span>
                  <div style={{ marginTop:5, fontWeight:800, fontSize:14, color:C.text }}>{h.price}</div>
                  <button onClick={()=>setPopup(h)} style={{
                    marginTop:6, padding:"5px 12px",
                    background:C.blue, color:C.white, border:"none",
                    borderRadius:6, fontSize:11, cursor:"pointer",
                    fontWeight:600, fontFamily:"inherit"
                  }}>View Details</button>
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div style={{ position:"sticky", top:70, height:"fit-content" }}>
            <div style={{ borderRadius:14, overflow:"hidden", height:430, boxShadow:"0 4px 20px rgba(0,0,0,0.11)", position:"relative" }}>
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=700&q=80"
                alt="map" style={{ width:"100%", height:"100%", objectFit:"cover", opacity:0.5 }}
              />
              <div style={{ position:"absolute", inset:0 }}>
                {HOTELS.map((h,i)=>{
                  const pins=[[28,35],[50,30],[62,52],[40,66]];
                  return (
                    <div key={i} onClick={()=>setPopup(h)} style={{
                      position:"absolute", left:`${pins[i][0]}%`, top:`${pins[i][1]}%`,
                      transform:"translate(-50%,-50%)", cursor:"pointer"
                    }}>
                      <div style={{
                        background:C.white, color:C.blue, borderRadius:16,
                        padding:"3px 9px", fontSize:11, fontWeight:800,
                        boxShadow:"0 2px 10px rgba(0,0,0,0.22)", whiteSpace:"nowrap"
                      }}>{h.price.split("/")[0]}</div>
                    </div>
                  );
                })}
                <div style={{
                  position:"absolute", bottom:10, right:10,
                  background:"rgba(255,255,255,0.88)", borderRadius:7,
                  padding:"4px 10px", fontSize:10, color:C.textSub
                }}>Los Angeles, CA</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* POPUP MODAL */}
      {popup && (
        <div style={{
          position:"fixed", inset:0, background:"rgba(15,24,61,0.6)",
          display:"flex", alignItems:"center", justifyContent:"center", zIndex:400
        }} onClick={()=>setPopup(null)}>
          <div style={{
            background:C.white, borderRadius:20, padding:24, maxWidth:390, width:"92%",
            boxShadow:"0 28px 70px rgba(0,0,0,0.32)",
            animation:"popIn 0.22s ease", position:"relative"
          }} onClick={e=>e.stopPropagation()}>
            <img src={popup.img} alt={popup.name}
              style={{ width:"100%", height:175, objectFit:"cover", borderRadius:12, marginBottom:14 }}/>
            <div style={{ fontSize:10, color:C.orange, fontWeight:600, marginBottom:4 }}>{popup.loyalty}</div>
            <h2 style={{ fontSize:17, fontWeight:800, color:C.text, marginBottom:6 }}>{popup.name}</h2>
            <Stars rating={popup.rating}/>
            <span style={{ fontSize:11, color:C.textSub, marginLeft:5 }}>({popup.reviews} reviews)</span>
            <p style={{ fontSize:12, color:C.textSub, marginTop:11, lineHeight:1.65 }}>
              Experience world-class comfort in the heart of Los Angeles.
              Enjoy premium amenities, stunning city views and outstanding personalised service.
            </p>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:16 }}>
              <div>
                <div style={{ fontSize:10, color:C.textLight }}>Per night from</div>
                <div style={{ fontSize:20, fontWeight:800, color:C.blue }}>{popup.price}</div>
              </div>
              <button style={{
                background:`linear-gradient(135deg,${C.orange},#EF4444)`,
                color:C.white, border:"none", borderRadius:9,
                padding:"10px 22px", fontWeight:700, fontSize:13,
                cursor:"pointer", fontFamily:"inherit"
              }}>Book Now</button>
            </div>
            <button onClick={()=>setPopup(null)} style={{
              position:"absolute", top:14, right:14,
              background:"rgba(0,0,0,0.07)", border:"none",
              borderRadius:"50%", width:27, height:27,
              display:"flex", alignItems:"center", justifyContent:"center",
              cursor:"pointer", fontSize:15, color:C.text, lineHeight:1
            }}>×</button>
          </div>
        </div>
      )}

      <Newsletter/>
      <Footer/>
    </div>
  );
}

/* ─────────────────────────────────────────
   ROOT APP
───────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("explore");
  const [from, setFrom] = useState("Singapore (SIN)");
  const [to,   setTo]   = useState("Los Angeles (LA)");
  const [date, setDate] = useState("2023-01-05");

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar page={page} setPage={setPage}/>
      {page==="explore" && (
        <ExplorePage setPage={setPage}
          from={from} setFrom={setFrom}
          to={to} setTo={setTo}
          date={date} setDate={setDate}/>
      )}
      {page==="search" && (
        <SearchPage setPage={setPage}
          from={from} setFrom={setFrom}
          to={to} setTo={setTo}
          date={date} setDate={setDate}/>
      )}
      {page==="hotels" && <HotelsPage/>}
      {page==="offers" && (
        <div style={{ padding:80, textAlign:"center", color:C.textSub }}>
          <div style={{ fontSize:48 }}>🎁</div>
          <h2 style={{ marginTop:16 }}>Offers coming soon!</h2>
        </div>
      )}
    </>
  );
}