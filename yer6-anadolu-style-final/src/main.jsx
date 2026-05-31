
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Shield, Gavel, Users, Gauge, Wallet, Gamepad2, Ticket,
  LogOut, Search, Save, Bell, CheckCircle2, XCircle, Ban,
  UserPlus, FileText, ClipboardList, Home, Image as ImageIcon
} from "lucide-react";
import "./style.css";

const punishments = [
["Ailevi Değerlere Küfür (ADK)","3 Gün WL","Ağır","Genel"],
["Aktif Rolde Desteğe Çıkmak","4x Uyarı","Orta","Genel"],
["Aile Kıyafet Kurallarına Uymamak / Claimsiz Gezmek","3x Uyarı","Orta","Aile"],
["Başka Ailenin Claimini Kullanmak","1 Gün WL","Ağır","Aile"],
["Badcop (BC)","2 Gün WL + İhraç + CK","Ağır","Legal"],
["Bug Abuse","3 Gün WL","Ağır","Sistem"],
["Combatlog","2 Gün WL + Envanter Silinecek","Ağır","RP"],
["Copbait (Normal)","3x Uyarı","Orta","Legal"],
["Copbait (Rol Baltalama)","2 Gün WL","Ağır","Legal"],
["Destekte Yetkiliye Saygısızlık/Küfür","1 Gün WL","Ağır","Destek"],
["Destekte Karşı Tarafa Saygısızlık","3x Uyarı","Orta","Destek"],
["Dini Değerlere Küfür (DDK)","PERMA","Perma","Perma"],
["Donate Araç/Motor ile Soygun Yapmak","2x Uyarı","Orta","Soygun"],
["Dolandırıcılık Rolü","4x Uyarı","Orta","RP"],
["Dupe / Eşya-Silah Çoğaltma","PERMA","Perma","Perma"],
["Etkinlik Baltalamak","4x Uyarı + Kick + Devamında 1 Gün WL","Ağır","Etkinlik"],
["Fail RP","4x Uyarı","Orta","RP"],
["Fear RP","4x Uyarı","Orta","RP"],
["Force RP","4x Uyarı","Orta","RP"],
["Gang Up","1 Gün WL","Ağır","RP"],
["Gereksiz Agresif Başlatmak/Devam Ettirmek","4x Uyarı","Orta","RP"],
["Güvenli Bölgede Adam Kaçırmak","4x Uyarı","Orta","Güvenli Bölge"],
["Güvenli Bölge Dışındaki Rolü Güvenli Bölgede Devam Ettirmek","4x Uyarı","Orta","Güvenli Bölge"],
["Güvenli Bölgeye Dışarıdan Ateş Etmek","1 Gün WL","Ağır","Güvenli Bölge"],
["Güvenli Bölgede Agresif Rol Başlatmak","4x Uyarı","Orta","Güvenli Bölge"],
["Hile / 3. Parti Yazılım","PERMA","Perma","Perma"],
["IC/OOC Mixing","1 Gün WL","Ağır","RP"],
["Illegal RPF 1. Tespit","Sözlü Uyarı","Hafif","Illegal RPF"],
["Illegal RPF 2. Tespit","1x İllegal Uyarı + 3x Uyarı","Orta","Illegal RPF"],
["Illegal RPF 3. Tespit","2x İllegal Uyarı + 4x Uyarı","Ağır","Illegal RPF"],
["Illegal RPF 4. Tespit","PERMA BAN","Perma","Illegal RPF"],
["İllegal/Legal Yasağı Kuralını Çiğnemek","1 Gün WL","Ağır","Illegal"],
["İzinsiz E Çekmek","3x Uyarı","Orta","RP"],
["İzinsiz ERP","1 Gün WL","Ağır","RP"],
["İzinsiz Soygun / Banka-Kuyumcu","1 Gün WL","Ağır","Soygun"],
["Kadın Oyuncuya Cinsel Hakaret","2 Gün WL","Ağır","Genel"],
["Kadın Oyuncuya Taciz","PERMA","Perma","Perma"],
["Kamu Alanında Triggerlamak","3x Uyarı","Orta","RP"],
["Kaza Rolüne Girmemek","3x Uyarı","Orta","RP"],
["Kenevir/Meth Bölgesine Siren Açıp Girmek","4x Uyarı","Orta","Illegal"],
["Low RP","2 Gün WL","Ağır","RP"],
["Maskesiz Soygun","2x Uyarı","Orta","Soygun"],
["Meta Gaming","2 Gün WL","Ağır","RP"],
["Milli Değerlere Küfür (MDK)","PERMA","Perma","Perma"],
["NLR / New Life Rule","1 Gün WL","Ağır","RP"],
["Non-RP Driving","4x Uyarı","Orta","Araç"],
["OOC Kin","4x Uyarı","Orta","RP"],
["Pit Demirsiz Araçla Pit Atmak","4x Uyarı","Orta","Araç"],
["Polisin 5 Dakika Dolmadan Pit Atması","3x Uyarı","Orta","Legal"],
["Polis Kıyafeti Giymek / Sivil","3 Gün WL","Ağır","Legal"],
["Power Gaming","1 Gün WL","Ağır","RP"],
["Polis Soymak / Teçhizat-Legal Item Almak","4x Uyarı","Orta","Legal"],
["RDM","1 Gün WL","Ağır","RP"],
["Refuse RP","1 Gün WL","Ağır","RP"],
["Retarded RP","3x Uyarı","Orta","RP"],
["Revenge Kill","1 Gün WL","Ağır","RP"],
["Rol Baltalama","1 Gün WL","Ağır","RP"],
["Rol Block Uymamak","1 Gün WL","Ağır","RP"],
["Rol Check","1 Gün WL","Ağır","RP"],
["Rol Clear'ı Hatırlamak","1 Gün WL","Ağır","RP"],
["Rolde OOC Konuşmak","4x Uyarı","Orta","RP"],
["Saçma Hitaplarla Rol Baltalamak","5 Gün WL","Ağır","RP"],
["Sarı Sayfalarda 30 Dakika Geçmeden İlan Atmak","1x Uyarı","Hafif","Genel"],
["Sağlık Çalışanına Fiziksel Şiddet / Rehin Almak","4x Uyarı","Orta","Legal"],
["SS Dışında Adam Soymak","4x Uyarı","Orta","Soygun"],
["Soygunda Polis Gelmeden Gitmek / ATM-Ev Hariç","4x Uyarı","Orta","Soygun"],
["Sunucuya Küfür","PERMA","Perma","Perma"],
["Tehdit / Şantaj / Data Sorgusu / Sanal Mafyacılık","PERMA","Perma","Perma"],
["Triggerlamak","1 Gün WL","Ağır","RP"],
["Üniformalı Polisi 30+ Dakika Esir Tutmak","3x Uyarı","Orta","Legal"],
["VDM","1 Gün WL","Ağır","Araç"],
["Yanlış /ME ve /DO Kullanımı","3x Uyarı","Orta","RP"],
["Yayıncıları Ghostlamak","1 Gün WL","Ağır","Yayıncı"],
["Yayıncının Yayınını Baltalamak","1 Gün WL","Ağır","Yayıncı"],
["Yetkiliyi Kandırmak","2 Gün WL","Ağır","Yetkili"],
["Yetkiliye Ağır Hakaret","4 Gün WL","Ağır","Yetkili"],
["Yetkiliye Hakaret","1 Gün WL","Ağır","Yetkili"],
["Yetkiliye Melek vb. Demek","4x Uyarı","Orta","Yetkili"],
["WL Cezası Varken Oyuna Girmek / Quit Atıp Geri Girmek","1 Gün WL","Ağır","Sistem"],
].map(([name, penalty, level, category], id) => ({ id: id + 1, name, penalty, level, category }));

const categories = ["Tümü", ...Array.from(new Set(punishments.map(p => p.category)))];

const ranks = [
  { name:"Staff I",level:10,staff:false,app:false,punish:false,ticket:true },
  { name:"Staff II",level:20,staff:false,app:false,punish:true,ticket:true },
  { name:"Staff III",level:30,staff:false,app:false,punish:true,ticket:true },
  { name:"Staff IV",level:40,staff:false,app:false,punish:true,ticket:true },
  { name:"Staff V",level:50,staff:false,app:false,punish:true,ticket:true },
  { name:"Head Staff",level:60,staff:false,app:true,punish:true,ticket:true },
  { name:"Guide Staff",level:65,staff:false,app:true,punish:true,ticket:true },
  { name:"General Staff",level:70,staff:false,app:true,punish:true,ticket:true },
  { name:"Moderatör",level:75,staff:false,app:true,punish:true,ticket:true },
  { name:"Head Moderatör",level:80,staff:true,app:true,punish:true,ticket:true },
  { name:"Trial Admin",level:90,staff:true,app:true,punish:true,ticket:true },
  { name:"General Admin",level:100,staff:true,app:true,punish:true,ticket:true },
];

const supportTypes = ["Kayıt Talebi","Oyuncu Şikayet","Ban İtiraz","Yetkili Şikayet","Teknik Destek","Diğer"];
const starterAdmins = [
  { username:"Arda Eker", password:"Arda1234", discordId:"1144954440667910155", role:"General Admin" },
  { username:"Can Polat", password:"123456", discordId:"987654321098765432", role:"General Admin" },
];

function getRank(role){ return ranks.find(r => r.name === role) || ranks[0]; }
function isValidSteam(url){ return /^https:\/\/steamcommunity\.com\/(id|profiles)\/[A-Za-z0-9_-]+\/?$/.test(String(url || "").trim()); }

function Button({children,onClick,disabled=false,variant="primary",className=""}) {
  return <button disabled={disabled} onClick={onClick} className={`btn ${variant==="ghost" ? "btnGhost":"btnPrimary"} ${className}`}>{children}</button>;
}
function Card({children,className=""}){ return <div className={`card ${className}`}>{children}</div>; }
function Field({value,onChange,placeholder,type="text",disabled=false}){ return <input disabled={disabled} type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="field" />; }
function TextArea({value,onChange,placeholder,disabled=false}){ return <textarea disabled={disabled} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="textarea" />; }
function Badge({children,tone="default"}){ return <span className={`badge ${tone}`}>{children}</span>; }
function Row({children}){ return <div className="row">{children}</div>; }
function Warn({text}){ return <div className="warn">{text}</div>; }
function Stat({icon:Icon,title,value}){ return <Card className="stat"><Icon className="statIcon"/><div><p>{title}</p><b>{value}</b></div></Card>; }
function LogBox({logs}){ return <Card className="p24"><h2>Loglar</h2><div className="list">{logs.map((l,i)=><div key={i} className="log"><Shield size={16}/><span>{l}</span></div>)}</div></Card>; }

function LogoMark({small=false}) {
  return <div className={small ? "logo small" : "logo"}><span>Y6</span></div>;
}

function Landing({go}) {
  return <div className="landing">
    <header className="topNav">
      <LogoMark small/>
      <nav className="pillNav">
        <button className="active" onClick={()=>go("home")}>ANA SAYFA</button>
        <button onClick={()=>go("rules")}>KURALLAR</button>
        <button onClick={()=>go("wiki")}>WİKİ</button>
      </nav>
      <Button onClick={()=>go("admin-login")} className="panelBtn">PANEL</Button>
    </header>

    <section className="hero">
      <div className="birds b1">⌁</div><div className="birds b2">⌁</div><div className="birds b3">⌁</div>
      <div className="heroInner">
        <LogoMark/>
        <div className="tag">TÜRK TEMA'DA YENİLİKÇİ BAKIŞ</div>
        <h1><span>YER6</span> ROLEPLAY</h1>
        <div className="onlineLine"><b>0</b><span>KİŞİ ŞU AN YER6'DA OYNUYOR</span></div>
        <div className="heroButtons">
          <Button onClick={()=>go("player-register")}>OYUNA BAĞLAN</Button>
          <Button variant="ghost" onClick={()=>go("discord")}>DISCORD SUNUCUSU</Button>
        </div>
      </div>
    </section>

    <section className="featuresSection">
      <div className="featuresText">
        <p className="redUpper">TOPLULUĞUN PARÇASI OL</p>
        <h2>Profesyonel Rol,<br/><span>Adil Yönetim.</span></h2>
        <p>YER6 Roleplay, yenilikçi sistemleri ve sosyal rolü öne çıkaran yapısıyla kesintisiz bir deneyim sunar.</p>
        <div className="activeBadge"><i/> 7/24 AKTİF</div>
      </div>
      <div className="featureGrid">
        <Card className="featureCard"><Wallet/><h3>Gelişmiş Ekonomi</h3><p>Dengeli ve sürdürülebilir oyun ekonomisi.</p></Card>
        <Card className="featureCard"><Gauge/><h3>Yüksek FPS</h3><p>Optimize edilmiş arayüz ve akıcı deneyim.</p></Card>
        <Card className="featureCard"><Users/><h3>Sosyal Rol</h3><p>Karakter etkileşimlerini öne çıkaran ortam.</p></Card>
        <Card className="featureCard"><Gavel/><h3>Adil Yönetim</h3><p>Her oyuncuya eşit mesafede duran tecrübeli kadro.</p></Card>
      </div>
    </section>

    <section className="gallerySection">
      <h2>OYUNDAN <span>KARELER</span></h2>
      <div className="galleryFrame">
        <div className="galleryMock">
          <ImageIcon size={52}/>
          <b>YER6 ROLEPLAY</b>
          <p>Sunucu içi görsellerini buraya ekleyebilirsin.</p>
        </div>
      </div>
    </section>

    <footer className="footer">
      <div className="footerBrand">
        <LogoMark small/>
        <div><h3>YER6 <span>ROLEPLAY</span></h3><small>YENİ NESİL ROL DENEYİMİ</small></div>
        <p>Türkiye'nin güçlü topluluklarından biri. Profesyonel yönetim ve optimize edilmiş sistemlerle kesintisiz eğlence.</p>
      </div>
      <div>
        <h4>BAĞLANTILAR</h4>
        <button onClick={()=>go("home")}>Ana Sayfa</button>
        <button onClick={()=>go("rules")}>Kurallar</button>
        <button onClick={()=>go("admin-login")}>Panel</button>
      </div>
      <div className="discordBox">
        <h4>DISCORD TOPLULUĞU</h4>
        <div className="discordCard"><LogoMark small/><div><b>YER6 Roleplay Sunucusu</b><p><span/> 3,000 Online · 9,800 Üye</p></div><Button> KATIL </Button></div>
      </div>
      <div className="copyright">© 2026 YER6 ROLEPLAY. TÜM HAKLARI SAKLIDIR.</div>
    </footer>
  </div>
}

function RuleTable({filteredPunishments, ruleSearch, setRuleSearch, categoryFilter, setCategoryFilter, onPunish}) {
  return <section className="section">
    <div className="filterBar">
      <div className="search"><Search size={18}/><input value={ruleSearch} onChange={e=>setRuleSearch(e.target.value)} placeholder="Ceza ara..." /></div>
      <select className="field categorySelect" value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
    </div>
    <Card>{filteredPunishments.map(p=><div key={p.id} className="punishRow"><span>{p.id}</span><button onClick={()=>onPunish && onPunish(p)}>{p.name}</button><Badge>{p.category}</Badge><Badge tone={p.level==="Perma"||p.level==="Ağır"?"bad":"warn"}>{p.penalty}</Badge>{onPunish && <Button onClick={()=>onPunish(p)}><Save size={16}/></Button>}</div>)}</Card>
  </section>;
}

export default function App() {
  const [view,setView] = useState("home");
  const [admins,setAdmins] = useState(starterAdmins);
  const [players,setPlayers] = useState([{username:"Onaylı Oyuncu",password:"123456",discordId:"123456789012345678",steamUrl:"https://steamcommunity.com/profiles/76561198000000001",status:"Onaylandı"}]);
  const [pendingPlayers,setPendingPlayers] = useState([]);
  const [tickets,setTickets] = useState([{id:"#1021",title:"RDM Şikayeti",type:"Oyuncu Şikayet",discordId:"123456789012345678",steamUrl:"",description:"RDM şikayeti",proof:"",assigned:"Boşta",state:"Açık"}]);
  const [applications,setApplications] = useState([]);
  const [bans,setBans] = useState([]);
  const [logs,setLogs] = useState(["[Sistem] Panel açıldı."]);
  const [authMode,setAuthMode] = useState("admin-login");
  const [auth,setAuth] = useState({username:"",password:"",discordId:"",steamUrl:""});
  const [currentAdmin,setCurrentAdmin] = useState(null);
  const [currentPlayer,setCurrentPlayer] = useState(null);
  const [active,setActive] = useState("Dashboard");
  const [ruleSearch,setRuleSearch] = useState("");
  const [categoryFilter,setCategoryFilter] = useState("Tümü");
  const [selectedPunishment,setSelectedPunishment] = useState(null);
  const [punishmentForm,setPunishmentForm] = useState({punishedDiscordId:"",staffDiscordId:"",proof:"",note:""});
  const [supportForm,setSupportForm] = useState({type:"Kayıt Talebi",title:"",description:"",proof:""});
  const [staffAppForm,setStaffAppForm] = useState({name:"",age:"",experience:"",reason:""});
  const [newStaff,setNewStaff] = useState({username:"",password:"",discordId:"",role:"Staff I"});
  const [banForm,setBanForm] = useState({discordId:"",steamUrl:"",reason:"AntiCheat Tespiti",duration:"PERMA"});
  const [playerSearch,setPlayerSearch] = useState("");

  const rank = currentAdmin ? getRank(currentAdmin.role) : null;
  const canStaff = Boolean(rank?.staff), canApp = Boolean(rank?.app), canPunish = Boolean(rank?.punish), canTicket = Boolean(rank?.ticket), canBan = Boolean(rank && rank.level >= 60);

  const filteredPunishments = useMemo(() => {
    const q = ruleSearch.toLowerCase();
    return punishments.filter(p => (`${p.name} ${p.penalty} ${p.category}`.toLowerCase().includes(q)) && (categoryFilter === "Tümü" || p.category === categoryFilter));
  }, [ruleSearch, categoryFilter]);

  const filteredPlayers = useMemo(() => {
    const q = playerSearch.toLowerCase();
    return players.filter(p => `${p.username} ${p.discordId} ${p.steamUrl}`.toLowerCase().includes(q));
  }, [players, playerSearch]);

  function addLog(t){ setLogs(prev => [`[${new Date().toLocaleString("tr-TR")}] ${t}`, ...prev]); }
  function go(target){ if(target==="home") return setView("home"); if(target==="rules") return setView("rules"); if(target==="wiki") return setView("wiki"); if(target==="discord") return setView("discord"); setAuthMode(target); setView("login"); }
  function resetAuth(){ setAuth({username:"",password:"",discordId:"",steamUrl:""}); }
  function loginAdmin(){ const a = admins.find(x => x.discordId === auth.discordId.trim() && x.password === auth.password.trim()); if(!a) return addLog("Admin giriş başarısız."); setCurrentAdmin(a); setView("admin"); setPunishmentForm(p => ({...p,staffDiscordId:a.discordId})); resetAuth(); addLog(`${a.username} admin girişi yaptı.`); }
  function registerPlayer(){
    const username=auth.username.trim(), password=auth.password.trim(), discordId=auth.discordId.trim(), steamUrl=auth.steamUrl.trim();
    if(!username || !password || !discordId || !steamUrl) return addLog("Oyuncu kayıt başarısız: tüm alanlar zorunlu.");
    if(!isValidSteam(steamUrl)) return addLog("Oyuncu kayıt başarısız: Steam profil linki geçersiz.");
    if(bans.some(b=>b.discordId===discordId && b.status==="Aktif")) return addLog("Banlı kullanıcı kayıt olamaz.");
    if(players.some(p=>p.discordId===discordId || p.steamUrl===steamUrl) || pendingPlayers.some(p=>p.discordId===discordId || p.steamUrl===steamUrl)) return addLog("Bu Discord ID veya Steam zaten kayıtlı/onay bekliyor.");
    setPendingPlayers(prev=>[{username,password,discordId,steamUrl,status:"Beklemede"},...prev]); resetAuth(); setAuthMode("player-login"); addLog(`Oyuncu kayıt başvurusu geldi: ${username}`);
  }
  function loginPlayer(){ const id=auth.discordId.trim(); if(bans.some(b=>b.discordId===id && b.status==="Aktif")) return addLog("Banlı oyuncu siteye giriş yapamaz."); const p=players.find(x=>x.discordId===id && x.password===auth.password.trim()); if(!p) return addLog("Oyuncu giriş başarısız veya onay bekliyor."); setCurrentPlayer(p); setView("player"); resetAuth(); addLog(`${p.username} oyuncu girişi yaptı.`); }
  function approvePlayer(id){ if(!canApp) return addLog("Bu rütbe oyuncu onaylayamaz."); const p=pendingPlayers.find(x=>x.discordId===id); if(!p) return; setPlayers(prev=>[{...p,status:"Onaylandı"},...prev]); setPendingPlayers(prev=>prev.filter(x=>x.discordId!==id)); addLog(`Oyuncu onaylandı: ${p.username}`); }
  function rejectPlayer(id){ if(!canApp) return addLog("Bu rütbe oyuncu reddedemez."); setPendingPlayers(prev=>prev.filter(x=>x.discordId!==id)); addLog(`Oyuncu kaydı reddedildi: ${id}`); }
  function createTicket(source="player"){ const discordId = source==="player" ? currentPlayer.discordId : supportForm.discordId; const steamUrl = source==="player" ? currentPlayer.steamUrl : supportForm.steamUrl; if(!discordId || !supportForm.title || !supportForm.description) return addLog("Destek açılamadı."); const t={id:`#${1024+tickets.length}`,type:supportForm.type,title:`${supportForm.type} - ${supportForm.title}`,discordId,steamUrl,description:supportForm.description,proof:supportForm.proof,assigned:"Boşta",state:"Açık"}; setTickets(prev=>[t,...prev]); setSupportForm({type:"Kayıt Talebi",title:"",description:"",proof:""}); addLog(`Destek açıldı: ${t.id}`); }
  function updateTicket(id,action){ if(!canTicket) return addLog("Bu rütbe destek işlemi yapamaz."); setTickets(prev=>prev.map(t=>t.id!==id?t:action==="assign"?{...t,assigned:currentAdmin.username}:action==="review"?{...t,state:"İncelemede"}:action==="close"?{...t,state:"Kapalı"}:t)); addLog(`Destek işlemi: ${id} - ${action}`); }
  function submitPunishment(){ if(!canPunish) return addLog("Bu rütbe ceza veremez."); if(!selectedPunishment || !punishmentForm.punishedDiscordId || !punishmentForm.staffDiscordId) return addLog("Ceza için Discord ID zorunlu."); addLog(`CEZA LOG | ${selectedPunishment.name} | ${selectedPunishment.penalty} | Ceza yiyen: ${punishmentForm.punishedDiscordId} | Yetkili: ${punishmentForm.staffDiscordId}`); setSelectedPunishment(null); }
  function submitStaffApplication(){ if(!staffAppForm.name || !staffAppForm.reason) return addLog("Yetkili başvurusu için isim ve açıklama zorunlu."); if(applications.some(a=>a.discordId===currentPlayer.discordId)) return addLog("Bu oyuncu zaten başvuru göndermiş."); setApplications(prev=>[{...staffAppForm,discordId:currentPlayer.discordId,steamUrl:currentPlayer.steamUrl,status:"Bekliyor",locked:false},...prev]); setStaffAppForm({name:"",age:"",experience:"",reason:""}); addLog("Yetkili başvurusu gönderildi."); }
  function updateApplication(i,status){ if(!canApp) return addLog("Bu rütbe başvuru yönetemez."); const app=applications[i]; if(!app || app.locked || app.status!=="Bekliyor") return addLog("Bu başvuru sonuçlandırılmış, tekrar değiştirilemez."); setApplications(prev=>prev.map((a,idx)=>idx===i?{...a,status,locked:true}:a)); addLog(`Başvuru ${status}: ${app.name}`); }
  function addStaff(){ if(!canStaff) return addLog("Bu rütbe yetkili ekleyemez."); if(!newStaff.username || !newStaff.password || !newStaff.discordId) return addLog("Yetkili için tüm alanlar zorunlu."); setAdmins(prev=>[{...newStaff},...prev]); setNewStaff({username:"",password:"",discordId:"",role:"Staff I"}); addLog("Yetkili eklendi."); }
  function removeStaff(id){ if(!canStaff) return addLog("Bu rütbe yetkili silemez."); setAdmins(prev=>prev.filter(a=>a.discordId!==id)); addLog(`Yetkili silindi: ${id}`); }
  function submitBan(){ if(!canBan) return addLog("Bu rütbe ban atamaz."); if(!banForm.discordId || !banForm.reason) return addLog("Ban için Discord ID ve sebep zorunlu."); const b={...banForm,id:`BAN-${1000+bans.length}`,status:"Aktif",bannedBy:currentAdmin.username}; setBans(prev=>[b,...prev]); addLog(`BAN LOG | ${b.discordId} | ${b.reason} | ${b.duration}`); }

  if(view==="home") return <Landing go={go}/>;

  if(view==="rules") return <div className="page"><header className="topbar"><div><h1>YER6 Ceza Listesi</h1><p>Resmi kural ve ceza listesi.</p></div><Button variant="ghost" onClick={()=>go("home")}><Home size={16}/> Ana Sayfa</Button></header><RuleTable filteredPunishments={filteredPunishments} ruleSearch={ruleSearch} setRuleSearch={setRuleSearch} categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter}/></div>;

  if(view==="wiki" || view==="discord") return <div className="page"><header className="topbar"><div><h1>{view==="wiki" ? "YER6 Wiki" : "Discord Topluluğu"}</h1><p>{view==="wiki" ? "Sunucu rehberleri yakında burada olacak." : "Discord bağlantı alanı burada olacak."}</p></div><Button variant="ghost" onClick={()=>go("home")}><Home size={16}/> Ana Sayfa</Button></header><Card className="p24"><h2>{view==="wiki" ? "Wiki Hazırlanıyor" : "YER6 Discord"}</h2><p className="muted">Bu bölüme kendi linklerini ve açıklamalarını ekleyebilirsin.</p></Card></div>;

  if(view==="login") {
    const isAdmin=authMode==="admin-login", isRegister=authMode==="player-register";
    return <div className="loginPage"><button className="backHome" onClick={()=>go("home")}><Home size={16}/> Ana Sayfa</button><div className="loginGrid"><Card className="p24"><LogoMark/><h1 className="brand">YER6</h1><h2 className="brandSub">Roleplay Portal</h2><p className="muted">Kayıt, destek ve yetkili yönetim sistemi.</p><div className="founders"><div><small>Kurucu</small><b>Can Polat</b></div><div><small>Kurucu</small><b>Arda Eker</b></div></div></Card><Card className="p24"><h2 className="centerTitle">Giriş Paneli</h2><div className="tabGrid"><Button onClick={()=>setAuthMode("admin-login")} variant={authMode==="admin-login"?"primary":"ghost"}>Admin Giriş</Button><Button onClick={()=>setAuthMode("player-login")} variant={authMode==="player-login"?"primary":"ghost"}>Oyuncu Giriş</Button><Button onClick={()=>setAuthMode("player-register")} variant={authMode==="player-register"?"primary":"ghost"} className="wide">Oyuncu Kayıt</Button></div><div className="stack">{isRegister && <Field placeholder="Kullanıcı adı" value={auth.username} onChange={v=>setAuth({...auth,username:v})}/>}<Field placeholder="Discord ID" value={auth.discordId} onChange={v=>setAuth({...auth,discordId:v})}/><Field placeholder="Şifre" type="password" value={auth.password} onChange={v=>setAuth({...auth,password:v})}/>{isRegister && <Field placeholder="Steam profil linki" value={auth.steamUrl} onChange={v=>setAuth({...auth,steamUrl:v})}/>}<Button className="full" onClick={isAdmin?loginAdmin:isRegister?registerPlayer:loginPlayer}>{isAdmin?"Admin Girişi Yap":isRegister?"Kayıt Başvurusu Gönder":"Oyuncu Girişi Yap"}</Button></div></Card></div></div>;
  }

  if(view==="player" && currentPlayer) {
    const hasApplied=applications.some(a=>a.discordId===currentPlayer.discordId);
    return <div className="page"><header className="topbar"><div><h1>YER6 Oyuncu Paneli</h1><p>Hoş geldin {currentPlayer.username}</p></div><Button variant="ghost" onClick={()=>go("home")}><Home size={16}/> Ana Sayfa</Button></header><Card className="p24"><h2>Destek Aç</h2><div className="grid2"><select className="field" value={supportForm.type} onChange={e=>setSupportForm({...supportForm,type:e.target.value})}>{supportTypes.map(t=><option key={t}>{t}</option>)}</select><Field placeholder="Başlık" value={supportForm.title} onChange={v=>setSupportForm({...supportForm,title:v})}/></div><div className="stack"><TextArea placeholder="Açıklama" value={supportForm.description} onChange={v=>setSupportForm({...supportForm,description:v})}/><Field placeholder="Kanıt linki" value={supportForm.proof} onChange={v=>setSupportForm({...supportForm,proof:v})}/><Button onClick={()=>createTicket("player")}><Ticket size={16}/> Destek Gönder</Button></div></Card><Card className="p24"><h2>Yetkili Başvurusu</h2>{hasApplied && <Warn text="Bu hesap daha önce başvuru göndermiş. Başvuru tek seferliktir."/>}<div className="grid2"><Field disabled={hasApplied} placeholder="Ad Soyad" value={staffAppForm.name} onChange={v=>setStaffAppForm({...staffAppForm,name:v})}/><Field disabled={hasApplied} placeholder="Yaş" value={staffAppForm.age} onChange={v=>setStaffAppForm({...staffAppForm,age:v})}/></div><div className="stack"><TextArea disabled={hasApplied} placeholder="Deneyim" value={staffAppForm.experience} onChange={v=>setStaffAppForm({...staffAppForm,experience:v})}/><TextArea disabled={hasApplied} placeholder="Neden yetkili olmak istiyorsun?" value={staffAppForm.reason} onChange={v=>setStaffAppForm({...staffAppForm,reason:v})}/><Button disabled={hasApplied} onClick={submitStaffApplication}><FileText size={16}/> Başvuru Gönder</Button></div></Card></div>;
  }

  const menu=[["Dashboard",ClipboardList],["Oyuncu Onayları",UserPlus],["Cezalar",Gavel],["AntiCheat / Ban",Ban],["Oyuncular",Users],["Başvurular",FileText],["Destekler",Ticket],["Yetkililer",Shield],["Loglar",ClipboardList]];
  return <div className="adminApp"><aside><div className="adminHead"><LogoMark small/><div><h2>YER6 Admin</h2><p>{currentAdmin.username} • {currentAdmin.role}</p></div></div><nav>{menu.map(([name,Icon])=><button key={name} onClick={()=>setActive(name)} className={active===name?"active":""}><Icon size={18}/>{name}</button>)}</nav><Button variant="ghost" onClick={()=>go("home")}><LogOut size={16}/> Çıkış</Button></aside><main><header className="adminTop"><div><h1>{active}</h1><p>DC: {currentAdmin.discordId} • {currentAdmin.role}</p></div><Button onClick={()=>addLog("Bildirimler kontrol edildi.")}><Bell size={16}/> Bildirim</Button></header>
    {active==="Dashboard" && <section className="section"><div className="stats"><Stat icon={Gavel} title="Ceza" value={punishments.length}/><Stat icon={Ticket} title="Açık Destek" value={tickets.filter(t=>t.state!=="Kapalı").length}/><Stat icon={UserPlus} title="Oyuncu Onayı" value={pendingPlayers.length}/><Stat icon={Ban} title="Aktif Ban" value={bans.filter(b=>b.status==="Aktif").length}/></div><LogBox logs={logs.slice(0,6)}/></section>}
    {active==="Oyuncu Onayları" && <section className="section">{pendingPlayers.length===0 && <Card className="p24"><h2>Bekleyen yok</h2></Card>}{pendingPlayers.map(p=><Row key={p.discordId}><div><b>{p.username}</b><p>{p.discordId}</p><small>{p.steamUrl}</small></div><div className="actions"><Button disabled={!canApp} onClick={()=>approvePlayer(p.discordId)}><CheckCircle2 size={16}/> Onayla</Button><Button disabled={!canApp} variant="ghost" onClick={()=>rejectPlayer(p.discordId)}><XCircle size={16}/> Reddet</Button></div></Row>)}</section>}
    {active==="Cezalar" && <RuleTable filteredPunishments={filteredPunishments} ruleSearch={ruleSearch} setRuleSearch={setRuleSearch} categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter} onPunish={p=>setSelectedPunishment(p)}/>}
    {active==="AntiCheat / Ban" && <section className="section"><Card className="p24"><h2>Ban Paneli</h2>{!canBan && <Warn text="Bu rütbe ban atamaz."/>}<div className="grid2"><Field disabled={!canBan} placeholder="Discord ID" value={banForm.discordId} onChange={v=>setBanForm({...banForm,discordId:v})}/><Field disabled={!canBan} placeholder="Steam linki" value={banForm.steamUrl} onChange={v=>setBanForm({...banForm,steamUrl:v})}/><Field disabled={!canBan} placeholder="Sebep" value={banForm.reason} onChange={v=>setBanForm({...banForm,reason:v})}/><select disabled={!canBan} className="field" value={banForm.duration} onChange={e=>setBanForm({...banForm,duration:e.target.value})}><option>PERMA</option><option>1 Gün</option><option>7 Gün</option><option>30 Gün</option></select></div><Button disabled={!canBan} onClick={submitBan}><Ban size={16}/> Ban At</Button></Card>{bans.map(b=><Row key={b.id}><div><b>{b.id}</b><p>{b.discordId} • {b.reason}</p></div><Badge tone="bad">{b.status}</Badge></Row>)}</section>}
    {active==="Oyuncular" && <section className="section"><Field placeholder="Oyuncu ara" value={playerSearch} onChange={setPlayerSearch}/>{filteredPlayers.map(p=><Row key={p.discordId}><div><b>{p.username}</b><p>{p.discordId}</p><small>{p.steamUrl}</small></div><Badge tone="good">{p.status}</Badge></Row>)}</section>}
    {active==="Başvurular" && <section className="section">{applications.length===0 && <Card className="p24"><h2>Başvuru yok</h2></Card>}{applications.map((a,i)=><Row key={i}><div><b>{a.name}</b><p>{a.discordId} • {a.status}</p><small>{a.reason}</small>{a.locked && <div className="lockedText">Sonuçlandırıldı, tekrar değiştirilemez.</div>}</div><div className="actions"><Button disabled={!canApp||a.locked||a.status!=="Bekliyor"} onClick={()=>updateApplication(i,"Kabul Edildi")}>Kabul</Button><Button disabled={!canApp||a.locked||a.status!=="Bekliyor"} variant="ghost" onClick={()=>updateApplication(i,"Reddedildi")}>Red</Button></div></Row>)}</section>}
    {active==="Destekler" && <section className="section">{tickets.map(t=><Row key={t.id}><div><b>{t.id} - {t.title}</b><p>{t.discordId} • {t.state} • {t.assigned}</p><small>{t.description}</small></div><div className="actions"><Button onClick={()=>updateTicket(t.id,"assign")}>Üstlen</Button><Button variant="ghost" onClick={()=>updateTicket(t.id,"review")}>İncele</Button><Button variant="ghost" onClick={()=>updateTicket(t.id,"close")}>Kapat</Button><Button onClick={()=>{setSelectedPunishment(punishments.find(p=>p.name==="RDM")||punishments[0]);setPunishmentForm({punishedDiscordId:t.discordId,staffDiscordId:currentAdmin.discordId,proof:t.proof,note:`${t.id} destek üzerinden işlem`});setActive("Cezalar");}}>Ceza Ver</Button></div></Row>)}</section>}
    {active==="Yetkililer" && <section className="section"><Card className="p24"><h2>Yetkili Ekle</h2>{!canStaff && <Warn text="Bu rütbe yetkili ekleyemez."/>}<div className="grid4"><Field disabled={!canStaff} placeholder="Ad" value={newStaff.username} onChange={v=>setNewStaff({...newStaff,username:v})}/><Field disabled={!canStaff} placeholder="Şifre" value={newStaff.password} onChange={v=>setNewStaff({...newStaff,password:v})}/><Field disabled={!canStaff} placeholder="Discord ID" value={newStaff.discordId} onChange={v=>setNewStaff({...newStaff,discordId:v})}/><select disabled={!canStaff} className="field" value={newStaff.role} onChange={e=>setNewStaff({...newStaff,role:e.target.value})}>{ranks.map(r=><option key={r.name}>{r.name}</option>)}</select></div><Button disabled={!canStaff} onClick={addStaff}>Yetkili Ekle</Button></Card>{admins.map(a=><Row key={a.discordId}><div><b>{a.username}</b><p>{a.discordId} • {a.role}</p></div><Button disabled={!canStaff} variant="ghost" onClick={()=>removeStaff(a.discordId)}>Sil</Button></Row>)}</section>}
    {active==="Loglar" && <LogBox logs={logs}/>}
    {selectedPunishment && <div className="modal"><Card className="modalCard"><div className="modalHead"><div><h2>Ceza Ver</h2><p>{selectedPunishment.name}</p><Badge>{selectedPunishment.category}</Badge><Badge tone="bad">{selectedPunishment.penalty}</Badge></div><Button variant="ghost" onClick={()=>setSelectedPunishment(null)}>Kapat</Button></div><div className="grid2"><Field placeholder="Ceza yiyen Discord ID" value={punishmentForm.punishedDiscordId} onChange={v=>setPunishmentForm({...punishmentForm,punishedDiscordId:v})}/><Field placeholder="Yetkili Discord ID" value={punishmentForm.staffDiscordId} onChange={v=>setPunishmentForm({...punishmentForm,staffDiscordId:v})}/></div><div className="stack"><Field placeholder="Kanıt linki" value={punishmentForm.proof} onChange={v=>setPunishmentForm({...punishmentForm,proof:v})}/><TextArea placeholder="Not" value={punishmentForm.note} onChange={v=>setPunishmentForm({...punishmentForm,note:v})}/><Button onClick={submitPunishment}><Save size={16}/> Kaydet</Button></div></Card></div>}
  </main></div>;
}

createRoot(document.getElementById("root")).render(<App />);
