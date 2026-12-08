// Subscription Graveyard: the app.
// Everything the user does is saved on this device (localStorage). The bank connection
// is a Plaid Sandbox demo handled by the /api routes. No real bank data is ever used.

/* =========================================================================
   Plot (exported from the "Mascot / Plot" component in Figma) and tab icons
   ========================================================================= */
const P_STONE='<path d="M55 168V82C55 51.3333 70 36 100 36C130 36 145 51.3333 145 82V168H55Z" fill="#C9C4D6" stroke="#1E1B2E" stroke-width="5" stroke-linejoin="round"/><path d="M68 82C68 64 75.6667 52.6667 91 48" stroke="white" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round"/><path d="M131 58L124 67L130 72" stroke="#1E1B2E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 128H116M89 139H111" stroke="#8E88A3" stroke-width="3.5" stroke-linecap="round"/>';
const P_BLUSH='<ellipse cx="76" cy="106" rx="8" ry="4.5" fill="#FF9EC4"/><ellipse cx="124" cy="106" rx="8" ry="4.5" fill="#FF9EC4"/>';
const P_DIRT='<path d="M14 172C30 152 58.6667 144.667 100 150C141.333 144.667 170 152 186 172C187.333 184 158.667 190 100 190C41.3333 190 12.6667 184 14 172Z" fill="#6B4A3A" stroke="#1E1B2E" stroke-width="5" stroke-linejoin="round"/><circle cx="48" cy="174" r="3" fill="#8C6550"/><circle cx="140" cy="179" r="3.5" fill="#8C6550"/><circle cx="100" cy="172" r="2.5" fill="#8C6550"/><circle cx="162" cy="168" r="2.5" fill="#8C6550"/><circle cx="76" cy="181" r="2" fill="#8C6550"/>';
const P_HANDS='<ellipse cx="62" cy="153" rx="10" ry="7.5" fill="#C9C4D6" stroke="#1E1B2E" stroke-width="4"/><ellipse cx="138" cy="153" rx="10" ry="7.5" fill="#C9C4D6" stroke="#1E1B2E" stroke-width="4"/><path d="M26 166L29 155L32 163L36 150L38 164" stroke="#7FD67A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M164 163L167 153L170 160L173 149L175 162" stroke="#7FD67A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
const P_FACE={
 Content:'<ellipse cx="85" cy="92" rx="5.5" ry="7" fill="#1E1B2E"/><ellipse cx="115" cy="92" rx="5.5" ry="7" fill="#1E1B2E"/><circle cx="87" cy="89" r="2" fill="white"/><circle cx="117" cy="89" r="2" fill="white"/><path d="M93 106C97.6667 110.667 102.333 110.667 107 106" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
 Sleepy:'<path d="M78 93C82.6667 97 87.3333 97 92 93" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M108 93C112.667 97 117.333 97 122 93" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 109H104" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
 Alarmed:'<circle cx="84" cy="91" r="9" fill="white" stroke="#1E1B2E" stroke-width="3"/><circle cx="116" cy="91" r="9" fill="white" stroke="#1E1B2E" stroke-width="3"/><circle cx="84" cy="92" r="3.5" fill="#1E1B2E"/><circle cx="116" cy="92" r="3.5" fill="#1E1B2E"/><ellipse cx="100" cy="113" rx="5" ry="7" fill="#1E1B2E"/>',
 Resurrected:'<path d="M78 96C82.6667 90.6667 87.3333 90.6667 92 96" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M108 96C112.667 90.6667 117.333 90.6667 122 96" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 104C96.6667 112.667 103.333 112.667 110 104" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
};
const P_EXTRA={
 Content:'',
 Sleepy:'<path d="M152 44H163L152 56H163" stroke="#1E1B2E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M170 24H177L170 32H177" stroke="#1E1B2E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
 Alarmed:'<path d="M152 66C156.667 74 156.667 80.3333 152 85C147.333 80.3333 147.333 74 152 66Z" fill="#8FD3FF" stroke="#1E1B2E" stroke-width="2.5" stroke-linejoin="round"/><path d="M158 42L168 30M164 56L178 52M40 42L30 30M36 56L22 52" stroke="#FF8A3D" stroke-width="4" stroke-linecap="round"/>',
 Resurrected:'<ellipse cx="100" cy="20" rx="28" ry="7" stroke="#FFD166" stroke-width="5"/><path d="M162 42L165 50L173 52L165 54L162 62L159 54L151 52L159 50L162 42Z" fill="#FFD166"/><path d="M36 60L38 65L43 66L38 67L36 72L34 67L29 66L34 65L36 60Z" fill="#FFD166"/>'
};
let clipN=0;
function plot(mood,size,cls=''){const id='pc'+(++clipN);return `<svg class="plot mood-${mood} ${cls}" width="${size}" height="${size}" viewBox="0 0 200 200" fill="none" aria-hidden="true"><defs><clipPath id="${id}"><rect x="0" y="-40" width="200" height="205"/></clipPath></defs><g class="plot-extra">${P_EXTRA[mood]}</g><g clip-path="url(#${id})"><g class="plot-body">${P_STONE}${P_FACE[mood]}${P_BLUSH}</g></g>${P_DIRT}${P_HANDS}</svg>`;}
const ICON={
 home:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 11.5L12 5L20 11.5V19C20 19.6667 19.6667 20 19 20H5C4.33333 20 4 19.6667 4 19V11.5Z" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 20V15H14V20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 checkin:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.5 7H7.5C5.84315 7 4.5 8.34315 4.5 10V17.5C4.5 19.1569 5.84315 20.5 7.5 20.5H12.5C14.1569 20.5 15.5 19.1569 15.5 17.5V10C15.5 8.34315 14.1569 7 12.5 7Z" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 3.5H16.5C18.5 3.5 19.5 4.5 19.5 6.5V16.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 graveyard:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 19V10C7 6.66667 8.66667 5 12 5C15.3333 5 17 6.66667 17 10V19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.5 20.5C9.16667 17.8333 14.8333 17.8333 20.5 20.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 11.5H14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 settings:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.3 3.5h3.4l.5 2.4 1.7 1 2.3-.8 1.7 2.9-1.8 1.6v2l1.8 1.6-1.7 2.9-2.3-.8-1.7 1-.5 2.4h-3.4l-.5-2.4-1.7-1-2.3.8-1.7-2.9 1.8-1.6v-2L3.8 9l1.7-2.9 2.3.8 1.7-1 .5-2.4Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.8" stroke="currentColor" stroke-width="2.2"/></svg>',
 log:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3.5H18V20.5L15.5 19L13 20.5L10.5 19L8 20.5L6 19V3.5Z" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 8H15M9 11.5H15M9 15H13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

const SI={
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 bank:'<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
 scan:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/>',
 unlink:'<path d="M10 14a4 4 0 0 1 0-5.6l2-2a4 4 0 0 1 5.6 5.6l-1 1M14 10a4 4 0 0 1 0 5.6l-2 2a4 4 0 0 1-5.6-5.6l1-1M4 4l16 16"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
 alarm:'<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2M5 4L3 6M19 4l2 2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 sort:'<path d="M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3"/>',
 motion:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
 chev:'<path d="M9 6l6 6-6 6"/>',
 tag:'<path d="M3 12.5V4.5A1.5 1.5 0 0 1 4.5 3h8l8.5 8.5-9.5 9.5z"/><circle cx="8" cy="8" r="1.6"/>'
};
const sicon=(k,bg)=>`<span class="set-ic${bg?' on':''}"${bg?` style="background:var(--${bg})"`:''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SI[k]}</svg></span>`;
const chev=`<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SI.chev}</svg>`;
function srow({icon,bg,label,sub,value,a,arg,toggle,on,danger,link,id}){const inner=`${sicon(icon,bg)}<span class="set-label"><span${danger?' class="c-danger"':''}>${label}</span>${sub?`<span class="set-sub">${sub}</span>`:''}</span>${value!==undefined?`<span class="set-val">${value}</span>`:''}${toggle?`<span class="toggle" role="switch" aria-checked="${!!on}" aria-hidden="true"></span>`:''}${(a&&!toggle&&!danger)||link?chev:''}`;
 if(link)return `<a class="set-row" href="${link}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
 return a?`<button class="set-row" ${act(a,arg||'')}${toggle?` role="switch" aria-checked="${!!on}"`:''}${id?` id="${id}"`:''}>${inner}</button>`:`<div class="set-row">${inner}</div>`;}

/* =========================================================================
   Real services: where "cancel" and "re-subscribe" go
   ========================================================================= */
const SEARCH=q=>'https://www.google.com/search?q='+encodeURIComponent(q);
const APPLE_SUBS='https://apps.apple.com/account/subscriptions';
const CATALOG={
 'Netflix':{cancel:'https://www.netflix.com/cancelplan',home:'https://www.netflix.com/'},
 'Hulu':{cancel:'https://secure.hulu.com/account',home:'https://www.hulu.com/'},
 'Spotify':{cancel:'https://www.spotify.com/account/',home:'https://www.spotify.com/premium/'},
 'Disney+':{cancel:'https://www.disneyplus.com/account',home:'https://www.disneyplus.com/'},
 'YouTube Premium':{cancel:'https://www.youtube.com/paid_memberships',home:'https://www.youtube.com/premium'},
 'iCloud+':{cancel:APPLE_SUBS,home:'https://www.icloud.com/',apple:true},
 'Apple TV+':{cancel:APPLE_SUBS,home:'https://tv.apple.com/',apple:true},
 'Google One':{cancel:'https://one.google.com/',home:'https://one.google.com/'},
 'Paramount+':{cancel:'https://www.paramountplus.com/account/',home:'https://www.paramountplus.com/'},
 'Peacock':{cancel:'https://www.peacocktv.com/account',home:'https://www.peacocktv.com/',price:7.99},
 'Audible':{cancel:'https://www.audible.com/account',home:'https://www.audible.com/'},
 'Peloton App':{home:'https://www.onepeloton.com/app'},
 'Duolingo':{home:'https://www.duolingo.com/'},
 'Calm':{home:'https://www.calm.com/'},
 'Crunchyroll':{home:'https://www.crunchyroll.com/'},
 'Max':{home:'https://www.max.com/'},
 'Headspace':{home:'https://www.headspace.com/'},
 'YouTube TV':{cancel:'https://tv.youtube.com/settings/membership',home:'https://tv.youtube.com/',addons:'https://tv.youtube.com/settings/membership'},
 'Amazon Prime':{cancel:'https://www.amazon.com/gp/primecentral',home:'https://www.amazon.com/amazonprime',addons:'https://www.amazon.com/gp/video/settings/channels'}
};
// Add-ons each service really sells, with typical US monthly prices (late 2026). Prices fill in
// the form but stay editable, since promos and plan tiers vary. [] = the service sells no add-ons.
const CH={hbo:['HBO Max',10.99],starz:['Starz',10.99],ppp:['Paramount+ Premium',13.99],amc:['AMC+',9.99],mgm:['MGM+',6.99],brit:['BritBox',8.99],acorn:['Acorn TV',8.99],shudder:['Shudder',8.99],cinemax:['Cinemax',9.99]};
const ADDON_OPTIONS={
 'Amazon Prime':[['Prime Video Ultra (no ads)',4.99],CH.hbo,CH.starz,CH.ppp,['Paramount+ Essential',8.99],CH.amc,CH.mgm,['Apple TV',12.99],['Peacock Premium Plus',16.99],['Crunchyroll',7.99],CH.cinemax,CH.brit,CH.acorn,CH.shudder,['discovery+',4.99],['Hallmark+',7.99],['PBS Masterpiece',5.99]],
 'Hulu':[CH.hbo,CH.starz,CH.ppp,CH.cinemax,['Unlimited Screens',9.99]],
 'YouTube TV':[['4K Plus',9.99],['Sports Plus',10.99],['Spanish Plus',14.99],CH.hbo,CH.starz,CH.ppp,CH.cinemax,CH.amc],
 'YouTube Premium':[CH.hbo,CH.starz,CH.ppp,CH.amc,CH.mgm,CH.shudder],
 'Apple TV+':[CH.starz,CH.ppp,CH.amc,CH.mgm,CH.brit,CH.acorn,CH.shudder],
 'Netflix':[['Extra member (with ads)',7.99],['Extra member (no ads)',9.99]],
 'Disney+':[['Extra member (with ads)',6.99],['Extra member (no ads)',9.99]],
 'Max':[['Extra member',7.99]],
 'Spotify':[['Audiobooks+',11.99]],
 'Peacock':[],'Paramount+':[],'iCloud+':[],'Google One':[],'Audible':[],'Peloton App':[],'Duolingo':[],'Calm':[],'Crunchyroll':[],'Headspace':[]
};
// Match whatever the user typed ("prime video", "hbo max", "youtube tv") to a known service.
const ALIAS=[[/amazon prime|prime video|^amazon$|^prime$/i,'Amazon Prime'],[/youtube ?tv/i,'YouTube TV'],[/youtube|yt premium/i,'YouTube Premium'],[/apple ?tv/i,'Apple TV+'],[/hbo|^max$/i,'Max'],[/netflix/i,'Netflix'],[/hulu/i,'Hulu'],[/disney/i,'Disney+'],[/spotify/i,'Spotify'],[/peacock/i,'Peacock'],[/paramount/i,'Paramount+'],[/icloud/i,'iCloud+'],[/google one/i,'Google One'],[/audible/i,'Audible'],[/peloton/i,'Peloton App'],[/duolingo/i,'Duolingo'],[/calm/i,'Calm'],[/crunchyroll/i,'Crunchyroll'],[/headspace/i,'Headspace']];
const canon=n=>{const t=String(n||'').trim();for(const [re,name] of ALIAS)if(re.test(t))return name;return t;};
const addonOptions=n=>ADDON_OPTIONS[canon(n)];
/* =========================================================================
   Discounts: cheaper plans for students, educators, military and people on
   government assistance. Typical US prices, late 2026. The service verifies
   eligibility (UNiDAYS, SheerID, ID.me...); Plot never asks for proof.
   price = monthly price on the discount plan, pct = share off, 0 = free.
   ========================================================================= */
const WHO={student:{label:'Student',sub:'College or university',short:'student'},educator:{label:'Teacher or school staff',sub:'K–12 educators and staff',short:'educator'},military:{label:'Military or veteran',sub:'Service members, veterans, families',short:'military'},assist:{label:'Government assistance',sub:'EBT, SNAP, Medicaid, SSI or WIC',short:'assistance'}};
const DISCOUNTS={
 'Spotify':[{who:'student',plan:'Spotify Premium Student',price:6.99,note:'and it includes Hulu (with ads)',url:'https://www.spotify.com/us/student/'}],
 'YouTube Premium':[{who:'student',plan:'YouTube Premium Student',price:8.99,url:'https://www.youtube.com/premium/student'}],
 'Amazon Prime':[{who:'student',plan:'Prime Student',price:7.49,note:'after 6 free months',url:'https://www.amazon.com/amazonprime?planOptimizationId=WLPStudentMonthlyEligiblePlans'},{who:'assist',plan:'Prime Access',price:6.99,note:'with EBT, SNAP, Medicaid or SSI',url:'https://www.amazon.com/primeaccess'}],
 'Hulu':[{who:'student',plan:'Hulu Student',price:1.99,note:'on the plan with ads',url:'https://www.hulu.com/student'}],
 'Max':[{who:'student',plan:'HBO Max Student',price:4.99,note:'on Basic with Ads',url:SEARCH('HBO Max student discount UNiDAYS')}],
 'Peacock':[{who:'student',plan:'Peacock Premium for students',price:5.99,note:'for 12 months',url:SEARCH('Peacock student discount')},{who:'military',plan:'Peacock Premium military pricing',price:6.99,url:SEARCH('Peacock military discount')}],
 'Paramount+':[{who:'military',plan:'Paramount+ military discount',pct:.5,url:SEARCH('Paramount+ military discount SheerID')}],
 'Disney+':[{who:'military',plan:'Disney+ military offer',pct:null,url:'https://press.disneyplus.com/disney+-military-discount-now-available-to-veterans-service-members-and-families'}],
 'Apple TV+':[{who:'student',plan:'Apple Music Student',price:5.99,note:'and Apple TV+ comes free with it',url:'https://www.apple.com/apple-music/'}],
 'Headspace':[{who:'educator',plan:'Headspace for Educators',price:0,url:'https://www.headspace.com/educators'}]
};
const myWho=()=>S.profile.discounts||[];
// Best discount for this subscription given who the user said they are.
function cheaperFor(s,who=myWho()){if(s.bundle)return null;const opts=(DISCOUNTS[canon(s.name)]||[]).filter(d=>who.includes(d.who));let best=null;
 for(const d of opts){const now=monthly(s);const p=d.price!=null?d.price:(d.pct!=null?Math.round(now*(1-d.pct)*100)/100:null);if(p!=null&&p>=now)continue;const save=p==null?null:Math.round((now-p)*12*100)/100;if(!best||(save??0)>(best.save??0))best={...d,newPrice:p,save};}
 return best;}
const yearlySavings=(who=myWho())=>S.subs.reduce((a,s)=>a+(cheaperFor(s,who)?.save||0),0);
// ---------- Services you can search for and add ----------
// Typical US prices (late 2026). Shown as "about": the add screen keeps the price editable.
const SERVICES=[
 ['Streaming',[
  ['Netflix',[['Standard with ads',8.99],['Standard',19.99],['Premium',26.99]]],
  ['Hulu',[['Hulu',11.99]]],
  ['Disney+',[['Disney+ with ads',11.99]]],
  ['Max',[['Basic with ads',10.99],['Standard',18.49]],'HBO Max'],
  ['Peacock',[['Select',7.99],['Premium',10.99]]],
  ['Paramount+',[['Essential',8.99]]],
  ['Apple TV+',[['Monthly',14.99],['Yearly',119,'yearly']]],
  ['Amazon Prime',[['Monthly',14.99],['Yearly',139,'yearly']]],
  ['YouTube TV',[['Base plan',82.99]]],
  ['Crunchyroll',[['Fan',7.99]]],
  ['Disney+/Hulu bundle',[['With ads',12.99]]],
  ['Disney+/Hulu/HBO Max bundle',[['With ads',19.99]]]]],
 ['Music & audio',[
  ['Spotify',[['Premium Individual',11.99]]],
  ['YouTube Premium',[['Individual',13.99]]],
  ['Apple Music',[['Individual',10.99]]],
  ['Audible',[['Premium Plus',14.95],['Yearly',149.50,'yearly']]]]],
 ['Storage & software',[
  ['iCloud+',[['50 GB',0.99],['200 GB',2.99],['2 TB',9.99]]],
  ['Google One',[['100 GB',1.99],['2 TB',9.99]]],
  ['Apple One',[['Individual',21.95]]],
  ['Microsoft 365',[['Personal',9.99]]],
  ['ChatGPT',[['Plus',20]]],
  ['Claude',[['Pro',20]]]]],
 ['Fitness & wellness',[
  ['Peloton App',[['App One',12.99]]],
  ['Strava',[['Subscription',11.99]]],
  ['Calm',[['Monthly',14.99],['Yearly',69.99,'yearly']]],
  ['Headspace',[['Monthly',12.99],['Yearly',69.99,'yearly']]]]],
 ['Learning',[
  ['Duolingo',[['Super',12.99]]]]],
 ['Shopping & delivery',[
  ['Uber One',[['Monthly',9.99]]],
  ['DashPass',[['Monthly',9.99]],'DoorDash'],
  ['Instacart+',[['Monthly',9.99]]],
  ['Walmart+',[['Monthly',12.95]]]]],
 ['Gaming',[
  ['PlayStation Plus',[['Essential',9.99]]],
  ['Nintendo Switch Online',[['Individual',3.99]]],
  ['Xbox Game Pass',[['Ultimate',29.99]]]]]];
const SVC_LIST=SERVICES.flatMap(([cat,list])=>list.map(([name,plans,alt])=>({name,plans,alt,cat})));
function svcRow(v){const have=S.subs.some(s=>canon(s.name)===canon(v.name)&&!s.bundle)||S.subs.some(s=>s.name===v.name);const from=Math.min(...v.plans.filter(p=>p[2]!=='yearly').map(p=>p[1]).concat([Infinity]));
 return `<button class="svcrow" ${have?'disabled':act('pickSvc',v.name)}><span class="logo-tile" style="background:${svcColor(v.name)};color:${svcInk(v.name)}">${esc(letter(v.alt||v.name))}</span><span class="stack-s grow" style="gap:1px;min-width:0;text-align:left"><span class="t-strong">${esc(v.alt||v.name)}</span><span class="t-cap c-plum">${esc(v.cat)}${from<Infinity?` · about ${m(from)}/mo`:''}</span></span>${have?`<span class="chip bg-moss">On your list</span>`:`<span class="plus" aria-hidden="true">+</span>`}</button>`;}
function svcResults(q){q=(q||'').trim().toLowerCase();
 if(!q)return SERVICES.map(([cat,list])=>`<span class="section-label">${esc(cat)}</span><div class="stack" style="gap:8px">${list.map(([name])=>svcRow(SVC_LIST.find(v=>v.name===name))).join('')}</div>`).join('');
 const hits=SVC_LIST.filter(v=>(v.name+' '+(v.alt||'')+' '+v.cat).toLowerCase().includes(q));
 return `<div class="stack" style="gap:8px">${hits.map(svcRow).join('')}<button class="svcrow custom" ${act('pickCustom',q)}><span class="logo-tile dim">+</span><span class="stack-s grow" style="gap:1px;text-align:left"><span class="t-strong">Add “${esc(q)}” by hand</span></span></button></div>`;}
// ---------- Every cheaper way Plot can find, beyond who-you-are discounts ----------
// Typical US prices, late 2026. Shown as "about"; the service's own page has the final price.
const AD_PLANS={'Netflix':{plan:'Standard with ads',price:8.99},'Max':{plan:'Basic with ads',price:10.99},'Disney+':{plan:'Disney+ with ads',price:11.99},'Spotify':{plan:'Spotify Free',price:0,note:'It has ads and shuffle, but costs nothing'}};
const YEARLY={'Amazon Prime':{monthly:14.99,yearly:139},'Apple TV+':{monthly:14.99,yearly:119},'Calm':{monthly:14.99,yearly:69.99},'Headspace':{monthly:12.99,yearly:69.99},'Audible':{monthly:14.95,yearly:149.50}};
const BUNDLES=[
 {name:'Disney+, Hulu and HBO Max bundle (with ads)',short:'Disney+/Hulu/HBO Max bundle',has:['Disney+','Hulu','Max'],price:19.99,min:2,url:SEARCH('Disney+ Hulu HBO Max bundle')},
 {name:'Disney+ and Hulu bundle (with ads)',short:'Disney+/Hulu bundle',has:['Disney+','Hulu'],price:12.99,min:2,url:SEARCH('Disney+ Hulu bundle Duo Basic')},
 {name:'Apple One Individual',short:'Apple One',has:['Apple TV+','iCloud+'],price:21.95,min:2,note:'and it adds Apple Music and Arcade',url:'https://www.apple.com/apple-one/'}];
const KIND={discount:{label:'Discount',cls:'k-discount'},overlap:{label:'Paying twice',cls:'k-overlap'},yearly:{label:'Pay yearly',cls:'k-yearly'},ads:{label:'Plan with ads',cls:'k-ads'},bundle:{label:'Bundle',cls:'k-bundle'}};
const r2=n=>Math.round(n*100)/100;
function allTips(){const tips=[];const subs=S.subs.filter(x=>!x.bundle);const by=n=>subs.find(s=>canon(s.name)===n);const who=myWho();
 // 1. discounts for who you are
 for(const s of subs){const d=cheaperFor(s,who);if(!d)continue;const w=WHO[d.who].short;
  tips.push({id:'disc:'+s.id,kind:'discount',subs:[s.name],save:d.save,url:d.url,cta:`Get the ${w} price`,sw:{subId:s.id,plan:d.plan,price:d.newPrice,verify:w},
   title:`${d.plan}`,text:`You pay ${m(monthly(s))}. ${esc(d.plan)} is ${d.newPrice===0?'free for you':d.newPrice!=null?m(d.newPrice)+'/mo':'cheaper'}${d.note?' '+esc(d.note):''}.${d.save?` You’d save ${m(d.save)} a year.`:' Check the price on their page.'}`});}
 // 2. paying twice
 const sp=by('Spotify'),hu=by('Hulu');
 if(sp&&hu&&sp.plan==='Spotify Premium Student')tips.push({id:'ov:spotify-hulu-done',kind:'overlap',subs:[sp.name,hu.name],save:r2(monthly(hu)*12),bury:hu.id,title:'Hulu already comes with your Spotify',text:`Spotify Student includes Hulu. Cancel yours and save ${m(monthly(hu)*12)} a year.`});
 else if(who.includes('student')&&sp&&hu)tips.push({id:'ov:spotify-hulu',kind:'overlap',subs:[sp.name,hu.name],save:r2(monthly(hu)*12),url:'https://www.spotify.com/us/student/',cta:'See Spotify Student',sw:{subId:sp.id,plan:'Spotify Premium Student',price:6.99,verify:'student',thenBury:hu.id},
  title:'Hulu comes with Spotify Student',text:`Spotify Student includes Hulu. Switch, then cancel Hulu to save ${m(monthly(hu)*12)} a year.`});
 for(const s of subs)for(const a of addonsOf(s)){const twin=subs.find(x=>x!==s&&canon(x.name)===canon(a.name));if(twin)tips.push({id:'ov:addon:'+s.id+a.id,kind:'overlap',subs:[s.name,twin.name],save:r2(Math.min(a.price,monthly(twin))*12),act:['openSub',s.id],cta:`Open ${s.name}`,bury:twin.id,
  title:`You pay for ${a.name} twice`,text:`It’s inside ${esc(s.name)} and on its own too. Cancel one and save ${m(Math.min(a.price,monthly(twin))*12)} a year.`});}
 const ic=by('iCloud+'),go=by('Google One');
 if(ic&&go){const low=monthly(ic)<monthly(go)?ic:go;tips.push({id:'ov:storage',kind:'overlap',subs:[ic.name,go.name],save:r2(monthly(low)*12),act:['openSub',low.id],bury:low.id,cta:`Open ${low.name}`,title:'Two cloud storage plans',text:`You only need one. Cancel ${esc(low.name)} and save ${m(monthly(low)*12)} a year.`});}
 const yt=by('YouTube Premium');
 if(yt&&sp&&!(who.includes('student')))tips.push({id:'ov:ytmusic',kind:'overlap',subs:[yt.name,sp.name],save:r2(monthly(sp)*12),act:['openSub',sp.id],bury:sp.id,cta:'Open Spotify',title:'YouTube Premium includes YouTube Music',text:`YouTube Premium comes with YouTube Music. Cancel Spotify and save ${m(monthly(sp)*12)} a year.`});
 // 3. pay yearly
 for(const s of subs){const y=YEARLY[canon(s.name)];if(!y||s.cadence==='yearly'||Math.abs(s.price-y.monthly)>y.monthly*.1)continue;const save=r2(s.price*12-y.yearly);if(save<5)continue;
  tips.push({id:'yr:'+s.id,kind:'yearly',subs:[s.name],save,url:cancelUrl(s.name),cta:`Switch on ${s.name}`,sw:{subId:s.id,plan:'Yearly plan',price:y.yearly,cadence:'yearly'},title:`${s.name}, paid yearly`,text:`Pay ${m(y.yearly)} once a year instead of ${m(s.price*12)} month by month.`});}
 // 4. plans with ads, only for things you barely use
 for(const s of subs){const a=AD_PLANS[canon(s.name)];if(!a||!(s.rating==='barely'||s.rating==='sometimes')||monthly(s)-a.price<1)continue;const save=r2((monthly(s)-a.price)*12);
  tips.push({id:'ads:'+s.id,kind:'ads',subs:[s.name],save,url:cancelUrl(s.name),cta:`Change plan on ${s.name}`,sw:{subId:s.id,plan:a.plan,price:a.price},title:`${s.name}: ${a.plan}`,text:`${a.price?m(a.price)+'/mo':'Free'} instead of ${m(s.price)}${a.note?'. '+esc(a.note):''}.`});}
 // 5. bundles: the biggest one you qualify for that beats what you pay now
 for(const b of BUNDLES){const mine=b.has.map(by).filter(Boolean);if(mine.length<b.min)continue;const now=mine.reduce((t,s)=>t+monthly(s),0);if(now<=b.price)continue;
  if(tips.some(t=>t.kind==='bundle'&&mine.every(s=>t.subs.includes(s.name))))continue;const save=r2((now-b.price)*12);
  tips.push({id:'bn:'+b.name,kind:'bundle',subs:mine.map(s=>s.name),save,url:b.url,cta:'See the bundle',sw:{subId:mine[0].id,merge:mine.map(s=>s.id),plan:b.name,price:b.price,bundleName:b.short},title:b.name,text:`${m(b.price)}/mo instead of ${m(now)}${b.note?' '+esc(b.note):''}.`});}
 return tips.filter(t=>t.save==null||t.save>0);}
// ---------- Switching to a cheaper plan ----------
// Plot can't change a plan for you: it hands you to the service, then asks if it worked and updates the bill.
// User Test 01: savings only count what you did with Plot. Subs you'd cancelled before the app are "Already gone".
const appGraves=()=>S.graves.filter(g=>g.source!=='bank');
// Add-ons buried along with their subscription stay inside its tombstone instead of getting their own.
const graveKids=g=>S.graves.filter(x=>x.with===g.id);
const topGraves=()=>S.graves.filter(x=>!x.with||!S.graves.some(y=>y.id===x.with));
const savedWithKids=g=>savedFor(g)+graveKids(g).reduce((a,k)=>a+savedFor(k),0);
const appGraveTotal=()=>appGraves().reduce((a,g)=>a+savedFor(g),0);
const graveMonthly=g=>g.cadence==='yearly'?g.price/12:g.price;
// What your burials save every month from now on (shows a burial right away, before the first skipped charge).
const fromNowMonthly=()=>r2(appGraves().filter(g=>!(g.with&&g.trial)).reduce((a,g)=>a+graveMonthly(g),0));
// A year of a subscription, add-ons included.
const yearlyCost=s=>(s.cadence==='yearly'?s.price:s.price*12)+addonsOf(s).reduce((a,x)=>a+(x.cadence==='yearly'?x.price:x.price*12),0);
// "later today", "tomorrow", or the weekday.
const dayWord=iso=>{const d=daysBetween(today(),iso);return d<=0?'later today':d===1?'tomorrow':DOW[parse(iso).getDay()];};
// When to ask again: subs in 3 days; trials the day before they charge (or today if that's already here).
const remindFor=(kind,x)=>{if(kind==='trial'){const d=addDays(x.ends,-1);return parse(d)<=parse(today())?today():d;}return addDays(today(),3);};
function savedSoFar(){return r2(appGraveTotal()+(S.switches||[]).reduce((a,x)=>a+(x.save||0)/12*Math.floor(daysBetween(x.at.slice(0,10),today())/30.44),0));}
function switchedTotal(){return r2((S.switches||[]).reduce((a,x)=>a+(x.save||0),0));}
function applySwitch(t,price){const sw=t.sw;const s=getSub(sw.subId);if(!s)return null;const before=sw.merge?sw.merge.map(getSub).filter(Boolean):[s];
 const oldMonthly=before.reduce((a,x)=>a+monthly(x),0);let target=s;
 if(sw.merge){const b={id:uid(),name:sw.bundleName,plan:sw.plan,price,cadence:'monthly',next:s.next||null,last:null,first:today(),charges:[],addons:before.flatMap(addonsOf),members:before.map(x=>x.name),bundle:true,source:'switch',rating:null};
  S.subs=S.subs.filter(x=>!sw.merge.includes(x.id));S.subs.push(b);target=b;}
 else{s.was={plan:s.plan||null,price:s.price,cadence:s.cadence};s.plan=sw.plan;s.price=price;if(sw.cadence)s.cadence=sw.cadence;}
 const newMonthly=sw.cadence==='yearly'?price/12:price;const saving=r2(Math.max(0,(oldMonthly-newMonthly)*12));
 (S.switches||=[]).push({at:new Date().toISOString(),name:target.name,plan:sw.plan,save:saving});S.log.unshift({at:new Date().toISOString(),type:'switched',name:target.name,plan:sw.plan});
 delete target.switchRemind;save();return {target,save:saving};}
// A total that never counts the same subscription twice: take the biggest wins first.
function bestTips(tips=allTips()){const used=new Set();const out=[];for(const t of [...tips].sort((a,b)=>(b.save||0)-(a.save||0))){if(t.subs.some(x=>used.has(x)))continue;t.subs.forEach(x=>used.add(x));out.push(t);}return out;}
// Deals (cheaper plans) you haven't opened in Notifications yet.
const newDeals=()=>bestTips().filter(t=>!(S.seenDeals||[]).includes(t.id));
const BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/></svg>';
const KIND_BG={discount:'moss',overlap:'blush',yearly:'candle',ads:'stone',bundle:'candle'};
// Phone notification when Plot spots a deal it hasn't told you about (needs notifications allowed).
async function notifyDeals(){try{if(!S.prefs.dealAlerts||!('Notification' in window)||Notification.permission!=='granted')return;
 const fresh=newDeals().filter(t=>!(S.notifiedDeals||[]).includes(t.id));if(!fresh.length)return;
 S.notifiedDeals=[...(S.notifiedDeals||[]),...fresh.map(t=>t.id)];save();const reg=await navigator.serviceWorker?.ready;if(!reg)return;
 const save1=r2(fresh.reduce((a,t)=>a+(t.save||0),0)),plain=x=>String(x).replace(/<[^>]+>/g,'');
 await reg.showNotification(fresh.length===1?`New deal: ${plain(fresh[0].title)}`:`${fresh.length} new deals`,{body:`Save ${m(save1)} a year. Tap to see.`,icon:'/icons/icon-192.png',badge:'/icons/icon-192.png',tag:'deals'});}catch{}}
function tipsTotal(tips=allTips()){const best=bestTips(tips);return {total:r2(best.reduce((a,t)=>a+(t.save||0),0)),n:best.length,best};}
// What the total is made of, e.g. "Discount $83.88 · Plan with ads $72.00".
function tipsParts(best=bestTips()){const by={};for(const t of best)by[t.kind]=(by[t.kind]||0)+(t.save||0);return Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${KIND[k].label} ${m(v)}`).join(' · ');}
function tipCard(t,showSubs){const k=KIND[t.kind];const bs=t.bury&&getSub(t.bury);
 const btn=t.sw?`<button class="btn primary sm" ${act('startSwitch',t.id)}>Switch${t.sw.merge?' to the bundle':t.sw.cadence==='yearly'?' to yearly':''}</button>`:bs?`<button class="btn bury sm" ${act('buryOne',bs.id)}>Bury ${esc(bs.name)}</button>`:t.url?`<a class="btn light sm" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(t.cta)} ↗</a>`:t.act?`<button class="btn light sm" ${act(t.act[0],t.act[1])}>${esc(t.cta)}</button>`:'';
 return `<div class="card thick tip" style="gap:8px"><span class="row between" style="gap:10px;align-items:flex-start"><span class="stack" style="gap:2px;min-width:0"><span class="t-cap c-dirt">${k.label.toUpperCase()}${showSubs?' · '+t.subs.map(x=>esc(x.toUpperCase())).join(' + '):''}</span><span class="t-strong">${esc(t.title)}</span></span>${t.save?`<span class="chip tipsave ${k.cls}">${m(t.save)}/yr</span>`:''}</span><span class="t-sm">${t.text}</span>${btn}</div>`;}
const cancelUrl=n=>CATALOG[n]?.cancel||SEARCH(`how to cancel ${n} subscription`);
const homeUrl=n=>CATALOG[n]?.home||SEARCH(`${n} subscribe`);
const hasDirectCancel=n=>!!CATALOG[n]?.cancel;
// Add-ons (a channel bought inside Prime, etc.) are cancelled from the parent's add-on page.
const ADDON_PAGES={'Hulu':'https://secure.hulu.com/account/addons','Apple TV+':APPLE_SUBS,'YouTube Premium':'https://www.youtube.com/paid_memberships','Netflix':'https://www.netflix.com/account/extra-member','Spotify':'https://www.spotify.com/account/','Disney+':'https://www.disneyplus.com/account','Max':'https://auth.max.com/subscription'};
const addonCancelUrl=(parent,name)=>CATALOG[canon(parent)]?.addons||ADDON_PAGES[canon(parent)]||SEARCH(`how to cancel ${name} add-on in ${parent}`);

/* =========================================================================
   Dates and money
   ========================================================================= */
const DAY=864e5;
const MONS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const pad=n=>String(n).padStart(2,'0');
const isoOf=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{if(!s)return null;const [y,m,d]=s.slice(0,10).split('-').map(Number);return new Date(y,m-1,d);};
const today=()=>isoOf(new Date());
const addDays=(iso,n)=>{const d=parse(iso);d.setDate(d.getDate()+n);return isoOf(d);};
const daysBetween=(a,b)=>Math.round((parse(b)-parse(a))/DAY);
const fmtDay=iso=>{const d=parse(iso);return `${MONS[d.getMonth()]} ${d.getDate()}`;};
const fmtCaps=iso=>{const d=parse(iso);return `${MONS[d.getMonth()].toUpperCase()} ${d.getDate()}`;};
const monthKey=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}`;};
const m=n=>'$'+(Math.round(n*100)/100).toFixed(2);
const uid=()=>Math.random().toString(36).slice(2,10);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s);

/* =========================================================================
   State (saved on this device)
   ========================================================================= */
const KEY='sg-state-v1';
const blank=()=>({v:1,profile:{name:'',discounts:[]},prefs:{checkinNudge:false,trialAlerts:true,dealAlerts:true,trialWarn:'48',sort:'least',reduceMotion:false},onboarded:false,bank:null,scan:null,removed:{},subs:[],trials:[],graves:[],log:[],bounces:{},checkins:{},lastAlert:null,seenDeals:[],notifiedDeals:[]});
function load(){try{const raw=localStorage.getItem(KEY);if(!raw)return blank();const b=blank(),d=JSON.parse(raw);return {...b,...d,profile:{...b.profile,...d.profile},prefs:{...b.prefs,...d.prefs}};}catch{return blank();}}
if(new URLSearchParams(location.search).has('fresh')){try{localStorage.removeItem(KEY);}catch{}history.replaceState(null,'',location.pathname);}
let S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch{}}
// "Logging out" parks your data under a separate key on this phone; logging in brings it back.
const ACCOUNT_KEY='sg-account-v1';
function savedAccount(){try{const raw=localStorage.getItem(ACCOUNT_KEY);if(!raw)return null;const b=blank(),d=JSON.parse(raw);return {...b,...d,profile:{...b.profile,...d.profile},prefs:{...b.prefs,...d.prefs}};}catch{return null;}}
// Things that only matter while the app is open
const T={tab:'home',method:'bank',graveFilter:'all',logFilter:'All',queue:[],target:null,buried:null,tombId:null,revived:null,subId:null,trialId:null,deck:null,deckIndex:0,returnTo:'home',pendingReturn:false,flash:null,scanMsg:'',scanError:null,eraseArmed:false};

const monthly=s=>s.cadence==='yearly'?s.price/12:s.price;
const addonsOf=s=>s.addons||[];
const addonMonthly=s=>addonsOf(s).reduce((a,x)=>a+monthly(x),0);
const withAddons=s=>monthly(s)+addonMonthly(s);
const total=()=>S.subs.reduce((a,s)=>a+withAddons(s),0);
const letter=n=>(n.match(/[A-Za-z0-9]/)||['?'])[0].toUpperCase();
const RATE={barely:{label:'Barely used',cls:'bg-pumpkin',uses:1,said:'barely touched it'},sometimes:{label:'Here and there',cls:'bg-candle',uses:4,said:'here and there'},constantly:{label:'Worth it',cls:'bg-moss',uses:20,said:'couldn’t live without it'}};
function chipFor(s){
  if(s.remindAt) return {t:`Reminder ${parse(s.remindAt)<=parse(today())?'today':DOW[parse(s.remindAt).getDay()].slice(0,3)}`,c:'bg-stone'};
  if(s.back&&!s.rating) return {t:'Back from the dead',c:'bg-blush'};
  if(s.rating) return {t:RATE[s.rating].label,c:RATE[s.rating].cls};
  return {t:'Not rated yet',c:'bg-stone'};
}
const order={barely:0,sometimes:1,undefined:2,null:2,constantly:3};
function cycleDays(c){return c.cadence==='yearly'?365:30.44;}
function savedFor(g){const since=g.lastCharge||g.buriedAt.slice(0,10);return Math.max(0,Math.floor(daysBetween(since,today())/cycleDays(g)))*g.price;}
const graveTotal=()=>S.graves.reduce((a,g)=>a+savedFor(g),0);
function tombDates(g){const a=parse(g.from||g.buriedAt),b=parse(g.buriedAt);if(a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth())return `${MONS[b.getMonth()].toUpperCase()} ${b.getFullYear()}`;return a.getFullYear()===b.getFullYear()?`${MONS[a.getMonth()].toUpperCase()}–${MONS[b.getMonth()].toUpperCase()} ${b.getFullYear()}`:`${MONS[a.getMonth()].toUpperCase()} ${a.getFullYear()}–${MONS[b.getMonth()].toUpperCase()} ${b.getFullYear()}`;}
function bounce(name){return S.bounces[name]||(S.bounces[name]={buried:0,res:0,spent:0});}
function logEvent(type,name){S.log.unshift({at:new Date().toISOString(),type,name});}
function trialEnds(t){const d=parse(t.ends);d.setHours(23,59,59);return d;}
function trialDaysLeft(t){return Math.max(0,daysBetween(today(),t.ends));}
const getSub=id=>S.subs.find(s=>s.id===id);
const getTrial=id=>S.trials.find(t=>t.id===id);
// Log months: the newest month starts open, older ones start folded.
const monthOpen=k=>{const o=T.logOpen||{};if(k in o)return o[k];const newest=S.log.map(e=>e.at.slice(0,7)).sort().pop();return k===newest;};
const urgentTrial=()=>[...S.trials].sort((x,y)=>x.ends.localeCompare(y.ends)).find(t=>trialDaysLeft(t)<=3);
const tName=t=>t.parent?`${t.name} (in ${t.parent})`:t.name;
// A trial bought inside a subscription you still pay for (MGM+ inside Prime) is shown inside that subscription, not on its own.
const inParent=t=>!!t.parent&&S.subs.some(s=>s.name===t.parent);
const trialsIn=s=>S.trials.filter(t=>t.parent===s.name);
function target(){const t=T.target;if(!t)return null;return t.kind==='trial'?getTrial(t.id):getSub(t.id);}

/* =========================================================================
   Server (Plaid Sandbox) calls
   ========================================================================= */
async function api(name,body={}){
  let res;
  try{res=await fetch('/api/graveyard/'+name,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});}
  catch{throw new Error('Can’t reach the Graveyard server. Check your connection and try again.');}
  const data=await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.error||'The server had a problem. Try again.');
  return data;
}
let plaidReady;
function loadPlaid(){return plaidReady||(plaidReady=new Promise((ok,fail)=>{const s=document.createElement('script');s.src='https://cdn.plaid.com/link/v2/stable/link-initialize.js';s.onload=ok;s.onerror=()=>{plaidReady=null;fail(new Error('Plaid didn’t load. Check your connection.'));};document.head.appendChild(s);}));}

async function connectBank(btn,force){
  if(btn){btn.disabled=true;btn.textContent='Opening the demo bank…';}
  try{
    if(!force){const st=await api('status');if(!st.plaid){if(btn){btn.disabled=false;btn.textContent='Link my bank';}go('banksetup');return;}}
    const [{link_token}]=await Promise.all([api('link-token'),loadPlaid()]);
    const handler=window.Plaid.create({token:link_token,
      onSuccess:async(public_token,meta)=>{
        T.scanError=null;S.scan=null;T.scanMsg='Connecting to '+(meta?.institution?.name||'the demo bank')+'…';go('found');
        try{const ex=await api('exchange',{public_token,institution:meta?.institution?.name,account_mask:meta?.accounts?.[0]?.mask});
          S.bank={name:ex.institution,mask:ex.account_mask,token:ex.token,connectedAt:new Date().toISOString()};save();await scan();}
        catch(e){T.scanError=e.message;rerender();}
      },
      onExit:err=>{if(btn){btn.disabled=false;btn.textContent='Link my bank';}if(err)toast(err.display_message||err.error_message||'Plaid closed before the bank connected.');}
    });
    toast('Plaid test login: user_good / pass_good (code 1234 if asked).');handler.open();
  }catch(e){if(btn){btn.disabled=false;btn.textContent='Link my bank';}toast(e.message);}
}
async function scan(){
  T.scanMsg='Reading a year of charges…';rerender();
  if(S.bank?.demo){const r=await api('demo-bank');S.scan=r;save();T.scanMsg='';if(cur.id==='found')rerender();return r;}
  for(let i=0;i<20;i++){
    const r=await api('subscriptions',{token:S.bank.token});
    if(r.ready){S.scan=r;save();T.scanMsg='';if(cur.id==='found')rerender();return r;}
    T.scanMsg=`The bank is still sending transactions… (${i+1})`;if(cur.id==='found')rerender();
    await new Promise(ok=>setTimeout(ok,2500));
  }
  throw new Error('The demo bank is taking too long. Try Rescan in a minute.');
}
function applyScan(){
  const r=S.scan;if(!r)return;
  for(const x of r.subscriptions){
    if(S.removed[x.name])continue;
    const existing=S.subs.find(s=>s.name===x.name);
    const found=(x.addons||[]).filter(a=>!S.graves.some(g=>g.via===x.name&&g.name===a.name)).map(a=>({id:uid(),name:a.name,price:a.price,cadence:a.cadence,next:a.next,last:a.last,first:a.first,charges:a.charges,source:'bank'}));
    if(existing){const mine=addonsOf(existing).filter(a=>a.source!=='bank'&&!found.some(f=>f.name===a.name));Object.assign(existing,{price:x.price,next:x.next,last:x.last,first:x.first,charges:x.charges,cadence:x.cadence,addons:[...found,...mine]});continue;}
    if(S.graves.some(g=>g.name===x.name&&!g.via))continue;
    S.subs.push({id:uid(),name:x.name,price:x.price,cadence:x.cadence,next:x.next,last:x.last,first:x.first,charges:x.charges,addons:found,source:'bank',rating:null});
  }
  for(const x of r.stopped||[]){
    if(S.removed[x.name]||S.graves.some(g=>g.name===x.name)||S.subs.some(s=>s.name===x.name))continue;
    S.graves.push({id:uid(),name:x.name,price:x.price,cadence:x.cadence,from:x.first,lastCharge:x.last,buriedAt:addDays(x.last,Math.round(x.cadence==='yearly'?365:30)),source:'bank'});
    S.log.push({at:addDays(x.last,30)+'T12:00:00.000Z',type:'buried',name:x.name,auto:true});
    bounce(x.name).buried++;
  }
  for(const t of r.trials||[]){
    const parent=t.parent||null;
    if(S.trials.some(x=>x.name===t.name&&(x.parent||null)===parent))continue;
    if(parent?S.subs.some(s=>s.name===parent&&addonsOf(s).some(a=>a.name===t.name)):S.subs.some(s=>s.name===t.name))continue;
    S.trials.push({id:uid(),name:t.name,parent,price:t.price||CATALOG[t.name]?.price||9.99,ends:t.ends||addDays(t.started,7),warn:S.prefs.trialWarn||'48',started:t.started,source:'bank'});
  }
  S.log.sort((a,b)=>b.at.localeCompare(a.at));
  save();
}

/* =========================================================================
   Building blocks
   ========================================================================= */
const act=(a,arg='')=>`data-act="${a}" data-arg="${esc(arg)}"`;
function subRow(s,opts={}){const c=chipFor(s);const dim=s.rating==='barely'||!s.rating;return `<button class="subrow${T.flash===s.id?' flash':''}" ${act(opts.act||'openSub',s.id)}><span class="logo-tile${dim?' dim':''}">${esc(letter(s.name))}${s.rating==='barely'?COBWEB:''}</span><span class="info"><span class="t-strong">${esc(s.name)}</span><span class="usage"><i class="${c.c}"></i>${esc(c.t)}</span></span><span class="price"><span class="t-strong">${m(s.price+addonsOf(s).reduce((a,x)=>a+x.price,0))}</span><span class="t-cap c-dirt">${(()=>{const n=addonsOf(s).length,tr=trialsIn(s).length;const parts=[n&&`${tr?'':'incl. '}${n} add-on${n>1?'s':''}`,tr&&`${tr} trial${tr>1?'s':''}`].filter(Boolean);return parts.length?parts.join(' · '):s.next?'next: '+fmtDay(s.next):s.cadence==='yearly'?'yearly':'monthly';})()}</span></span></button>`;}
function graveChip(g){const saved=savedWithKids(g);if(g.source==='bank')return {t:'Already gone',c:'bg-stone'};if(saved)return {t:'+'+m(saved)+' saved',c:'bg-moss'};return g.trial?{t:'Trial · never charged',c:'bg-stone'}:{t:'+'+m(graveMonthly(g)+graveKids(g).filter(k=>!k.trial).reduce((a,k)=>a+graveMonthly(k),0))+(g.cadence==='yearly'?'/yr':'/mo'),c:'bg-moss'};}
function tomb(g,u=1,cls='',showSaved=true){const ch=graveChip(g);const len=g.name.length;return `<div class="tomb ${cls}" style="--u:${u}px"><div class="well"><div class="stone"><span class="rip">R.I.P.</span><span class="nm${len>10?' long':len>7?' mid':''}">${esc(g.name)}</span><span class="dt">${esc(tombDates(g))}</span>${graveKids(g).length?`<span class="dt with">+ ${graveKids(g).length} add-on${graveKids(g).length>1?'s':''}</span>`:''}</div></div><div class="dirtbar"></div>${showSaved?`<span class="chip saved ${ch.c}">${esc(ch.t)}</span>`:''}</div>`;}
/* =========================================================================
   Graveyard effects: every service gets its own particles and one-liners
   ========================================================================= */
const FXS={
 note:'<path d="M9 17V5l10-2v12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="17.5" r="3"/><circle cx="16.5" cy="15.5" r="3"/>',
 star:'<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/>',
 spark:'<path d="M12 1c.9 6 3 9.1 9 11-6 1.9-8.1 5-9 11-.9-6-3-9.1-9-11 6-1.9 8.1-5 9-11z"/>',
 cloud:'<path d="M7 19a5 5 0 0 1-.6-10A6 6 0 0 1 18 8.5 4.5 4.5 0 0 1 17.5 19z"/>',
 play:'<path d="M7 4.5v15l12.5-7.5z"/>',
 dot:'<circle cx="12" cy="12" r="8"/>',
 feather:'<path d="M12 1.5c5.5 5.5 5.5 14.5 0 21-5.5-6.5-5.5-15.5 0-21z"/><circle cx="12" cy="9" r="2.6" fill="#1E1B2E"/>',
 flame:'<path d="M12 1.5c1.2 4.2 6.5 6.4 6.5 12.5a6.5 6.5 0 0 1-13 0c0-3.2 2-5.4 3.2-6.4 0 2.2 1 3.4 2.2 3.4 0-4.2-1-6.5 1.1-9.5z"/>',
 box:'<rect x="3" y="6" width="18" height="14" rx="1.5"/><path d="M3 10.5h18M12 6v4.5" stroke="#1E1B2E" stroke-width="1.6"/>',
 film:'<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M6.5 6.5v1M6.5 11.5v1M6.5 16.5v1M17.5 6.5v1M17.5 11.5v1M17.5 16.5v1" stroke="#1E1B2E" stroke-width="2" stroke-linecap="round"/>',
 tv:'<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M9 2.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 ring:'<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.6"/>',
 wheel:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" stroke="currentColor" stroke-width="1.4"/>',
 wave:'<path d="M3.5 11v2M7.5 8v8M11.5 4.5v15M15.5 8v8M19.5 10v4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
 heart:'<path d="M12 21s-8.5-5.3-8.5-11.2A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 3.2C20.5 15.7 12 21 12 21z"/>'
};
// c: colors · s: shapes · mo: burst (explodes out), rise (floats up), rain (falls from above)
const SVC_FX={
 'Netflix':{c:['#E50914','#F6F1E7','#B20710'],s:['film','spark'],mo:'burst',bury:'No more “are you still watching?”',back:'Okay. One more episode.'},
 'Hulu':{c:['#1CE783','#F6F1E7'],s:['tv','spark'],mo:'burst',bury:'Channel changed.',back:'Back on the couch.'},
 'Spotify':{c:['#1DB954','#F6F1E7'],s:['note','wave'],mo:'rise',bury:'The music stopped.',back:'Drop the beat. Again.'},
 'Disney+':{c:['#7FD3FF','#FFD166','#F6F1E7','#113CCF'],s:['star','spark'],mo:'burst',bury:'The fireworks are over.',back:'Wishes were made.'},
 'YouTube Premium':{c:['#FF0000','#F6F1E7'],s:['play'],mo:'rise',bury:'Ads are back. Worth it.',back:'Skip ad? Skip nothing.'},
 'YouTube TV':{c:['#FF0000','#F6F1E7'],s:['play','tv'],mo:'rise',bury:'Cable, cut twice.',back:'Live from the grave.'},
 'iCloud+':{c:['#8FD3FF','#F6F1E7'],s:['cloud'],mo:'rise',bury:'Floated away.',back:'Back in the cloud.'},
 'Apple TV+':{c:['#F6F1E7','#C9C4D6'],s:['tv','spark'],mo:'burst',bury:'Screen goes dark.',back:'Now playing.'},
 'Google One':{c:['#4285F4','#EA4335','#FBBC05','#34A853'],s:['dot'],mo:'burst',bury:'Storage, unstored.',back:'Backed up.'},
 'Paramount+':{c:['#0064FF','#F6F1E7','#8FD3FF'],s:['star'],mo:'burst',bury:'The stars dimmed.',back:'The stars came out.'},
 'Peacock':{c:['#FFD166','#FF8A3D','#FF9EC4','#7FD67A','#8FD3FF','#B48CFF'],s:['feather'],mo:'burst',bury:'Feathers ruffled.',back:'Strutting back in.'},
 'Audible':{c:['#FF9900','#F6F1E7'],s:['wave','note'],mo:'rise',bury:'The end. Literally.',back:'Chapter two.'},
 'Peloton App':{c:['#E30613','#F6F1E7'],s:['wheel'],mo:'burst',bury:'Off the bike.',back:'Back in the saddle.'},
 'Duolingo':{c:['#58CC02','#FF9600','#FFD166'],s:['flame'],mo:'rise',bury:'Streak: lost.',back:'Streak: revived.'},
 'Calm':{c:['#8FD3FF','#F6F1E7','#4A90E2'],s:['ring'],mo:'rise',bury:'Breathe out.',back:'Breathe in.'},
 'Crunchyroll':{c:['#F47521','#F6F1E7'],s:['spark','star'],mo:'burst',bury:'Season finale.',back:'Sequel unlocked.'},
 'Max':{c:['#002BE7','#B48CFF','#F6F1E7'],s:['spark','film'],mo:'burst',bury:'Credits rolled.',back:'Previously on…'},
 'Headspace':{c:['#FF8A3D','#FFD166'],s:['dot','ring'],mo:'rise',bury:'Mind: cleared.',back:'Back to center.'},
 'Amazon Prime':{c:['#FF9900','#C68B59','#E8C39E'],s:['box'],mo:'rain',bury:'Returned to sender.',back:'Arriving today.'},
 _:{c:['#FF9EC4','#FFD166','#7FD67A','#8FD3FF'],s:['spark','heart','dot'],mo:'burst',bury:'Gone but not forgotten.',back:'It’s alive!'}
};
const fxFor=n=>SVC_FX[canon(n)]||SVC_FX._;
const motionOK=()=>!S.prefs.reduceMotion&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const rnd=(a,b)=>a+Math.random()*(b-a);
function burstFx(host,name,{n=18,delay=0,mo}={}){if(!host||!motionOK())return 0;const f=fxFor(name);mo=mo||f.mo;
 return setTimeout(()=>{for(let i=0;i<n;i++){const p=document.createElement('span');p.className='fx fx-'+mo;const st=p.style;
  st.setProperty('--c',f.c[i%f.c.length]);st.setProperty('--s',`${Math.round(rnd(14,26))}px`);st.setProperty('--r',`${Math.round(rnd(-300,300))}deg`);
  if(mo==='burst'){const a=Math.PI*2*i/n+rnd(-.2,.2),R=rnd(70,135);st.setProperty('--dx',`${Math.cos(a)*R}px`);st.setProperty('--dy',`${Math.sin(a)*R-40}px`);st.setProperty('--t',`${rnd(1,1.5)}s`);st.setProperty('--d',`${i*12}ms`);}
  else if(mo==='rise'){st.setProperty('--x0',`${rnd(-100,100)}px`);st.setProperty('--dx',`${rnd(-30,30)}px`);st.setProperty('--dy',`${-rnd(150,240)}px`);st.setProperty('--t',`${rnd(1.8,2.6)}s`);st.setProperty('--d',`${i*80}ms`);}
  else{st.setProperty('--x0',`${rnd(-120,120)}px`);st.setProperty('--dy',`${rnd(40,90)}px`);st.setProperty('--t',`${rnd(1.2,1.7)}s`);st.setProperty('--d',`${i*70}ms`);}
  p.innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${FXS[f.s[i%f.s.length]]}</svg>`;host.appendChild(p);
  p.addEventListener('animationend',()=>p.remove());}},delay);}
function dirtFx(host,{n=12,delay=0,spread=110}={}){if(!host||!motionOK())return 0;return setTimeout(()=>{for(let i=0;i<n;i++){const p=document.createElement('i');p.className='dust';const a=Math.PI*(i/(n-1));p.style.left=`${Math.cos(a)*30-5}px`;p.style.top='0px';p.style.setProperty('--dx',`${Math.cos(a)*spread}px`);p.style.setProperty('--dy',`${-Math.sin(a)*60-10}px`);host.appendChild(p);p.addEventListener('animationend',()=>p.remove());}},delay);}
const HAND='<svg viewBox="0 0 30 34" aria-hidden="true"><path d="M6 33V17c0-2 1-3 2.5-3S11 15 11 17v-9c0-2 1-3 2.5-3S16 6 16 8v-4c0-2 1-3 2.5-3S21 2 21 4v6c0-2 1-3 2.5-3S26 8 26 10v13c0 6-4 10-10 10z" fill="#C9C4D6" stroke="#1E1B2E" stroke-width="2.4" stroke-linejoin="round"/></svg>';
// A little ghost: what a free trial looks like in Plot's world.
function ghostSvg(size,cls='',label=''){return `<svg class="ghosty ${cls}" width="${size}" height="${Math.round(size*70/60)}" viewBox="0 0 60 70" aria-hidden="true"><path d="M6 64V30a24 24 0 0 1 48 0v34l-8-6-8 6-8-6-8 6-8-6z" fill="#F6F1E7" stroke="#1E1B2E" stroke-width="3" stroke-linejoin="round"/><ellipse cx="23" cy="29" rx="3.5" ry="5" fill="#1E1B2E"/><ellipse cx="37" cy="29" rx="3.5" ry="5" fill="#1E1B2E"/><ellipse cx="16" cy="38" rx="4" ry="2.4" fill="#FF9EC4" opacity=".7"/><ellipse cx="44" cy="38" rx="4" ry="2.4" fill="#FF9EC4" opacity=".7"/>${label?`<text x="30" y="52" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="13" fill="#3B2F5C">${esc(label)}</text>`:''}</svg>`;}
// Zombie that climbs out on a comeback, wearing the service as a T-shirt.
function zombie(name){const c=svcColor(name),ink=svcInk(name),L=esc(letter(name));
 const hand=x=>`<path d="M${x-9} 30c-1-6 0-12 2-17 1-3 4-3 4 0l0 7 1-11c0-3 4-3 4 0l0 10 1-10c0-3 4-3 4 0l0 11 1-7c0-3 4-3 4 0 0 6-1 12-3 17z" fill="#A8C98F" stroke="#1E1B2E" stroke-width="3" stroke-linejoin="round"/>`;
 return `<svg class="zombie" viewBox="0 0 120 172" aria-hidden="true">
  <g class="z-arm l"><path d="M38 98L24 34" stroke="#1E1B2E" stroke-width="15" stroke-linecap="round"/><path d="M38 98L24 34" stroke="#A8C98F" stroke-width="9" stroke-linecap="round"/><path d="M38 98L32 72" stroke="${c}" stroke-width="13" stroke-linecap="round"/>${hand(24)}</g>
  <g class="z-arm r"><path d="M82 98L96 34" stroke="#1E1B2E" stroke-width="15" stroke-linecap="round"/><path d="M82 98L96 34" stroke="#A8C98F" stroke-width="9" stroke-linecap="round"/><path d="M82 98L88 72" stroke="${c}" stroke-width="13" stroke-linecap="round"/>${hand(96)}</g>
  <path d="M30 172V108c0-10 8-16 18-16h24c10 0 18 6 18 16v64z" fill="${c}" stroke="#1E1B2E" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M44 172l4-8 5 6 4-9 5 8 5-7 4 10" fill="none" stroke="#1E1B2E" stroke-width="2.5" stroke-linejoin="round" opacity=".55"/>
  <text x="60" y="146" text-anchor="middle" font-family="Bagel Fat One, Arial Rounded MT Bold, sans-serif" font-size="30" fill="${ink}">${L}</text>
  <g class="z-head"><path d="M34 62c0-18 10-28 26-28s26 10 26 28v14c0 10-8 18-18 18H52c-10 0-18-8-18-18z" fill="#A8C98F" stroke="#1E1B2E" stroke-width="3.5" stroke-linejoin="round"/>
   <path d="M46 34l4-7 4 6 5-8 3 8 6-5-1 7" fill="#6B8A5E" stroke="#1E1B2E" stroke-width="2.5" stroke-linejoin="round"/>
   <path d="M64 44l12 6M67 42l-2 5M71 44l-2 5M75 46l-2 5" stroke="#1E1B2E" stroke-width="2" stroke-linecap="round"/>
   <g class="z-eye"><circle cx="49" cy="62" r="8" fill="#fff" stroke="#1E1B2E" stroke-width="3"/><circle cx="51" cy="64" r="3" fill="#1E1B2E"/></g>
   <circle cx="72" cy="63" r="5" fill="#fff" stroke="#1E1B2E" stroke-width="3"/><path d="M66 58h12" stroke="#1E1B2E" stroke-width="3.5" stroke-linecap="round"/><circle cx="72" cy="64.5" r="2" fill="#1E1B2E"/>
   <path d="M47 81q8-4 16 0t10-1" fill="none" stroke="#1E1B2E" stroke-width="3" stroke-linecap="round"/><path d="M55 80.5l2 4 2-4" fill="#fff" stroke="#1E1B2E" stroke-width="1.5" stroke-linejoin="round"/>
   <ellipse cx="40" cy="74" rx="4" ry="2.5" fill="#FF9EC4" opacity=".55"/></g>
 </svg>`;}
// Bats that burst out of the grave on a burial. The lead bat wears the service color.
function bat(name,lead){const c=svcColor(name);return `<svg viewBox="0 0 60 36" aria-hidden="true"><path class="wl" d="M30 15C22 5 10 3 2 9c6 1 8 5 7 9 4-3 8-1 9 3 3-4 8-3 12 0z" fill="#1E1B2E" stroke="#F6F1E7" stroke-width="1.2" stroke-linejoin="round"/><path class="wr" d="M30 15c8-10 20-12 28-6-6 1-8 5-7 9-4-3-8-1-9 3-3-4-8-3-12 0z" fill="#1E1B2E" stroke="#F6F1E7" stroke-width="1.2" stroke-linejoin="round"/><path d="M24.5 12L24 4l4.5 5.5zM35.5 12l.5-8-4.5 5.5z" fill="#1E1B2E"/><ellipse cx="30" cy="18" rx="7.5" ry="9.5" fill="#1E1B2E"/>${lead?`<circle cx="30" cy="22" r="4.6" fill="${c}"/><text x="30" y="24.6" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="7" fill="${svcInk(name)}">${esc(letter(name))}</text>`:''}<circle cx="27" cy="15.5" r="1.8" fill="#FFD166"/><circle cx="33" cy="15.5" r="1.8" fill="#FFD166"/><path d="M28.3 19.5l.8 1.8.8-1.8M30.1 19.5l.8 1.8.8-1.8" fill="#fff"/></svg>`;}
const BATS=[{x:-120,y:-150,d:1.55,s:1.25,lead:1},{x:110,y:-170,d:1.7,s:.9},{x:-60,y:-210,d:1.85,s:.75},{x:140,y:-90,d:2.0,s:.8},{x:20,y:-230,d:2.1,s:.65}];
const svcColor=n=>fxFor(n)===SVC_FX._?'var(--blush)':fxFor(n).c[0];
// Letter on a brand-colored tile: ink or bone, whichever has more contrast (WCAG formula).
const lumOf=h=>{const v=parseInt(h.slice(1),16);return [v>>16,v>>8&255,v&255].map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4;}).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);};
const svcInk=n=>{const c=svcColor(n);if(!c.startsWith('#')||c.length!==7)return 'var(--ink)';const L=lumOf(c);return (L+.05)/(lumOf('#1E1B2E')+.05)>=(lumOf('#F6F1E7')+.05)/(L+.05)?'var(--ink)':'var(--bone)';};
// ---------- Little brand pieces used around the app ----------
const HORIZON=`<svg class="horizon" viewBox="0 0 320 44" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38q40-10 80-2t90-4 80 2 70-4V44H0z" fill="#6B4A3A"/><path d="M150 36l3-8 2 8M206 35l2-6 3 6M300 34l3-8 2 8M118 37l2-5 2 5" stroke="#7FD67A" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#C9C4D6" stroke="#1E1B2E" stroke-width="2"><path d="M222 36V20a9 9 0 0 1 18 0v16z"/><path d="M252 35V12a12 12 0 0 1 24 0v23z"/><path d="M284 35V24a7 7 0 0 1 14 0v11z"/></g><path d="M258 18h12M264 13v12" stroke="#6B4A3A" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const NIGHT=`<svg class="sky" viewBox="0 0 120 70" aria-hidden="true"><path d="M92 14a16 16 0 1 0 14 24 13 13 0 1 1-14-24z" fill="#FFD166"/><g fill="#F6F1E7"><path class="tw" d="M60 12l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z"/><circle class="tw d2" cx="40" cy="30" r="1.4"/><circle class="tw d3" cx="78" cy="50" r="1.2"/><circle class="tw d4" cx="112" cy="58" r="1.4"/><circle class="tw d2" cx="22" cy="10" r="1"/></g></svg>`;
const COBWEB=`<svg class="cobweb" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><path d="M24 0L10 14M24 0L6 4M24 0L20 18M24 0L15 9"/><path d="M14 1.5q1.5 2 3.6 1.4M19 6.4q-2 .6-2.4 2.7M21.8 11q-1.4-.4-2.6.8M8.6 2.6q1.6 1.4 1 3.8M16.5 13.3q-2-.3-3.5 1.4"/></g><path d="M18.5 15.5v4" stroke="currentColor" stroke-width="1"/><circle cx="18.5" cy="20.6" r="1.4" fill="currentColor"/></svg>`;
const DIG=`<div class="dig" aria-hidden="true">${plot('Content',110)}<svg class="shovel" viewBox="0 0 40 80"><rect x="18" y="2" width="4" height="46" rx="2" fill="#6B4A3A" stroke="#1E1B2E" stroke-width="2"/><rect x="12" y="2" width="16" height="6" rx="3" fill="#6B4A3A" stroke="#1E1B2E" stroke-width="2"/><path d="M10 48h20v14c0 8-4 14-10 16-6-2-10-8-10-16z" fill="#C9C4D6" stroke="#1E1B2E" stroke-width="2.5" stroke-linejoin="round"/></svg><i class="clod c1"></i><i class="clod c2"></i><i class="clod c3"></i><span class="mound"></span></div>`;
function fence(line){return `<div class="fence" aria-hidden="false"><svg viewBox="0 0 320 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34q40-6 80 0t80 0 80 0 80 0V40H0z" fill="#6B4A3A"/><path d="M6 33l3-8 3 8M60 32l2-7 3 7M150 34l3-9 2 9M232 33l2-6 3 6M300 33l3-8 2 8" stroke="#7FD67A" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#C9C4D6" stroke="#1E1B2E" stroke-width="2"><path d="M96 33V20a8 8 0 0 1 16 0v13z"/><path d="M176 34V16a10 10 0 0 1 20 0v18z"/><path d="M262 33V22a7 7 0 0 1 14 0v11z"/></g></svg><span class="t-cap c-plum">${esc(line)}</span></div>`;}
const MOONSKY=`<svg class="moonsky" viewBox="0 0 160 90" aria-hidden="true"><circle cx="118" cy="38" r="26" fill="#FFD166" opacity=".16"/><path d="M118 16a22 22 0 1 0 20 32 18 18 0 1 1-20-32z" fill="#FFD166"/><g class="cloud c1" fill="#F6F1E7" opacity=".22"><ellipse cx="60" cy="56" rx="26" ry="8"/><ellipse cx="72" cy="50" rx="14" ry="9"/></g><g class="cloud c2" fill="#F6F1E7" opacity=".16"><ellipse cx="128" cy="70" rx="22" ry="6"/><ellipse cx="136" cy="65" rx="11" ry="7"/></g></svg>`;
function ironFence(line){const posts=Array.from({length:13},(_,i)=>{const x=6+i*25.5;return `<path d="M${x} 44V14l4-8 4 8v30" />`;}).join('');
 return `<div class="ironfence"><svg viewBox="0 0 330 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46q80-5 165 0t165 0V50H0z" fill="#6B4A3A"/><g fill="#1E1B2E" stroke="#1E1B2E" stroke-width="1.5" stroke-linejoin="round">${posts}<rect x="0" y="20" width="330" height="3" rx="1.5"/><rect x="0" y="36" width="330" height="3" rx="1.5"/></g></svg>${line?`<span class="t-cap c-stone">${esc(line)}</span>`:''}</div>`;}
const CANDLE=`<svg class="candle" width="30" height="46" viewBox="0 0 30 46" aria-hidden="true"><ellipse cx="15" cy="12" rx="9" ry="11" fill="#FFD166" opacity=".25" class="glow"/><path class="flame" d="M15 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#FF8A3D" stroke="#1E1B2E" stroke-width="1.5"/><path d="M15 9c1.4 2 2 3 2 4.2a2 2 0 0 1-4 0c0-1.2.6-2.2 2-4.2z" fill="#FFD166"/><rect x="8" y="19" width="14" height="24" rx="3" fill="#F6F1E7" stroke="#1E1B2E" stroke-width="2"/><path d="M8 24q3 3 5 0t4 2 5-2" fill="none" stroke="#C9C4D6" stroke-width="2"/><rect x="5" y="42" width="20" height="3.5" rx="1.75" fill="#1E1B2E"/></svg>`;
const EV_ICON={
 buried:'<svg viewBox="0 0 24 24"><path d="M6 20V10a6 6 0 0 1 12 0v10z" fill="#C9C4D6" stroke="#1E1B2E" stroke-width="2" stroke-linejoin="round"/><path d="M3 21h18" stroke="#6B4A3A" stroke-width="3" stroke-linecap="round"/><path d="M10 12h4M12 10v5" stroke="#1E1B2E" stroke-width="1.6" stroke-linecap="round"/></svg>',
 res:'<svg viewBox="0 0 24 24"><path d="M8 22v-7c0-1 .6-1.6 1.4-1.6S11 14 11 15V7.5c0-1 .6-1.6 1.4-1.6s1.4.6 1.4 1.6V13l.6-4c.2-.9.8-1.3 1.6-1.1.8.2 1.1.9.9 1.8L15.6 17c-.4 2.5-1.6 5-3.6 5z" fill="#A8C98F" stroke="#1E1B2E" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 22h16" stroke="#6B4A3A" stroke-width="3" stroke-linecap="round"/></svg>',
 checkin:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="3" fill="#F6F1E7" stroke="#1E1B2E" stroke-width="2"/><path d="M8.5 10.5l2 2 4-4.5M8.5 16.5h7" fill="none" stroke="#1E1B2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 switched:'<svg viewBox="0 0 24 24"><path d="M5 8h12l-3-3M19 16H7l3 3" fill="none" stroke="#1E1B2E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
// ---------- Folding sections, so long lists stay short ----------
const CHEVD='<svg class="chevd" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const isCollapsed=k=>!!(S.prefs.collapse||{})[k];
function secHead(key,title,right=''){const c=isCollapsed(key);return `<div class="sechead"><button class="sectoggle" ${act('toggleSec',key)} aria-expanded="${!c}"><span class="t-title" style="font-size:16px">${title}</span>${CHEVD}</button>${c?'':right}</div>`;}
function capped(items,key,limit,render,label){const all=T.showAll?.[key];const shown=all?items:items.slice(0,limit);const more=items.length-shown.length;
 return shown.map(render).join('')+(more>0?`<button class="morebtn" ${act('showMore',key)}>Show ${more} more ${label}${CHEVD}</button>`:all&&items.length>limit?`<button class="morebtn up" ${act('showMore',key)}>Show less${CHEVD}</button>`:'');}
function logBody(){const names=[...new Set(S.log.filter(e=>e.type!=='checkin').map(e=>e.name))];const top=Object.entries(S.bounces).filter(([,b])=>b.res).sort((a,b)=>b[1].res-a[1].res)[0];const ev=S.log;
  return `  ${top?`<p class="gpattern">↻ ${esc(top[0])} came back ${top[1].res}×</p>`:''}
  ${S.log.length?`
  <div class="timeline">${ev.map((e,i)=>{const mk=e.at.slice(0,7);const head=i===0||ev[i-1].at.slice(0,7)!==mk;const d=new Date(e.at);const open=monthOpen(mk);
   const inMonth=ev.filter(x=>x.at.slice(0,7)===mk);const cnt=k=>inMonth.filter(x=>x.type===k).length;const sum=[cnt('checkin')&&cnt('checkin')+' check-in'+(cnt('checkin')>1?'s':''),cnt('buried')&&cnt('buried')+' buried',cnt('res')&&cnt('res')+' back',cnt('switched')&&cnt('switched')+' switched'].filter(Boolean).join(', ');
   return (head?`<button class="logmonth" ${act('toggleMonth',mk)} aria-expanded="${open}"><span>${['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()]} ${d.getFullYear()}</span><span class="t-cap c-plum lm-sum">${open?'':sum}</span>${CHEVD}</button>`:'')+(open?`<div class="event"><span class="ev-ic ev-${e.type}">${EV_ICON[e.type]||EV_ICON.buried}</span><span class="stack-s" style="gap:1px"><span class="t-cap c-plum">${fmtCaps(e.at.slice(0,10))}${e.auto?' · found in your bank':''}</span><span class="t-strong">${e.type==='checkin'?`Checked in · ${e.rated} rated${e.barely?` · ${e.barely} barely used`:''}`:e.type==='buried'?(e.trial?`Cancelled the ${esc(e.name)} trial before it charged`:'Buried '+esc(e.name)+(e.with?.length?' + '+e.with.map(esc).join(' + '):'')):e.type==='switched'?'Switched '+esc(e.name)+' to '+esc(e.plan||'a cheaper plan'):'Resurrected '+esc(e.name)}</span></span></div>`:'');}).join('')}</div>${ironFence('')}`
  :`<div class="stack" style="align-items:center;text-align:center;gap:10px;padding-top:16px"><div class="row" style="gap:6px;align-items:flex-end">${plot('Content',90)}${CANDLE}</div><span class="t-title c-bone">Nothing logged yet.</span></div>${ironFence('')}`}`;}
function tabbar(active){const tabs=[['home','Home'],['graveyard','Graveyard'],['settings','Settings']];const from=Math.max(0,tabs.findIndex(t=>t[0]===T.tab));const to=tabs.findIndex(t=>t[0]===active);
 return `<nav class="tabbar" aria-label="Tabs"><span class="pill" data-to="${to}" style="transform:translateX(calc(${from} * (100% + 4px)))"></span>${tabs.map(([k,l],i)=>`<button class="${i===to?'on':''}" ${act('tab',k)} aria-current="${i===to?'page':'false'}">${ICON[k]}<span>${l}</span></button>`).join('')}</nav>`;}
function countUp(el,from,to,ms=900){if(!el)return;const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/ms);el.textContent=m(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);}
let toastTimer;
function toast(msg){const ph=$('#phone');ph.querySelectorAll('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.innerHTML=`${plot('Content',28)}<span>${esc(msg)}</span>`;ph.appendChild(t);clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),300);},2800);}

/* =========================================================================
   Screens
   ========================================================================= */
const SCREENS={
/* ---------- first launch ---------- */
welcome:{night:true,render:()=>`<div class="content mid"><div class="grow"></div>
  <div class="stagger" style="display:flex;flex-direction:column;align-items:center;gap:14px">
   <div class="bob">${plot('Content',140,'emerge')}</div>
   <div class="t-xl c-blush" style="font-size:44px;line-height:.95">subscription</div><div class="t-xl c-bone" style="margin-top:-12px">graveyard</div>
   </div>
  <div class="grow"></div><button class="btn light" ${act('go','editName')}>Get started</button><button class="btn ghost" ${act('skipToHome')}>I already have an account</button></div>`},
meet:{render:()=>`<div class="content mid">${S.onboarded?`<button class="backlink" style="align-self:flex-start" ${act('back','settings')}>←&nbsp; Settings</button>`:'<div style="height:8px"></div>'}
  <div class="wave">${plot('Content',170)}</div><h2 class="t-l">Meet Plot.</h2>
  <p class="t-body c-plum">Plot finds what you don’t use and helps you bury it.</p>
  <div class="card stagger" style="width:100%;gap:12px">${[['Content','A 2-minute check-in, once a month'],['Sleepy','Bury what you don’t use'],['Resurrected','Bring anything back, no judgment']].map(([md,t])=>`<div class="row">${plot(md,36)}<span class="t-strong">${t}</span></div>`).join('')}</div>
  <div class="grow"></div>${S.onboarded?'':`<button class="btn primary" ${act('go','add')}>Nice to meet you</button>`}</div>`},
add:{render:()=>`<div class="content">
  <span class="t-cap c-dirt">STEP 1 OF 3</span><h2 class="t-l">Link your bank</h2>
  <p class="t-body c-plum">Plot finds what you pay for.</p>
  <button class="card thick bankcard" style="gap:10px;align-items:center;text-align:center" ${act('useDemoBank')}>${plot('Sleepy',80,'bob')}<span class="t-strong">Plot’s demo bank</span><span class="chip bg-ink">Tap to link</span></button>
  <div class="grow"></div><button class="btn primary" ${act('useDemoBank')}>Link the demo bank</button>
  <button class="btn ghost" ${act('openSearch')}>Search and add them instead</button>
  ${['localhost','127.0.0.1'].includes(location.hostname)?`<button class="linkbtn" ${act('go','banksetup')}>Use a test bank instead</button>`:''}</div>`},
banksetup:{render:()=>{const local=['localhost','127.0.0.1'].includes(location.hostname);const open=T.showPlaid;
  return `<div class="content">
  <button class="backlink" ${act('back',S.onboarded?'settings':'add')}>←&nbsp; ${S.onboarded?'Settings':'Back'}</button>
  <div class="row between" style="align-items:flex-end"><h2 class="t-l">Link a bank</h2>${plot('Sleepy',56)}</div>
  <p class="t-body c-plum">Pretend banks only.</p>

  <div class="set-sec"><span class="set-h">Pick one</span><div class="set-group">
   ${srow({icon:'bank',bg:'moss',label:'Plot’s demo bank',sub:'Ready now',value:'',a:'useDemoBank'})}
   ${local?srow({icon:'shield',bg:'stone',label:'Test bank',sub:'The real bank sign-in screens',value:open?'Hide':'Needs keys',a:'togglePlaidKeys'}):''}
  </div><span class="set-note">Plot can look, not touch.</span></div>

  ${open?(local?`<div class="set-sec"><span class="set-h">Plaid keys</span><div class="set-group">
   <label class="set-row set-input" for="pId">${sicon('user','stone')}<span class="set-label">client_id</span><input id="pId" placeholder="Paste here" autocomplete="off" spellcheck="false"></label>
   <label class="set-row set-input" for="pSecret">${sicon('shield','stone')}<span class="set-label">Sandbox secret</span><input id="pSecret" type="password" placeholder="Paste here" autocomplete="off" spellcheck="false"></label>
   ${srow({icon:'scan',bg:'candle',label:'Save and connect',a:'savePlaidKeys'})}
  </div><span class="set-note">Get both from a free account at <a href="https://dashboard.plaid.com/signup" target="_blank" rel="noopener">dashboard.plaid.com</a> → <a href="https://dashboard.plaid.com/developers/keys" target="_blank" rel="noopener">Developers → Keys</a>. Use the Sandbox secret. Plot checks them with Plaid and saves them on this computer only.</span></div>`
   :`<div class="set-sec"><span class="set-h">Plaid keys</span><div class="set-group">${srow({icon:'info',bg:'stone',label:'Add keys in Vercel',sub:'Project → Settings → Environment Variables'})}</div></div>`):''}
  <div class="grow"></div>${fence('Pretend banks only. No real money is touched.')}</div>`;}},
search:{render:()=>`<div class="content">
  <button class="backlink" ${act('back',S.onboarded?'home':'add')}>←&nbsp; ${S.onboarded?'Home':'Back'}</button>
  <h2 class="t-l">Add a subscription</h2>
  <label class="searchbox">${'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'}<input id="q" type="search" placeholder="Search Netflix, Spotify, iCloud…" autocomplete="off" value="${esc(T.q||'')}" aria-label="Search subscriptions"></label>
  <div id="svcRes" class="stack" style="gap:12px">${svcResults(T.q)}</div>
  ${fence('Not here? Search it and add it by hand.')}</div>`,
  mount(el){const q=$('#q',el),res=$('#svcRes',el);q.addEventListener('input',()=>{T.q=q.value;res.innerHTML=svcResults(T.q);});}},
byhand:{render:()=>`<div class="content">
  <button class="backlink" ${act('back','search')}>←&nbsp; Search</button><div class="row between" style="align-items:flex-end"><h2 class="t-l">${T.prefill?esc(T.prefill.alt||T.prefill.name):'Add one'}</h2>${T.prefill?`<span class="logo-tile big" style="background:${svcColor(T.prefill.name)};color:${svcInk(T.prefill.name)}">${esc(letter(T.prefill.alt||T.prefill.name))}</span>`:plot('Content',52)}</div>
  <form class="stack" id="manualForm" style="gap:16px" novalidate>
  <div class="field"${T.prefill?' hidden':''}><label for="fName">Name</label><input id="fName" placeholder="Netflix" autocomplete="off" required value="${esc(T.prefill?.name||T.customName||'')}"></div>
  ${T.prefill?`<div class="field"><label id="planLbl">Which plan?</label><div class="addon-opts" role="group" aria-labelledby="planLbl">${T.prefill.plans.map(([p,pr,cad],i)=>`<button type="button" class="optchip" data-plan="${esc(p)}" data-price="${pr}" data-cad="${cad||'monthly'}" aria-pressed="${i===0}">${esc(p)} <b>${m(pr)}${cad==='yearly'?'/yr':''}</b></button>`).join('')}</div></div>`:''}
  <div class="row" style="gap:12px;align-items:flex-start"><div class="field grow"><label for="fPrice">Price</label><input id="fPrice" placeholder="15.99" inputmode="decimal" autocomplete="off" required value="${T.prefill?T.prefill.plans[0][1].toFixed(2):''}"></div><div class="field grow"><label for="fNext">Next charge</label><input id="fNext" type="date" value="${addDays(today(),9)}"></div></div>
  <div class="field" id="hAddWrap" hidden><label id="hAddLbl">Any add-ons inside it?</label><div class="addon-opts" id="hAdd" role="group" aria-labelledby="hAddLbl"></div></div>
  <div class="field"><label id="cycLbl">Billing</label><div class="seg" role="group" aria-labelledby="cycLbl"><button type="button" aria-pressed="${T.prefill?.plans[0][2]!=='yearly'}" data-cycle="monthly">Monthly</button><button type="button" aria-pressed="${T.prefill?.plans[0][2]==='yearly'}" data-cycle="yearly">Yearly</button></div></div>
  <div class="card row" style="flex-direction:row"><div class="stack-s grow" style="gap:2px"><span class="t-strong">This is a free trial</span></div><button type="button" class="toggle" role="switch" aria-checked="false" aria-label="This is a free trial" id="fTrial"></button></div>
  </form>
  ${fence('Plot reminds you before it charges.')}
  <div class="grow"></div><button class="btn primary" ${act('saveManual')}>Save</button><button class="btn ghost" ${act('saveManual','again')}>Save and add another</button></div>`,
  mount(el){const tg=$('#fTrial',el);tg.addEventListener('click',()=>tg.setAttribute('aria-checked',tg.getAttribute('aria-checked')!=='true'));el.querySelectorAll('[data-cycle]').forEach(b=>b.addEventListener('click',()=>el.querySelectorAll('[data-cycle]').forEach(x=>x.setAttribute('aria-pressed',x===b))));if(!T.prefill)$('#fName',el).focus({preventScroll:true});
  el.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{el.querySelectorAll('[data-plan]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#fPrice',el).value=(+b.dataset.price).toFixed(2);el.querySelectorAll('[data-cycle]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.cycle===b.dataset.cad));}));
  const wrap=$('#hAddWrap',el),box=$('#hAdd',el);let shown='';
  const upd=()=>{const svc=canon($('#fName',el).value);const opts=ADDON_OPTIONS[svc];if(svc===shown)return;shown=svc;wrap.hidden=!opts?.length;box.innerHTML=(opts||[]).map(([n,p])=>`<button type="button" class="optchip" aria-pressed="false" data-name="${esc(n)}" data-price="${p}">${esc(n)} <b>${m(p)}</b></button>`).join('');};
  $('#fName',el).addEventListener('input',upd);upd();box.addEventListener('click',e=>{const b=e.target.closest('.optchip');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');});}},
found:{mount(){if(!S.scan||T.scanError||T.autoAdv===S.scan)return;const r=S.scan;T.autoAdv=r;setTimeout(()=>{if(cur.id!=='found')return;applyScan();if(S.onboarded){toast(`Plot found ${S.subs.length} subscriptions.`);go('settings','fade');}else go('trials','fade');},900);},
  render:()=>{const r=S.scan;
  if(T.scanError) return `<div class="content mid"><div class="grow"></div>${plot('Alarmed',140)}<h2 class="t-m">Plot couldn’t read the bank.</h2><p class="t-body c-plum">${esc(T.scanError)}</p><div class="grow"></div><button class="btn primary" ${act('rescan')}>Try again</button><button class="btn ghost" ${act('go','byhand')}>Add them by hand instead</button></div>`;
  if(!r) return `<div class="content mid"><div class="grow"></div>${DIG}<h2 class="t-m">Plot is digging through your statements.</h2><p class="t-sm c-plum">${esc(T.scanMsg||'Waiting for the demo bank…')}</p><div class="grow"></div></div>`;
  return `<div class="content mid"><div class="grow"></div>${plot('Resurrected',130,'emerge')}<h2 class="t-l">Plot found ${r.subscriptions.length}.</h2><p class="t-sm c-plum">Plot looked at ${r.scanned} charges from your bank.</p><div class="grow"></div></div>`;}},
trials:{render:()=>{
  // Trials Plot found can be ghosted (cancelled before they charge). Paying subscriptions are just listed.
  // Add-ons and add-on trials sit inside their subscription's row, not as rows of their own.
  const tops=S.trials.filter(t=>!inParent(t)).sort((x,y)=>x.ends.localeCompare(y.ends)),subs=[...S.subs].sort((a,b)=>a.name.localeCompare(b.name));
  const ends=t=>`<label class="tr-ends"><span>Cancel by</span><input type="date" data-trial-ends="${esc(t.id)}" value="${esc(t.ends)}" min="${today()}" aria-label="When the ${esc(t.name)} trial ends"></label>`;
  const trialRow=(t,cls)=>{const d=trialDaysLeft(t),on=!!t.ghost,when=d<=0?'today':d===1?'tomorrow':`in ${d} days`;
   return `<div class="${cls==='tkid'?'tkwrap':'twrap'}${on?' on':''}"><button class="${cls}${on?' on':''}${T.justGhost===t.id?' just':''}" ${act('toggleGhost',t.id)} aria-pressed="${on}" aria-label="${esc(t.name)} trial: ${on?'ghosted':'keeping'}. Tap to switch.">
    ${on?`<span class="tr-ic">${ghostSvg(cls==='tkid'?26:34,'bob')}</span>`:`<span class="logo-tile">${esc(letter(t.name))}</span>`}
    <span class="stack-s grow" style="gap:1px;min-width:0;text-align:left"><span class="t-strong tr-name">${esc(t.name)}</span><span class="t-cap tr-sub">${on?`Saves ${m(t.price)}/mo`:`Trial · charges ${m(t.price)} ${when}`}</span></span>
    ${on?`<span class="tr-tag">Ghosted ✓</span>`:`<span class="tr-hint" aria-hidden="true">${ghostSvg(16)}Ghost</span>`}</button>${on?ends(t):''}</div>`;};
  const kids=s=>{const ads=addonsOf(s),trs=trialsIn(s);if(!ads.length&&!trs.length)return '';
   return `<div class="tkids" role="group" aria-label="Add-ons inside ${esc(s.name)}"><span class="tk-label">ADD-ONS</span>${ads.map(a=>`<div class="tkid"><span class="logo-tile">${esc(letter(a.name))}</span><span class="stack-s grow" style="gap:1px;min-width:0"><span class="t-strong tr-name">${esc(a.name)}</span><span class="t-cap tr-sub">${m(a.price)}${a.cadence==='yearly'?'/yr':'/mo'}</span></span></div>`).join('')}${trs.map(t=>trialRow(t,'tkid')).join('')}</div>`;};
  const ghosted=S.trials.filter(t=>t.ghost).length,stopped=(S.scan?.stopped||[]).length;
  return `<div class="content">
  <span class="t-cap c-dirt">STEP 2 OF 3</span><h2 class="t-l">Plot found ${subs.length+tops.length}.</h2>
  ${S.trials.length?`<p class="t-body c-plum" style="margin-top:-6px">Ghost the free trials you don’t want to pay for.</p>`:''}
  <div class="tally" aria-live="polite"><span><i class="tl-solid"></i><b>${subs.length}</b> paying</span>${S.trials.length?`<span><i class="tl-ghost">${ghostSvg(16)}</i><b>${ghosted}</b> ghosted</span>`:''}</div>
  ${subs.length||tops.length?`<div class="tlist">${tops.map(t=>trialRow(t,'trow')).join('')}${subs.map(x=>{const k=kids(x);
   return `<div class="twrap${k?' has-kids':''}"><div class="trow${T.justGhost===x.id?' just':''}"><span class="logo-tile">${esc(letter(x.name))}</span><span class="stack-s grow" style="gap:1px;min-width:0;text-align:left"><span class="t-strong tr-name">${esc(x.name)}</span><span class="t-cap tr-sub">${m(x.price)}${x.cadence==='yearly'?'/yr':'/mo'}</span></span></div>${k}</div>`;}).join('')}</div>`
   :`<div class="card"><span class="t-body c-plum">Nothing here yet.</span></div>`}
  <div class="grow"></div>${stopped?`<p class="t-cap c-plum center" style="margin:0">${stopped} already cancelled · in the Graveyard</p>`:''}
  <button class="btn primary" ${act('finishTrials')}>${ghosted?`Ghost ${ghosted} and continue`:'Continue'}</button></div>`;},
  mount(el){setTimeout(()=>{T.justGhost=null;},700);el.querySelectorAll('[data-trial-ends]').forEach(i=>i.addEventListener('change',()=>{const t=getTrial(i.dataset.trialEnds);if(!t||!i.value)return;t.ends=i.value;t.endsSet=true;save();toast(`Got it. ${t.name} charges on ${fmtDay(i.value)}.`);rerender();}));}},
addtrial:{render:()=>`<div class="content">
  <button class="backlink" ${act('back',S.onboarded?'home':'trials')}>←&nbsp; ${S.onboarded?'Home':'Any free trials?'}</button><h2 class="t-l">Add a trial</h2>
  <div class="field"><label for="tName">Service</label><input id="tName" placeholder="Apple TV+" autocomplete="off"></div>
  <div class="row" style="gap:12px;align-items:flex-start"><div class="field grow"><label for="tEnds">Trial ends</label><input id="tEnds" type="date" value="${addDays(today(),8)}" min="${today()}"></div><div class="field grow"><label for="tPrice">Price after</label><input id="tPrice" placeholder="9.99" inputmode="decimal" autocomplete="off"></div></div>
  <div class="field"><label id="warnLbl">Warn me</label><div class="seg" role="group" aria-labelledby="warnLbl"><button type="button" aria-pressed="true" data-warn="48">48 hours before</button><button type="button" aria-pressed="false" data-warn="week">1 week before</button></div></div>
  <span class="section-label">Preview on Home</span>
  <div class="trialcard">${plot('Alarmed',40)}<span class="stack-s" style="gap:2px"><span class="t-strong" id="pvTitle"></span><span class="t-cap" id="pvSub"></span></span></div>
  <div class="card dash"><span class="t-sm" id="pvWarn"></span></div>
  <div class="grow"></div><button class="btn primary" ${act('saveTrial')}>Save trial</button><button class="btn ghost" ${act('back',S.onboarded?'home':'trials')}>Cancel</button></div>`,
  mount(el){const upd=()=>{const name=$('#tName',el).value.trim()||'Apple TV+';const ends=$('#tEnds',el).value;const price=parseFloat($('#tPrice',el).value)||9.99;const warn=$('[data-warn][aria-pressed="true"]',el).dataset.warn;
    const left=ends?daysBetween(today(),ends):null;$('#pvTitle',el).textContent=left===null?`${name} trial charges soon`:left<=0?`${name} trial charges today`:`${name} trial charges in ${left} day${left===1?'':'s'}`;$('#pvSub',el).textContent=`${m(price)}/mo after`;
    if(ends){const w=addDays(ends,warn==='week'?-7:-2);$('#pvWarn',el).textContent=parse(w)<=parse(today())?'That’s soon.':`Plot will get dramatic on ${fmtDay(w)}. That’s the deal.`;}else $('#pvWarn',el).textContent='Pick the day the trial ends.';};
   el.querySelectorAll('input').forEach(i=>i.addEventListener('input',upd));el.querySelectorAll('[data-warn]').forEach(b=>b.addEventListener('click',()=>{el.querySelectorAll('[data-warn]').forEach(x=>x.setAttribute('aria-pressed',x===b));upd();}));upd();}},

discounts:{render:()=>{const edit=S.onboarded;const who=myWho();const save=yearlySavings(who);
  return `<div class="content">${edit?`<button class="backlink" ${act('back','settings')}>←&nbsp; Settings</button>`:`<span class="t-cap c-dirt">STEP 3 OF 3</span>`}
  <div class="row between" style="align-items:flex-end"><h2 class="t-l">${edit?'Discounts':'Any of these you?'}</h2>${plot(who.length?'Resurrected':'Content',56)}</div>
  <p class="t-body c-plum">Some services cost less for these groups.</p>
  <div class="stack" style="gap:8px">${Object.entries(WHO).map(([k,w])=>`<button class="whochip${who.includes(k)?' on':''}" ${act('toggleWho',k)} aria-pressed="${who.includes(k)}"><span class="stack-s grow" style="gap:2px;text-align:left"><span class="t-strong">${w.label}</span><span class="t-cap">${w.sub}</span></span><span class="tick" aria-hidden="true"></span></button>`).join('')}</div>
  ${!edit?(()=>{const {total,best}=tipsTotal();const top=best.filter(t=>t.sw).slice(0,3);if(!top.length)return '';
    return `<div class="card thick" style="gap:10px"><span class="row between"><span class="t-cap c-dirt">CHEAPER PLANS PLOT FOUND</span><span class="chip bg-moss">${m(total)}/yr</span></span>${top.map(t=>`<button class="dealrow" ${act('startSwitch',t.id)}><span class="stack-s grow" style="gap:1px;text-align:left;min-width:0"><span class="t-strong">${esc(t.title)}</span><span class="t-cap c-plum">${esc(t.subs.join(' + '))} · saves ${m(t.save)}/yr</span></span><span class="chip bg-ink">Switch</span></button>`).join('')}<span class="t-cap c-plum">${tipsParts(best)}. More in Notifications.</span></div>`;})():''}
  ${edit||!who.length||!allTips().some(t=>t.sw)?`<div class="card dash" style="gap:6px">${who.length?(save>0?`<span class="t-title">Plot found ${m(save)} a year in cheaper plans.</span><span class="t-cap c-plum">${S.subs.filter(x=>cheaperFor(x)).map(x=>esc(x.name)).join(', ')}.</span>`:`<span class="t-sm">No cheaper plans for that yet.</span>`):`<span class="t-sm">No proof needed here.</span>`}</div>`:''}
  <p class="t-cap c-plum privacy">${ICON.lock||''}Stays on your phone.</p>
  <div class="grow"></div>${edit?`<button class="btn primary" ${act('back','settings')}>Done</button>`:`<button class="btn primary" ${act('finishOnboard')}>${who.length?'Continue':'None of these'}</button>`}</div>`;}},
savings:{render:()=>SCREENS.inbox.render()},
switchto:{render:()=>{const t=T.sw;if(!t)return SCREENS.home.render();const sw=t.sw;const s=getSub(sw.subId);if(!s)return SCREENS.home.render();
  const who=sw.merge?sw.merge.map(getSub).filter(Boolean).map(x=>x.name).join(' + '):s.name;const site=sw.merge?'the bundle page':s.name;
  if(!T.pendingReturn) return `<div class="content mid"><div style="height:8px"></div>${plot('Content',130,'bob')}
  <h2 class="t-l">Off to ${esc(site)}.</h2><p class="t-body c-plum">${esc(who)} → ${esc(sw.plan)}${sw.price!=null?' · '+m(sw.price)+(sw.cadence==='yearly'?'/yr':'/mo'):''}.</p>
  <div class="card" style="width:100%;gap:10px"><span class="t-cap c-dirt">WHAT TO EXPECT</span>${sw.merge?`<span class="t-body">1&nbsp;&nbsp; Sign up for the bundle with the same email</span><span class="t-body">2&nbsp;&nbsp; Cancel the old plans</span>`:`<span class="t-body">1&nbsp;&nbsp; Log in to ${esc(s.name)}</span><span class="t-body">2&nbsp;&nbsp; Account → Change plan → ${esc(sw.plan)}</span>`}${sw.verify?`<span class="t-body">3&nbsp;&nbsp; Verify you’re a ${esc(sw.verify)}</span>`:''}${sw.thenBury?`<span class="t-body">${sw.verify?4:3}&nbsp;&nbsp; Then Plot helps you bury ${esc(getSub(sw.thenBury)?.name||'')}</span>`:''}</div>
  <div class="grow"></div><a class="btn primary" href="${esc(t.url||cancelUrl(s.name))}" target="_blank" rel="noopener noreferrer" ${act('leftForSwitch')}>Open ${esc(site)} ↗</a><button class="btn ghost" ${act('switchNever')}>Never mind</button></div>`;
  return `<div class="content mid"><div class="grow"></div>${plot('Alarmed',150)}
  <h2 class="t-l">Did you switch?</h2>
  <div class="field" style="width:100%"><label for="swPrice">New price${sw.cadence==='yearly'?' (per year)':' (per month)'}</label><input id="swPrice" inputmode="decimal" autocomplete="off" value="${sw.price!=null?sw.price.toFixed(2):''}" placeholder="0.00"></div>
  <div class="grow"></div><button class="btn primary" ${act('confirmSwitch')}>Yes, I switched</button><button class="btn ghost" ${act('switchLater')}>Not yet, remind me in 3 days</button><button class="linkbtn" ${act('switchNever')}>I changed my mind</button></div>`;}},
switched:{render:()=>{const r=T.swDone;if(!r)return SCREENS.home.render();return `<div class="content mid"><div class="grow"></div>${plot('Resurrected',150,'emerge')}
  <h2 class="t-l">Switched.</h2><p class="t-body c-plum">${esc(r.target.name)} is now ${esc(r.target.plan)} at ${m(r.target.price)}${r.target.cadence==='yearly'?' a year':' a month'}.</p>
  <div class="card" style="width:100%;background:var(--ink);border:0;color:var(--bone);gap:2px"><span class="t-cap c-blush">SAVED BY SWITCHING</span><span class="t-l c-moss">+${m(r.save)} a year</span><span class="t-dp c-stone">${m(switchedTotal())} a year so far.</span></div>
  <div class="grow"></div>${r.next?`<button class="btn bury" ${act('buryOne',r.next)}>Now bury ${esc(getSub(r.next)?.name||'')}</button>`:''}<button class="btn ${r.next?'ghost':'primary'}" ${act('switchBack')}>${T.swReturn==='deals'||T.swReturn==='discounts'?'Back':'Done'}</button></div>`;}},
deals:{render:()=>{const {total,best}=tipsTotal();const tips=best;const done=S.switches||[];
  return `<div class="content"><div class="row between" style="align-items:flex-end"><h2 class="t-l">${tips.length?'Plot found cheaper plans.':'You’re already on the cheapest plans.'}</h2>${plot('Resurrected',56)}</div>
  <p class="t-body c-plum">${tips.length?`Up to ${m(total)} a year less.`:'Nothing to switch.'}</p>
  ${done.length?`<div class="card" style="background:var(--ink);border:0;color:var(--bone);gap:2px"><span class="t-cap c-blush">SWITCHED (${done.length})</span><span class="t-strong c-moss">+${m(switchedTotal())} a year</span><span class="t-cap c-stone">${done.map(x=>esc(x.name)+' → '+esc(x.plan)).join(' · ')}</span></div>`:''}
  <div class="stack" style="gap:10px">${tips.map(t=>tipCard(t,true)).join('')}</div>
  <div class="grow"></div><button class="btn primary" ${act('finishOnboard')}>${done.length||!tips.length?'Continue':'Maybe later'}</button></div>`;}},

/* ---------- everyday ---------- */
home:{tab:'home',render:()=>{const h=new Date().getHours();const hi=(h<12?'Good morning':h<18?'Good afternoon':'Good evening')+(S.profile.name?`, ${esc(S.profile.name)}`:'');const nBarely=S.subs.filter(s=>s.rating==='barely').length,nThin=S.subs.filter(s=>s.rating==='sometimes').length;
  const isBack=x=>x.back&&!x.rating?1:0;const list=[...S.subs].sort((a,b)=>isBack(b)-isBack(a)||(S.prefs.sort==='price'?b.price-a.price:order[a.rating]-order[b.rating]||b.price-a.price));const due=!S.checkins[monthKey()];
  const reminders=[...S.subs,...S.trials].filter(s=>s.remindAt&&parse(s.remindAt)<=parse(today()));const swRem=S.subs.filter(s=>s.switchRemind&&parse(s.switchRemind.at)<=parse(today()));
  // The one most urgent thing sits in a slim bar at the very top, so the dashboard never stacks alerts.
  const bar=(()=>{const soon=urgentTrial();const when=d=>d<=0?'today':d===1?'tomorrow':`in ${d} days`;
   if(soon){const d=trialDaysLeft(soon);return `<button class="nbar act" ${act('openTrial',soon.id)}>${ghostSvg(20)}<span>${soon.ghost?`Cancel ${esc(tName(soon))} ${d<=0?'today':d===1?'by tomorrow':`in ${d} days`}`:`${esc(tName(soon))} trial charges ${when(d)}`}</span>${chev}</button>`;}
   if(swRem[0]){const x=swRem[0];return `<button class="nbar save" ${act('checkSwitch',x.id)}><span>Did you switch ${esc(x.name)}?</span>${chev}</button>`;}
   if(reminders[0]){const x=reminders[0];return `<button class="nbar act" ${act('checkReminder',x.id)}><span>Did ${esc(x.name)} let you go?</span>${chev}</button>`;}
   return '';})();
  const others=S.trials.filter(t=>t!==urgentTrial()&&!inParent(t)).sort((x,y)=>x.ends.localeCompare(y.ends));
  const saved=[savedSoFar()>0&&`Saved ${m(savedSoFar())}`,fromNowMonthly()&&`Saving ${m(fromNowMonthly())}/mo`,(S.switches||[]).length&&`+${m(switchedTotal())}/yr switching`].filter(Boolean).join(' · ');
  return `<div class="content tabs">
  <div class="row between"><div class="row" style="gap:10px;align-items:center"><span class="hplot" aria-hidden="true">${plot('Content',46)}</span><div class="stack-s" style="gap:2px"><span class="t-cap c-plum" style="font-size:13px">${hi}</span><h1 class="t-m">Your subscriptions</h1></div></div>${(()=>{const n=bestTips().length,fresh=newDeals().length;return `<button class="bellbtn${fresh?' glow':''}" ${act('openInbox')} aria-label="Notifications: ${n} deal${n===1?'':'s'}${fresh?`, ${fresh} new`:''}">${BELL}${n?`<span class="badge${fresh?'':' seen'}">${n}</span>`:''}</button>`;})()}</div>
  <div class="card nightsky homecard" style="background:var(--ink);border:0;color:var(--bone);gap:4px">${NIGHT}${HORIZON}<span class="t-cap c-stone">THIS MONTH</span><span class="t-l" id="dashTotal">${m(total())}</span><span class="t-dp c-stone">${S.subs.length} active</span>${saved?`<span class="t-cap c-moss" style="font-size:13px">${saved}</span>`:''}
   ${S.subs.length&&due?`<button class="ckpill" ${act('go','intro')}>Monthly check-in ${chev}</button>`:''}</div>
  ${bar}
  ${others.length?`${secHead('trials',`Trials (${others.length})`)}${isCollapsed('trials')?'':`<div class="stack" style="gap:8px">${others.map(t=>{const d=trialDaysLeft(t);return `<button class="ghostrow" ${act('openTrial',t.id)}>${ghostSvg(30,'bob')}<span class="stack-s grow" style="gap:1px;min-width:0;text-align:left"><span class="t-strong">${esc(tName(t))}</span><span class="t-cap c-plum">${t.ghost?`Cancel ${d<=0?'today':d===1?'by tomorrow':`in ${d} days`}`:`Charges ${m(t.price)} ${d<=0?'today':d===1?'tomorrow':`in ${d} days`}`}</span></span>${chev}</button>`;}).join('')}</div>`}`:''}
  ${S.subs.length?`${secHead('active','Subscriptions',`<button class="t-cap c-plum" ${act('cycleSort')}>Sort: ${S.prefs.sort==='price'?'price':'least used'}</button>`)}
  ${isCollapsed('active')?'':`<div class="stack stagger" style="gap:8px">${capped(list,'active',6,x=>subRow(x),'subscriptions')}</div><button class="addrow" ${act('openSearch')}>+ Missing one? Add it</button>${fence('')}`}`:`<div class="card dash" style="align-items:center;text-align:center;gap:10px">${plot('Sleepy',90)}<span class="t-title">No subscriptions yet</span><span class="t-body c-plum">Link the demo bank or add one.</span><button class="btn primary fit sm" ${act('openSearch')}>Add a subscription</button></div>`}
  </div>${tabbar('home')}`;},
  mount(el){notifyDeals();T.introBack=null;const t=$('#dashTotal',el);const now=total();if(T.lastTotal===undefined)countUp(t,0,now,800);else if(T.lastTotal!==now)countUp(t,T.lastTotal,now);T.lastTotal=now;setTimeout(()=>{T.flash=null;},1700);}},
inbox:{render:()=>{const {total,best}=tipsTotal();const groups=Object.keys(KIND).map(k=>[k,best.filter(t=>t.kind===k)]).filter(([,l])=>l.length);
  const card=t=>tipCard(t,true);
  return `<div class="content"><button class="backlink" ${act('back','home')}>←&nbsp; Home</button>
  <h2 class="t-l">Notifications</h2>
  ${best.length?`<div class="card nightsky" style="background:var(--ink);border:0;color:var(--bone);gap:4px">${NIGHT}<span class="t-cap c-blush">${best.length} CHEAPER PLAN${best.length>1?'S':''}</span><span class="t-l c-moss">${m(total)}<span class="t-dp c-stone"> /yr</span></span>${(S.switches||[]).length?`<span class="t-cap c-moss">Already saving ${m(switchedTotal())} a year.</span>`:''}</div>
  ${groups.map(([k,l])=>`<span class="section-label">${KIND[k].label} (${l.length})</span><div class="stack" style="gap:10px">${l.map(card).join('')}</div>`).join('')}`
  :`<div class="stack" style="align-items:center;text-align:center;gap:10px;padding-top:20px">${plot('Content',90)}<span class="t-title">All caught up.</span></div>`}
  ${myWho().length?'':`<button class="card dash hint" style="text-align:left;gap:4px" ${act('go','discounts')}><span class="t-strong">Student, teacher or military?</span></button>`}
  ${fence('Prices can change. Check before you switch.')}</div>`;}},
settings:{tab:'settings',render:()=>{const name=S.profile.name;const due=S.checkins[monthKey()];const n=new Date();const next=new Date(n.getFullYear(),n.getMonth()+1,1);
  const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  // Icon colors follow the app's rules: green = saves you money, orange = act now / can't undo, everything else stays neutral.
  return `<div class="content tabs">
  <h1 class="t-l">Settings</h1>
  <button class="set-profile" ${act('go','editName')}>${plot('Content',52)}<span class="stack-s" style="gap:2px;flex:1;min-width:0;text-align:left"><span class="t-title">${name?esc(name):'Add your name'}</span><span class="t-cap c-plum">${S.graves.length} buried · ${m(graveTotal())} saved</span></span>${chev}</button>

  <div class="set-sec"><span class="set-h">Bank</span><div class="set-group">
   ${S.bank?srow({icon:'bank',label:esc(S.bank.name),value:S.bank.mask?'••'+esc(S.bank.mask):undefined})
   +srow({icon:'scan',label:'Check for new subscriptions',a:'rescanFromSettings'})
   +srow({icon:'unlink',bg:'pumpkin',label:'Disconnect bank',a:'disconnect',danger:true})
   :srow({icon:'bank',label:'Link a bank',a:'connectBank'})}
  </div></div>

  <div class="set-sec"><span class="set-h">Discounts</span><div class="set-group">
   ${srow({icon:'tag',bg:'moss',label:'Who you are',value:myWho().length===1?WHO[myWho()[0]].label:myWho().length?`${myWho().length} picked`:'None',a:'go',arg:'discounts'})}
  </div></div>

  <div class="set-sec"><span class="set-h">Alerts</span><div class="set-group">
   ${srow({icon:'cal',label:'Monthly check-in reminder',sub:'A nudge on the 1st of each month',a:'togglePref',arg:'checkinNudge',toggle:true,on:S.prefs.checkinNudge})}
   ${srow({icon:'alarm',bg:'pumpkin',label:'Free trial ending',a:'togglePref',arg:'trialAlerts',toggle:true,on:S.prefs.trialAlerts})}
   ${S.prefs.trialAlerts?srow({icon:'clock',label:'Warn me',value:S.prefs.trialWarn==='week'?'1 week before':'2 days before',a:'cycleWarn'}):''}
   ${srow({icon:'tag',bg:'moss',label:'Cheaper plans',a:'togglePref',arg:'dealAlerts',toggle:true,on:S.prefs.dealAlerts})}
   ${due?srow({icon:'scan',label:'Redo this month’s check-in',a:'reopenCheckin'}):''}
  </div></div>

  <div class="set-sec"><span class="set-h">App</span><div class="set-group">
   ${srow({icon:'motion',label:'Reduce motion',a:'togglePref',arg:'reduceMotion',toggle:true,on:S.prefs.reduceMotion})}
   ${srow({icon:'info',label:'How Plot works',a:'go',arg:'meet'})}
   ${installed?'':srow({icon:'phone',label:'Add to Home Screen',sub:'In Safari: Share → Add to Home Screen'})}
  </div></div>

  <div class="set-sec"><span class="set-h">Your data</span><div class="set-group">
   ${srow({icon:'shield',label:'Privacy',a:'go',arg:'privacy'})}
   ${srow({icon:'download',label:'Download my data',a:'exportData'})}
   ${srow({icon:'trash',bg:'pumpkin',label:T.eraseArmed?'Tap again to erase everything':'Erase all data',a:'erase',danger:true})}
  </div><span class="set-note">Everything stays on this phone.</span></div>

  <button class="btn logout${T.logoutArmed?' armed':''}" ${act('logout')}>${T.logoutArmed?'Tap again to log out':'Log out'}</button>
  <div class="stack-s" style="align-items:center;padding:8px 0 4px">${plot('Sleepy',40)}<span class="t-cap c-plum">Subscription Graveyard 1.0 · made by Maya Walsh</span></div>
  </div>${tabbar('settings')}`;}},
editName:{render:()=>{const setup=!S.onboarded;return `<div class="content">
  <button class="backlink" ${act('back',setup?'welcome':'settings')}>←&nbsp; ${setup?'Back':'Settings'}</button><div class="center" style="align-self:center">${plot('Content',110,'bob')}</div><h2 class="t-l center">What should Plot call you?</h2>
  <div class="field"><label for="nm">Your first name</label><input id="nm" value="${esc(S.profile.name)}" placeholder="Maya" autocomplete="given-name" maxlength="30"></div>
  <div class="grow"></div><button class="btn primary" ${act('saveName')}>${setup?'Continue':'Save'}</button>${setup?`<button class="linkbtn" ${act('go','add')}>Skip</button>`:''}</div>`;},
  mount(el){const i=$('#nm',el);i.focus({preventScroll:true});i.addEventListener('keydown',e=>{if(e.key==='Enter')ACT.saveName();});}},
privacy:{render:()=>`<div class="content">
  <button class="backlink" ${act('back','settings')}>←&nbsp; Settings</button><div class="row between" style="align-items:flex-end"><h2 class="t-l">Privacy</h2>${plot('Sleepy',56)}</div>
  <div class="card stack" style="gap:12px"><span class="t-title">What Plot keeps</span><span class="t-body">Everything stays on this phone.</span></div>
  <div class="card stack" style="gap:12px"><span class="t-title">The bank connection</span><span class="t-body">Pretend banks only.</span></div>
  <div class="card stack" style="gap:12px"><span class="t-title">Cancel links</span><span class="t-body">Plot never sees your logins.</span></div>
  <div class="grow"></div>${fence('Your secrets rest in peace on this phone.')}</div>`},
sub:{render:()=>{const s=getSub(T.subId);if(!s)return SCREENS.home.render();const r=s.rating?RATE[s.rating]:null;const ads=addonsOf(s);const price=s.price+ads.reduce((a,x)=>a+x.price,0);const uses=s.uses||(r&&r.uses);const cpu=r?price/uses:null;
  const charges=[...(s.charges||[]),...ads.flatMap(a=>a.charges||[])];
  const now=new Date();const months=[];for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);const key=`${d.getFullYear()}-${pad(d.getMonth()+1)}`;const amt=charges.filter(c=>c.date.startsWith(key)).reduce((a,c)=>a+c.amount,0);months.push([MONS[d.getMonth()].toUpperCase(),amt,i===0]);}
  const mx=Math.max(...months.map(x=>x[1]),1);const yr=String(now.getFullYear());const paid=charges.filter(c=>c.date.startsWith(yr)).reduce((a,c)=>a+c.amount,0);const count=charges.filter(c=>c.date.startsWith(yr)).length;
  const tAds=S.trials.filter(t=>t.parent===s.name);
  const addonCard=`<div class="card thick" style="gap:12px"><span class="t-cap c-dirt">ADD-ONS INSIDE ${esc(s.name.toUpperCase())}</span>
  ${tAds.map(t=>{const d=trialDaysLeft(t);return `<button class="addon" style="text-align:left" ${act('openTrial',t.id)}><span class="logo-tile sm" style="background:var(--pumpkin);color:var(--ink)">${esc(letter(t.name))}</span><span class="stack-s grow" style="gap:2px;min-width:0"><span class="t-strong">${esc(t.name)}</span><span class="t-cap c-plum">Free trial · then ${m(t.price)}/mo</span></span><span class="chip bg-pumpkin">${d<=0?'Charges today':d===1?'Charges tomorrow':`Charges in ${d} days`}</span></button>`;}).join('')}
  ${ads.length||tAds.length?ads.map(a=>`<div class="addon"><span class="logo-tile sm">${esc(letter(a.name))}</span><span class="stack-s grow" style="gap:2px;min-width:0"><span class="t-strong">${esc(a.name)}</span><span class="t-cap c-plum">${m(a.price)}/${a.cadence==='yearly'?'yr':'mo'} · inside ${esc(s.name)}</span></span>${T.addonArmed===a.id?'':`<button class="btn ghost fit sm" ${act('armAddon',a.id)}>Bury</button>`}</div>
   ${T.addonArmed===a.id?`<div class="card dash" style="gap:8px"><span class="t-sm">Cancel it on ${esc(s.name)}’s add-on page.</span><a class="btn light sm" href="${esc(addonCancelUrl(s.name,a.name))}" target="_blank" rel="noopener noreferrer">Open ${esc(s.name)} add-ons ↗</a><div class="row" style="gap:8px"><button class="btn ghost sm" ${act('armAddon','')}>Never mind</button><button class="btn bury sm" ${act('buryAddon',a.id)}>I cancelled it</button></div></div>`:''}`).join('')
 :`<span class="t-body c-plum">${addonOptions(s.name)&&!addonOptions(s.name).length?`${esc(s.name)} doesn’t sell add-ons. Add extras here.`:`Paying for extras or trying a trial inside ${esc(s.name)}?`}</span>`}
  ${T.addonForm&&addonOptions(s.name)?.length?`<div class="addon-opts" role="group" aria-label="${esc(s.name)} add-ons">${addonOptions(s.name).filter(([n])=>!ads.some(a=>a.name===n)).map(([n,p])=>`<button type="button" class="optchip" data-pick="${esc(n)}" data-price="${p}">${esc(n)} <b>${m(p)}</b></button>`).join('')}</div>`:''}
  ${T.addonForm?`<div class="seg" role="group" aria-label="Paying or free trial">${[[false,'Paying'],[true,'Free trial']].map(([v,l])=>`<button type="button" aria-pressed="${!!T.addonTrial===v}" ${act(v?'addonAsTrial':'addonAsPaying')}>${l}</button>`).join('')}</div><div class="row" style="gap:8px;align-items:flex-end"><div class="field grow"><label for="aName">${T.addonTrial?'Trial':'Add-on'}</label><input id="aName" placeholder="Or type your own" autocomplete="off"></div><div class="field" style="width:96px"><label for="aPrice">${T.addonTrial?'Then':'Price'}</label><input id="aPrice" placeholder="10.99" inputmode="decimal" autocomplete="off"></div></div>${T.addonTrial?`<div class="field"><label for="aEnds">Trial ends</label><input id="aEnds" type="date" value="${addDays(today(),7)}" min="${today()}"></div>`:''}<div class="row" style="gap:8px"><button class="btn ghost sm" ${act('toggleAddonForm')}>Cancel</button><button class="btn primary sm" ${act('saveAddon')}>Add it</button></div>`
   :`<div class="addpair one"><button class="addrow" ${act('toggleAddonForm')}><b>+</b> Add an add-on or free trial</button></div>`}
  ${ads.length?`<span class="t-sm" style="border-top:1.5px dashed var(--stone);padding-top:10px">${m(price)} a ${s.cadence==='yearly'?'year':'month'} in total.</span>`:''}</div>`;
  const meter=r?{barely:10,sometimes:40,constantly:95}[s.rating]:0;
  return `<div class="content"><button class="backlink subhead" ${T.addonForm?act('toggleAddonForm'):act('back','home')} aria-label="${T.addonForm?'Back to '+esc(s.name):'Back to Home'}">←&nbsp;<span class="logo-tile" style="background:${svcColor(s.name)};color:${svcInk(s.name)}" aria-hidden="true">${esc(letter(s.name))}</span><span>${esc(s.name)}</span></button>${s.plan||s.members?`<span class="t-cap c-plum" style="margin-top:-10px">${s.plan?esc(s.plan)+(s.was?` · was ${m(s.was.price)}`:''):''}${s.members?' · includes '+s.members.map(esc).join(', '):''}</span>`:''}
  ${r?`<div class="card thick" style="padding:22px 24px;gap:8px"><span class="t-cap c-dirt">COST PER USE · ${esc(s.name.toUpperCase())}</span><span class="t-dl">${s.uses?'':'about '}${m(cpu)} / use</span><span class="t-sm c-plum">${m(price)} a month${ads.length?' with add-ons':''}${s.uses?`, used ${uses} time${uses>1?'s':''}.`:' · estimate'}</span><label class="uses"><span>Times used this month</span><input id="usesIn" type="number" min="0" max="999" inputmode="numeric" value="${s.uses||''}" placeholder="${r.uses}"></label><div class="meter"><i style="width:${meter}%"></i></div><span class="t-cap c-dirt">Worth-it meter: ${meter<35?'low':meter<70?'meh':'high'}</span></div>`
  :''}
  ${ads.length||tAds.length||T.addonForm?addonCard:''}
  ${(()=>{const all=bestTips().filter(t=>t.subs.includes(s.name));if(all.length)return tipCard(all[0],all[0].subs.length>1)+(all.length>1?`<button class="linkbtn" style="align-self:flex-start" ${act('openInbox')}>${all.length-1} more way${all.length>2?'s':''} to save on ${esc(s.name)} →</button>`:'');
   const any=(DISCOUNTS[canon(s.name)]||[]).length;if(any&&!myWho().length)return `<button class="card dash hint" style="text-align:left;gap:4px" ${act('go','discounts')}><span class="t-strong">Student, teacher or military?</span><span class="t-cap c-plum">See if ${esc(s.name)} is cheaper for you.</span></button>`;return '';})()}
  ${s.charges?.length&&!T.addonForm?`<div class="card thick" style="gap:12px"><span class="t-cap c-dirt">CHARGES · LAST 6 MONTHS</span>${(()=>{const paidMonths=months.filter(x=>x[1]);T.sameCharge=paidMonths.length>1&&paidMonths.every(x=>Math.abs(x[1]-paidMonths[0][1])<.01);return T.sameCharge?`<span class="t-dp">${m(paidMonths[0][1])} every month.</span>`:'';})()}<div class="bars">${months.map(([mo,v,isNow],i)=>`<div><span class="b${isNow?' now':''}${v?'':' zero'}" style="height:${Math.max(6,v/mx*84)}px;animation-delay:${i*.07}s"></span><span class="t-cap c-plum">${mo}</span></div>`).join('')}</div></div>`:''}
  <div class="row" style="gap:8px;align-items:stretch"><div class="stat"><span class="t-cap c-plum">Paid in ${yr}</span><span class="t-title">${s.charges?.length?m(paid):'—'}</span></div><div class="stat"><span class="t-cap c-plum">Charges</span><span class="t-title">${s.charges?.length?count:'—'}</span></div><div class="stat"><span class="t-cap c-plum">Next charge</span><span class="t-title">${s.next?fmtDay(s.next):'—'}</span></div></div>
  ${ads.length||tAds.length||T.addonForm?'':`<div class="addpair one"><button class="addrow" ${act('toggleAddonForm')}><b>+</b> Add an add-on or free trial</button></div>`}
  <div class="grow"></div><div class="row" style="gap:8px"><button class="btn ghost" ${act('back','home')}>Keep it</button><button class="btn bury" ${act('buryOne',s.id)}>Bury it</button></div>
  <button class="linkbtn" ${act('notASub',s.id)}>This isn’t a subscription</button></div>`;},
  mount(el){el.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{$('#aName',el).value=b.dataset.pick;$('#aPrice',el).value=b.dataset.price;el.querySelectorAll('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',x===b));}));
   const u=$('#usesIn',el);if(u)u.addEventListener('change',()=>{const s=getSub(T.subId);if(!s)return;const n=parseInt(u.value,10);if(n>0)s.uses=n;else delete s.uses;save();rerender();});}},

/* ---------- check-in ---------- */
intro:{render:()=>{const done=S.checkins[monthKey()];if(done&&S.subs.length){const n=new Date();const next=new Date(n.getFullYear(),n.getMonth()+1,1);const left=daysBetween(today(),isoOf(next));const FULL=['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `<div class="content mid"><button class="backlink" style="align-self:flex-start" ${act('back',T.introBack||'home')}>←&nbsp; ${T.introBack?'Settings':'Home'}</button><div class="grow"></div>${plot('Sleepy',170,'bob')}<h2 class="t-l">Check-in done for ${FULL[n.getMonth()]}.</h2>
  <p class="t-body c-plum">Next one opens ${FULL[next.getMonth()]} 1.</p>
  <div class="grow"></div><button class="btn primary" ${act('go','verdict')}>See this month’s verdict</button></div>`;}
  return S.subs.length?`<div class="content mid"><button class="backlink" style="align-self:flex-start" ${act('back',T.introBack||'home')}>←&nbsp; ${T.introBack?'Settings':'Home'}</button><div class="grow"></div>
  <div class="bob">${plot('Content',190)}</div><h2 class="t-l">Time for your monthly check-in.</h2>
  <p class="t-body c-plum">How much did you use each?</p>
  <span class="t-cap c-plum" style="font-size:13px">${S.subs.length} subscription${S.subs.length>1?'s':''} · about ${Math.max(1,Math.round(S.subs.length*12/60))} minute${S.subs.length*12/60>1.5?'s':''}</span><div class="grow"></div>
  <button class="btn primary" ${act('startCheckin')}>Begin check-in</button><button class="btn ghost" ${act('remindTonight')}>Remind me tonight</button></div>`
  :`<div class="content mid"><button class="backlink" style="align-self:flex-start" ${act('back',T.introBack||'home')}>←&nbsp; ${T.introBack?'Settings':'Home'}</button><div class="grow"></div>${plot('Sleepy',150)}<h2 class="t-m">Nothing to check in on.</h2><p class="t-body c-plum">Add a subscription first.</p><div class="grow"></div></div>`;}},
swipe:{render:()=>`<div class="content" style="gap:14px">
  <div class="row"><button aria-label="Close check-in" ${act('back','home')} style="font-size:26px;font-weight:700;line-height:1;padding:4px">×</button><div class="progress"><i id="prog" style="width:${T.deckIndex/T.deck.length*100}%"></i></div><span class="t-cap" style="font-weight:700;font-size:13px" id="progTxt">${Math.min(T.deckIndex+1,T.deck.length)} of ${T.deck.length}</span></div>
  <div class="deck" id="deck"><div class="ghostcard g2"></div><div class="ghostcard g1"></div></div>
  <div class="hints"><span>← Barely touched it</span><span>Couldn’t live without it →</span></div>
  <span class="t-cap c-plum center">or tap</span>
  <div class="stack" style="gap:10px">${[['barely','Barely touched it','var(--pumpkin)'],['sometimes','Here and there','var(--candle)'],['constantly','Couldn’t live without it','var(--moss)']].map(([k,l,c])=>`<button class="ratechip" ${act('rate',k)}><i style="background:${c}"></i>${l}</button>`).join('')}</div>
  <button class="linkbtn undo" id="undoRate" ${act('undoRate')} ${T.deckIndex?'':'hidden'}>Undo last</button></div>`,
  mount(el){drawCard(el);}},
verdict:{render:()=>{const kept=T.keptNow||[];const worth=S.subs.filter(s=>s.rating==='constantly'),thin=S.subs.filter(s=>s.rating==='sometimes'),barely=S.subs.filter(s=>s.rating==='barely'),shall=barely.filter(s=>!kept.includes(s.id));const save=shall.reduce((a,s)=>a+yearlyCost(s),0);
  return `<div class="content"><div class="row between" style="align-items:flex-end"><h2 class="t-l">The verdict.</h2>${plot(shall.length?'Alarmed':'Resurrected',60)}</div>
  <div class="vlist stagger">
  <div class="vsec"><span class="vhead"><i class="bg-moss"></i>Worth it <b>${worth.length}</b></span><span class="t-cap c-plum">${worth.map(s=>esc(s.name)).join(' · ')||'None this month.'}</span></div>
  <div class="vsec"><span class="vhead"><i class="bg-candle"></i>On thin ice <b>${thin.length}</b></span><span class="t-cap c-plum">${thin.map(s=>`${esc(s.name)} ${m(withAddons(s))}/mo`).join(' · ')||'None this month.'}</span></div>
  <div class="vsec"><span class="vhead"><i class="bg-pumpkin"></i>Barely used <b>${barely.length}</b></span>${barely.length?barely.map(s=>{const k=kept.includes(s.id);return `<div class="row${k?' keptrow':''}" style="gap:12px"><span class="logo-tile sm dim">${esc(letter(s.name))}</span><span class="stack-s grow" style="gap:2px;min-width:0"><span class="t-strong">${esc(s.name)}</span><span class="t-cap c-plum">${k?'Kept for now':`${m(withAddons(s))}/mo${addonsOf(s).length?' with add-ons':''}`}</span></span>${k?`<button class="linkbtn" ${act('unkeep',s.id)}>Undo</button>`:''}</div>`;}).join(''):`<span class="t-cap c-plum">Nothing to bury.</span>`}</div>
  </div>
  ${(()=>{const {total}=tipsTotal();return total>0?`<button class="slimrow" ${act('openInbox')}><span>Cheaper plans</span><span class="row" style="gap:6px"><span class="chip bg-moss" style="font-weight:700">${m(total)}/yr</span>${chev}</span></button>`:'';})()}
  <div class="grow"></div>${shall.length?`<p class="t-body center c-plum">Burying ${shall.length===1?'it':shall.length===2?'both':'all '+shall.length} saves ${m(save)} a year.</p><button class="btn bury" ${act('buryAll')}>${shall.length===1?'Bury it':shall.length===2?'Bury both':'Bury all '+shall.length}</button>`:''}
  <button class="btn ghost" ${act('back','home')}>Done for now</button></div>`;}},

/* ---------- trial alert ---------- */
trial:{night:true,render:()=>{const t=getTrial(T.trialId);if(!t)return SCREENS.home.render();return `<div class="content mid"><button class="backlink c-bone" style="align-self:flex-start" ${act('back','home')}>←&nbsp; Home</button>
  <span class="t-cap c-blush">FREE TRIAL ENDING</span>${plot('Alarmed',170)}<span class="t-xl c-pumpkin" id="cd" style="font-variant-numeric:tabular-nums">--:--:--</span>
  <span class="t-body c-stone">until ${esc(tName(t))} charges you ${m(t.price)}/mo</span>
  <div class="card" style="background:var(--ink);border:0;width:100%"><span class="t-sm c-bone">${t.source==='bank'?`Plot found this trial in your bank on ${fmtDay(t.started)}.`:`You added this trial. It ends ${fmtDay(t.ends)}.`}</span></div>
  <div class="grow"></div><button class="btn bury" ${act('cancelTrial',t.id)}>Cancel the trial</button><button class="btn ghost" ${act('letCharge',t.id)}>Let it charge</button><button class="linkbtn c-stone" ${act('snooze',t.id)}>Remind me tomorrow</button></div>`;},
  mount(el){const t=getTrial(T.trialId);if(!t)return;const cd=$('#cd',el);const tick=()=>{const s=Math.max(0,Math.round((trialEnds(t)-Date.now())/1000));const h=Math.floor(s/3600),mi=Math.floor(s%3600/60),se=s%60;cd.textContent=`${h}:${pad(mi)}:${pad(se)}`;cd.style.fontSize=h>=100?'48px':'';};tick();const i=setInterval(tick,1000);return()=>clearInterval(i);}},

/* ---------- bury flow ---------- */
sheet:{night:true,render:()=>{const s=target();if(!s)return SCREENS.home.render();const ads=[...addonsOf(s),...(T.target?.kind==='trial'?[]:trialsIn(s))];const yearly=yearlyCost(s);
  const line=s.rating==='barely'?`${esc(s.name)} barely got used this month. Shall we?`:s.rating==='sometimes'?`${esc(s.name)} only gets used here and there. Shall we?`:`${esc(s.name)} costs ${m(s.price)} a ${s.cadence==='yearly'?'year':'month'}. Shall we?`;
  return `<div class="backdrop"></div><div class="content" style="padding:0;justify-content:flex-end"><div class="sheet"><div class="handle"></div>${plot('Sleepy',110)}<h2 class="t-m">${line}</h2><p class="t-sm c-plum">Saves ${m(yearly)} a year.${ads.length?` ${ads.map(a=>esc(a.name)).join(' and ')} go${ads.length>1?'':'es'} too.`:''}</p>
  <div class="card stack-s" style="width:100%;border-color:var(--stone);gap:8px"><span class="t-body">1&nbsp;&nbsp; We open ${esc(s.name)}’s cancel page</span><span class="t-body">2&nbsp;&nbsp; You hit cancel there</span><span class="t-body">3&nbsp;&nbsp; Plot buries it</span></div>
  <button class="btn bury" ${act('go','handoff')}>Bury it</button><button class="btn ghost" ${act('keepIt')}>Keep it (for now)</button></div></div>`;}},
handoff:{render:()=>{const s=target();if(!s)return SCREENS.home.render();const via=s.parent;const apple=!via&&CATALOG[s.name]?.apple;const direct=via?true:hasDirectCancel(s.name);const url=via?addonCancelUrl(via,s.name):cancelUrl(s.name);
  return `<div class="content mid"><div style="height:8px"></div>${plot('Content',140,'bob')}
  <h2 class="t-l">Off to ${esc(via||s.name)}’s ${via?'add-ons':'cancel'} page.</h2><p class="t-body c-plum">Come back when it’s done.</p>
  <div class="card" style="width:100%;gap:10px"><span class="t-cap c-dirt">WHAT TO EXPECT</span>${via?`<span class="t-body">1&nbsp;&nbsp; Log in to ${esc(via)}</span><span class="t-body">2&nbsp;&nbsp; Find ${esc(s.name)} in your add-ons or channels</span><span class="t-body">3&nbsp;&nbsp; Cancel it. ${esc(via)} itself stays.</span>`:apple?`<span class="t-body">1&nbsp;&nbsp; This opens your Apple subscriptions</span><span class="t-body">2&nbsp;&nbsp; Tap ${esc(s.name)} → Cancel subscription</span>`:`<span class="t-body">1&nbsp;&nbsp; Log in to ${esc(s.name)}</span><span class="t-body">2&nbsp;&nbsp; Account → Cancel subscription</span><span class="t-body">3&nbsp;&nbsp; Say no to the “stay” offer</span>`}${direct?'':`<span class="t-cap c-plum">Opens a search for the cancel steps.</span>`}</div>
  <div class="card" style="width:100%;background:var(--blush)"><span class="t-sm">${esc(s.name)} will offer you a discount. Plot says stay strong.</span></div>
  <div class="grow"></div>
  <a class="btn bury" href="${esc(url)}" target="_blank" rel="noopener noreferrer" ${act('leftForCancel')}>Open ${esc(via||s.name)} ↗</a>
  <button class="btn ${T.pendingReturn?'primary':'ghost'}" ${act(T.pendingReturn?'go':'neverMind','didwork')}>${T.pendingReturn?'I’m back':'Never mind'}</button>${T.pendingReturn?`<button class="linkbtn" ${act('neverMind')}>Never mind</button>`:''}</div>`;}},
didwork:{render:()=>{const s=target();if(!s)return SCREENS.home.render();return `<div class="content mid"><div class="grow"></div>${plot('Alarmed',170)}
  <h2 class="t-l">Did it work?</h2><p class="t-body c-plum">Did ${esc(s.name)} let you go?</p>
  <div class="grow"></div><button class="btn bury" ${act('confirmBury')}>Yes, it’s cancelled</button><button class="btn ghost" ${act('notYet')}>Not yet, remind me ${esc(dayWord(remindFor(T.target.kind,s)))}</button><button class="linkbtn" ${act('neverMind')}>I changed my mind</button></div>`;}},
reminder:{render:()=>{const s=target()||{name:'It'};const isTrial=T.target?.kind==='trial';const at=s.remindAt||remindFor(T.target?.kind,s);const w=dayWord(at);return `<div class="content mid"><div class="grow"></div>${plot('Sleepy',170)}
  <h2 class="t-l">Plot will check back ${esc(w)}.</h2><p class="t-body c-plum">${isTrial?`Charges ${m(s.price||0)} on ${fmtDay(s.ends)}.`:`It stays on your list until it’s gone.`}</p>
  <div class="card dash" style="width:100%"><span class="t-sm">${isTrial?`Free until ${fmtDay(s.ends)}.`:`${esc(s.name)} still costs ${m(s.price||0)} a month.`}</span></div>
  <div class="grow"></div><button class="btn primary" ${act('back','home')}>Back to Home</button></div>`;}},
rip:{night:true,render:()=>{const g=T.buried;if(!g)return SCREENS.graveyard.render();const next=T.queue.length?getSub(T.queue[0]):null;const yearly=T.buriedYearly||(g.cadence==='yearly'?g.price:g.price*12);
  const fx=fxFor(g.name);
  return `<div class="content mid"><div style="height:10px"></div><div class="ripstage">${tomb(g,1.1,'rising',false)}<span class="dropper" style="background:${svcColor(g.name)};color:${svcInk(g.name)}">${esc(letter(g.name))}</span><span class="bats" aria-hidden="true">${BATS.map((b,k)=>`<span class="bat" style="--bx:${b.x}px;--by:${b.y}px;--bd:${b.d}s;--bs:${b.s}">${bat(g.name,b.lead)}</span>`).join('')}</span><div class="fxhost" id="fxRip"></div></div><div class="dustwrap" id="dust"></div><span class="chip bg-moss" style="font-size:16px;padding:4px 12px;margin-top:-4px;animation:pop .45s cubic-bezier(.3,1.6,.5,1) 1.75s both">+${m(yearly)} a year</span>
  <h2 class="t-l c-bone">Rest in peace, ${esc(g.name)}.</h2><p class="t-dp c-blush quip">${esc(fx.bury)}</p><p class="t-sm c-stone">${g.trial?`Never charged. ${m(g.price)}/mo saved.`:g.nextDue?`The next charge was due ${fmtDay(g.nextDue)}. Plot will count it as saved.`:`Plot starts counting what you save.`}</p>
  <div class="card" style="width:100%;background:var(--ink);border:0;gap:2px"><span class="t-cap c-blush">NOW SAVING</span><span class="t-l c-moss">+${m(fromNowMonthly())}/mo</span></div>
  <div class="grow"></div>${next?`<button class="btn bury" ${act('nextBury')}>Next: bury ${esc(next.name)}</button>`:''}<button class="btn light" ${act('tab','graveyard')}>See the Graveyard</button><button class="btn ghost" ${act('back','home')}>Back to Home</button></div>`;},
  mount(el){const d=$('#dust',el);const t=setTimeout(()=>{for(let i=0;i<10;i++){const p=document.createElement('i');p.className='dust';const a=Math.PI*(i/9);p.style.left=`calc(50% + ${Math.cos(a)*30-5}px)`;p.style.top='-30px';p.style.setProperty('--dx',`${Math.cos(a)*90}px`);p.style.setProperty('--dy',`${-Math.sin(a)*40-10}px`);d.appendChild(p);}},motionOK()?750:0);
   const t2=burstFx($('#fxRip',el),T.buried?.name,{delay:1350});return()=>{clearTimeout(t);clearTimeout(t2);};}},

/* ---------- graveyard ---------- */
graveyard:{night:true,tab:'graveyard',render:()=>{let g=topGraves();if(T.graveFilter==='saved')g.sort((a,b)=>savedWithKids(b)-savedWithKids(a));else g.sort((a,b)=>b.buriedAt.localeCompare(a.buriedAt));
  const view=T.gView||'stones',buried=topGraves().filter(x=>x.source!=='bank').length,mo=fromNowMonthly();
  return `<div class="content tabs"><div class="night-fx" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i class="firefly" style="left:${8+i*13}%;top:${12+((i*37)%60)}%;animation-delay:${-i*1.3}s,${-i*.7}s"></i>`).join('')}<i class="fog a"></i><i class="fog b"></i>${MOONSKY}<span class="flyby">${bat('',false)}</span></div>
  <div class="ghead"><h1 class="t-l c-bone">The Graveyard</h1>
  <div class="gtabs" role="tablist" aria-label="Graveyard">${[['stones','Tombstones'],['log','Log']].map(([k,l])=>`<button role="tab" aria-selected="${view===k}" ${act('gView',k)}>${l}</button>`).join('')}</div></div>
  <div class="gstat"><span><span class="gnum" id="gTotal">${m(appGraveTotal())}</span><span class="glab">saved</span></span><span class="gside">${mo?`<b>+${m(mo)}/mo</b>`:''}<span>${buried} buried</span></span></div>
  ${view==='log'?logBody():g.length?`<div class="row between" style="gap:8px;align-items:center"><button class="gsort" ${act('graveFilter',T.graveFilter==='saved'?'recent':'saved')} aria-label="Sort by ${T.graveFilter==='saved'?'newest':'most saved'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M8 19l-3-3M8 19l3-3M16 19V5M16 5l-3 3M16 5l3 3" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>${T.graveFilter==='saved'?'Most saved':'Newest'}</button>
   <div class="viewsw" role="group" aria-label="View">${[['stones','Stones',EV_ICON.buried],['list','List','<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>']].map(([k,l,ic])=>`<button aria-pressed="${(S.prefs.graveView||'stones')===k}" aria-label="${l}" ${act('graveView',k)}>${ic}</button>`).join('')}</div></div>
  ${(S.prefs.graveView||'stones')==='list'?`<div class="stack" style="gap:8px">${capped(g,'graves-list',12,x=>`<button class="graverow" ${act('openTomb',x.id)}><span class="ev-ic ev-buried">${EV_ICON.buried}</span><span class="stack-s grow" style="gap:1px;min-width:0;text-align:left"><span class="t-strong">${esc(x.name)}</span><span class="t-cap c-stone">${esc(tombDates(x))}</span></span><span class="chip ${graveChip(x).c}">${esc(graveChip(x).t)}</span></button>`,'tombstones')}</div>`
   :`<div class="graves stagger">${capped(g,'graves',6,x=>`<button ${act('openTomb',x.id)} aria-label="Open ${esc(x.name)}">${tomb(x,.8)}</button>`,'tombstones')}</div>`}${ironFence('Rest in peace.')}`
  :`<div class="stack" style="align-items:center;text-align:center;padding-top:20px">${plot('Sleepy',120,'bob')}<span class="t-m c-bone">Nothing buried yet.</span></div>${ironFence('')}`}</div>${tabbar('graveyard')}`;},
  mount(el){countUp($('#gTotal',el),0,appGraveTotal(),900);}},
tomb:{night:true,render:()=>{const g=S.graves.find(x=>x.id===T.tombId);if(!g)return SCREENS.graveyard.render();const b=S.bounces[g.name];
  return `<div class="content"><button class="backlink c-bone" ${act('tab','graveyard')}>←&nbsp; Graveyard</button>
  <div style="display:flex;justify-content:center"><div class="peekstage">${tomb(g,1.2,'',false)}<span class="peekwell" aria-hidden="true"><span class="peekhand">${HAND}</span></span></div></div>
  <p class="epitaph">Here lies ${esc(g.name)}${g.via?`, once of ${esc(g.via)}`:''}${graveKids(g).length?`, along with ${graveKids(g).map(k=>esc(k.name)).join(' and ')}`:''}. ${esc(fxFor(g.name).bury)}</p>
  <div class="row" style="gap:8px;align-items:stretch"><div class="stat"><span class="t-cap c-stone">${g.source==='bank'?'Cancelled':'Saved so far'}</span><span class="t-m c-moss">${g.source==='bank'?'Before Plot':m(savedWithKids(g))}</span></div><div class="stat"><span class="t-cap c-stone">Resting for</span><span class="t-m c-bone">${Math.max(0,daysBetween(g.buriedAt.slice(0,10),today()))} days</span></div></div>
  <div class="card dash" style="border-color:var(--stone);background:transparent"><span class="t-title c-bone">Comebacks</span><span class="t-cap c-stone" style="font-size:13px">${b&&b.res?`Buried ${b.buried}× · Resurrected ${b.res}×`:'Buried once. Never came back.'}</span>${b&&b.res?``:''}</div>
  <div class="grow"></div><button class="btn res" ${act('resurrect',g.id)}>Resurrect</button><span class="t-cap c-stone center">${g.source==='bank'?'Cancelled before Plot. Not in your savings.':'It will stop counting as saved.'}</span><button class="btn ghost" ${act('tab','graveyard')}>Leave it in peace</button></div>`;}},
rehandoff:{render:()=>{const g=S.graves.find(x=>x.id===T.reviveId);if(!g)return SCREENS.graveyard.render();
  return `<div class="content mid"><div style="height:8px"></div>${plot('Content',140,'bob')}
  <h2 class="t-l">Off to ${esc(g.name)} to sign back up.</h2><p class="t-body c-plum">Come back when it’s done. Plot will put it back on your list.</p>
  <div class="card" style="width:100%;gap:10px"><span class="t-cap c-dirt">WHAT TO EXPECT</span><span class="t-body">1&nbsp;&nbsp; Log in to ${esc(g.name)}</span><span class="t-body">2&nbsp;&nbsp; Pick a plan and sign up again</span><span class="t-body">3&nbsp;&nbsp; Come back here</span></div>
  <div class="grow"></div>
  <a class="btn res" href="${esc(homeUrl(g.name))}" target="_blank" rel="noopener noreferrer" ${act('leftForResub')}>Open ${esc(g.name)} ↗</a>
  <button class="btn ${T.pendingReturn?'primary':'ghost'}" ${act(T.pendingReturn?'go':'resubNever',T.pendingReturn?'didres':'')}>${T.pendingReturn?'I’m back':'Never mind'}</button>${T.pendingReturn?`<button class="linkbtn" ${act('resubNever')}>Never mind</button>`:''}</div>`;}},
didres:{render:()=>{const g=S.graves.find(x=>x.id===T.reviveId);if(!g)return SCREENS.graveyard.render();return `<div class="content mid"><div class="grow"></div>${plot('Alarmed',170)}
  <h2 class="t-l">Did it work?</h2><p class="t-body c-plum">Are you signed back up to ${esc(g.name)}?</p>
  <div class="grow"></div><button class="btn res" ${act('confirmResurrect')}>Yes, I’m signed up</button><button class="btn ghost" ${act('resubNotYet')}>Not yet</button><button class="linkbtn" ${act('resubNever')}>I changed my mind</button></div>`;}},
back:{render:()=>{const g=T.revived;if(!g)return SCREENS.home.render();const b=bounce(g.name);
const fx=fxFor(g.name);
  return `<div class="content mid"><div class="grow"></div><div class="climb" aria-hidden="true">
   <div class="climb-stone"><span>R.I.P.</span></div>
   <div class="climb-well"><div class="climber"><div class="zsway">${zombie(g.name)}</div></div></div>
   <div class="climb-dirt"></div><div class="fxhost" id="fxBack"></div><div class="fxhost low" id="dirtBack"></div></div>
  <h2 class="t-l">${esc(g.name)} is back.</h2><p class="t-dp c-dirt quip">${esc(fx.back)}</p><p class="t-body c-plum">Comeback #${b.res}. It’s on your list again and no longer counts as saved.</p>
  <div class="grow"></div><button class="btn primary" ${act('back','home')}>See it on your list</button></div>`;},
  mount(el){const n=T.revived?.name;const a=dirtFx($('#dirtBack',el),{delay:350,n:8,spread:70}),b=dirtFx($('#dirtBack',el),{delay:1000,n:14}),c=burstFx($('#fxBack',el),n,{delay:1500});return()=>{clearTimeout(a);clearTimeout(b);clearTimeout(c);};}},
log:{night:true,render:()=>{T.gView='log';return SCREENS.graveyard.render();},mount:el=>SCREENS.graveyard.mount?.(el)}
};

/* =========================================================================
   Check-in deck
   ========================================================================= */
let scaleNow=1;
function drawCard(el){const deck=$('#deck',el);if(!deck)return;deck.querySelectorAll('.swcard').forEach(c=>c.remove());const s=getSub(T.deck[T.deckIndex]);if(!s)return;
 const c=document.createElement('div');c.className='swcard in';c.setAttribute('aria-label',`${s.name}: how much did you use it?`);
 c.innerHTML=`<span class="stamp l">BARELY</span><span class="stamp r">KEEPER</span><span class="stamp u">HERE &amp; THERE</span><span class="logo-tile">${esc(letter(s.name))}</span><span class="t-m">${esc(s.name)}</span><span class="t-body c-plum">${m(s.cadence==='yearly'?s.price:withAddons(s))} ${s.cadence==='yearly'?'a year':'this month'}${addonsOf(s).length?' with add-ons':''}</span><hr><span class="t-title" style="font-size:18px">How much did you use it?</span><div class="said"><span class="t-dp c-plum">${s.rating?`Last time you said: “${RATE[s.rating].said}”`:'First check-in for this one.'}</span></div>`;
 deck.appendChild(c);
 let sx,sy,dx=0,dy=0,drag=false;const st=c.querySelectorAll('.stamp');
 const paint=()=>{c.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/18}deg)`;st[0].style.opacity=Math.max(0,-dx/90);st[1].style.opacity=Math.max(0,dx/90);};
 c.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sy=e.clientY;c.classList.remove('settle','in');c.setPointerCapture(e.pointerId);});
 c.addEventListener('pointermove',e=>{if(!drag)return;dx=(e.clientX-sx)/scaleNow;dy=(e.clientY-sy)/scaleNow*.2;paint();});
 // Left = barely, right = couldn't live without it (same words as the buttons). "Here and there" is a tap.
 const end=()=>{if(!drag)return;drag=false;if(dx<-90)rate('barely');else if(dx>90)rate('constantly');else{c.classList.add('settle');dx=0;dy=0;paint();}};
 c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
}
let rateLock=false;
function rate(k){if(rateLock)return;const el=cur.el;const c=$('.swcard',el);if(!c)return;rateLock=true;const s=getSub(T.deck[T.deckIndex]);if(s){(T.rateUndo||=[]).push({id:s.id,rating:s.rating||null,ratedAt:s.ratedAt||null});s.rating=k;s.ratedAt=today();save();}
 c.style.transition='transform .42s cubic-bezier(.4,0,.6,1)';c.style.transform={barely:'translate(-460px,40px) rotate(-26deg)',constantly:'translate(460px,40px) rotate(26deg)',sometimes:'translate(0,-640px) rotate(-4deg)'}[k];
 c.querySelector({barely:'.stamp.l',constantly:'.stamp.r',sometimes:'.stamp.u'}[k]).style.opacity=1;
 el.querySelectorAll('.ratechip').forEach(b=>b.classList.toggle('on',b.dataset.arg===k));
 setTimeout(()=>{T.deckIndex++;rateLock=false;el.querySelectorAll('.ratechip').forEach(b=>b.classList.remove('on'));
  const p=$('#prog',el),pt=$('#progTxt',el);if(p)p.style.width=(T.deckIndex/T.deck.length*100)+'%';
  if(T.deckIndex>=T.deck.length){S.checkins[monthKey()]=today();const rated=T.deck.map(getSub).filter(Boolean);S.log.unshift({at:new Date().toISOString(),type:'checkin',name:'Check-in',rated:rated.length,barely:rated.filter(x=>x.rating==='barely').length});T.rateUndo=[];T.keptNow=[];save();go('verdict','zoom');}
  else{if(pt)pt.textContent=`${T.deckIndex+1} of ${T.deck.length}`;const u=$('#undoRate',el);if(u)u.hidden=false;drawCard(el);}},420);
}

/* =========================================================================
   Actions
   ========================================================================= */
function startBury(ids){T.fromVerdict=cur.id==='verdict';T.queue=ids.slice(1);T.target={kind:'sub',id:ids[0]};T.pendingReturn=false;go('sheet');}
function doBury(){const s=target();if(!s)return;const isTrial=T.target.kind==='trial';
 if(isTrial)S.trials=S.trials.filter(x=>x.id!==s.id);else S.subs=S.subs.filter(x=>x.id!==s.id);
 const g={id:uid(),name:s.name,...(s.parent?{via:s.parent}:{}),...(isTrial?{trial:true}:{}),price:s.price,cadence:s.cadence||'monthly',from:s.first||s.started||today(),lastCharge:isTrial?addDays(s.ends,-30):(s.last||today()),buriedAt:new Date().toISOString(),source:'app',nextDue:isTrial?s.ends:(s.next||null)};
 const kids=[...addonsOf(s).map(a=>({...addonGrave(a,s.name),with:g.id})),...(isTrial?[]:trialsIn(s)).map(t=>({...addonGrave({...t,first:t.started,last:addDays(t.ends,-30),next:t.ends},s.name),trial:true,with:g.id}))];
 if(!isTrial)S.trials=S.trials.filter(t=>t.parent!==s.name);
 S.graves.unshift(...kids);
 T.buriedYearly=isTrial?(s.price*12):yearlyCost(s);
 S.graves.unshift(g);T.buried=g;logEvent('buried',s.name);if(isTrial)S.log[0].trial=true;if(kids.length)S.log[0].with=kids.map(k=>k.name);bounce(s.name).buried++;save();}
function addonGrave(a,parent){return {id:uid(),name:a.name,via:parent,price:a.price,cadence:a.cadence||'monthly',from:a.first||today(),lastCharge:a.last||today(),buriedAt:new Date().toISOString(),source:'app',nextDue:a.next||null};}
const ACT={
 go(arg){go(arg);},
 back(arg){go(arg||'home','back');},
 tab(k){if(k==='log'){T.gView='log';k='graveyard';}else if(k==='graveyard')T.gView='stones';go({home:'home',checkin:'intro',graveyard:'graveyard',settings:'settings'}[k],'tab');},
 gView(k){T.gView=k;rerender();},
 method(k){T.method=k;rerender();},
 connectBank(_,btn){connectBank(btn);},
 useDemoBank(){S.bank={name:'Plot Demo Bank',mask:'4242',demo:true,connectedAt:new Date().toISOString()};S.scan=null;T.scanError=null;T.scanMsg='Connecting to Plot Demo Bank…';save();go('found');scan().catch(e=>{T.scanError=e.message;rerender();});},
 togglePlaidKeys(){T.showPlaid=!T.showPlaid;rerender();if(T.showPlaid)setTimeout(()=>$('#pId',cur.el)?.focus({preventScroll:false}),50);},
 async savePlaidKeys(_,btn){const el=cur.el;const client_id=$('#pId',el).value,secret=$('#pSecret',el).value;if(!client_id||!secret){toast('Paste both keys first.');return;}
  const lab=btn.querySelector('.set-label > span')||btn;btn.disabled=true;lab.textContent='Checking with Plaid…';
  try{const r=await fetch('/dev/setup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({client_id,secret})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Couldn’t save the keys.');
   toast('Plaid accepted the keys.');connectBank(null,true);}
  catch(e){toast(e.message);btn.disabled=false;lab.textContent='Save and connect';}},
 async rescan(){T.scanError=null;S.scan=null;rerender();try{await scan();}catch(e){T.scanError=e.message;rerender();}},
 async rescanFromSettings(_,btn){btn.disabled=true;btn.textContent='Scanning…';try{await scan();const before=S.subs.length;applyScan();toast(S.subs.length>before?`Plot found ${S.subs.length-before} new.`:'Nothing new. Plot checked twice.');}catch(e){toast(e.message);}rerender();},
 disconnect(){S.bank=null;S.scan=null;save();toast('Demo bank disconnected. Your list stays.');rerender();},
 erase(){if(!T.eraseArmed){T.eraseArmed=true;rerender();setTimeout(()=>{T.eraseArmed=false;},4000);return;}try{localStorage.removeItem(KEY);}catch{}S=blank();T.eraseArmed=false;T.lastTotal=undefined;applyPrefs();go('welcome','fade');},
 toggleFound(name,b){S.removed[name]=!S.removed[name];save();b.classList.toggle('off',!!S.removed[name]);b.setAttribute('aria-pressed',!S.removed[name]);const x=S.scan.subscriptions.find(y=>y.name===name);b.querySelector('.chip').textContent=S.removed[name]?'Removed':`${x.charges.length} charges · ${x.cadence}`;},
 acceptScan(){applyScan();go(S.onboarded?'home':'trials');},
 saveManual(again){const el=cur.el;const name=$('#fName',el).value.trim();const price=parseFloat($('#fPrice',el).value.replace(/[^0-9.]/g,''));
  if(!name){toast('Give it a name first.');$('#fName',el).focus();return;}if(!(price>0)){toast('Add the price, like 15.99.');$('#fPrice',el).focus();return;}
  const cadence=$('[data-cycle][aria-pressed="true"]',el).dataset.cycle;
  if($('#fTrial',el).getAttribute('aria-checked')==='true'){S.trials.push({id:uid(),name,price,ends:$('#fNext',el).value||addDays(today(),7),warn:'48',started:today(),source:'manual'});save();toast(`Plot will remind you before the ${name} trial charges.`);if(again==='again')rerender();else go(S.onboarded?'home':'trials');return;}
  const addons=[...el.querySelectorAll('#hAdd .optchip[aria-pressed="true"]')].map(b=>({id:uid(),name:b.dataset.name,price:+b.dataset.price,cadence:'monthly',first:today(),charges:[],source:'manual'}));
  const plan=$('[data-plan][aria-pressed="true"]',el)?.dataset.plan;const shown=T.prefill?.alt||name;
  S.subs.push({id:uid(),name:canon(name),...(plan&&T.prefill.plans.length>1?{plan}:{}),price,cadence,next:$('#fNext',el).value||null,last:null,first:today(),charges:[],addons,source:'manual',rating:null});save();
  T.prefill=null;T.customName='';
  if(again==='again'){toast(`Saved ${shown}. Add another.`);T.q='';go('search','back');}else{toast(`Saved ${shown}.`);go(S.onboarded?'home':'trials');}},
 removeTrial(id){S.trials=S.trials.filter(t=>t.id!==id);save();rerender();},
 saveTrial(){const el=cur.el;const name=$('#tName',el).value.trim();const ends=$('#tEnds',el).value;const price=parseFloat($('#tPrice',el).value.replace(/[^0-9.]/g,''));
  if(!name){toast('Which service is the trial for?');$('#tName',el).focus();return;}if(!ends){toast('Pick the day the trial ends.');return;}
  S.trials.push({id:uid(),name,price:price>0?price:9.99,ends,warn:$('[data-warn][aria-pressed="true"]',el).dataset.warn,started:today(),source:'manual'});save();toast(`Added ${name}.`);go(S.onboarded?'home':'trials','back');},
 finishOnboard(){S.onboarded=true;save();go('home','fade');},
 skipToHome(){const saved=savedAccount();
  if(saved){S=saved;try{localStorage.removeItem(ACCOUNT_KEY);}catch{}S.onboarded=true;save();applyPrefs();T.lastTotal=undefined;toast(`Welcome back${S.profile.name?', '+S.profile.name:''}.`);go('home','fade');return;}
  S.onboarded=true;save();go('home','fade');},
 logout(){if(!T.logoutArmed){T.logoutArmed=true;rerender();setTimeout(()=>{T.logoutArmed=false;},4000);return;}
  T.logoutArmed=false;try{localStorage.setItem(ACCOUNT_KEY,JSON.stringify(S));localStorage.removeItem(KEY);}catch{}
  S=blank();T.lastTotal=undefined;applyPrefs();go('welcome','fade');toast('Logged out.');},
 markTrial(id){const s=getSub(id);if(!s)return;S.subs=S.subs.filter(x=>x.id!==id);if(s.wasTrial){S.trials.push(s.wasTrial);T.justGhost=s.wasTrial.id;save();toast(`${s.name} is a ghost again.`);rerender();return;}const t={id:s.id,name:s.name,price:s.price,ends:s.next||addDays(today(),7),warn:'48',started:today(),source:s.source,fromSub:s};S.trials.push(t);T.justGhost=t.id;save();toast(`${s.name} is a ghost now.`);rerender();},
 unmarkTrial(id){const t=getTrial(id);if(!t)return;if(!t.fromSub){S.trials=S.trials.filter(x=>x.id!==id);const sub={id:t.id,name:t.name,price:t.price,cadence:'monthly',next:t.ends,last:null,first:t.started||today(),charges:[],source:t.source||'manual',rating:null,wasTrial:t};S.subs.push(sub);T.justGhost=sub.id;save();toast(`${t.name} is a paying subscription now.`);rerender();return;}S.trials=S.trials.filter(x=>x.id!==id);S.subs.push(t.fromSub);T.justGhost=t.fromSub.id;save();toast(`${t.name} is back to paying.`);rerender();},
 startCheckin(){if(S.checkins[monthKey()]){toast('You already checked in this month.');go('intro','fade');return;}T.deck=S.subs.map(s=>s.id);T.deckIndex=0;go('swipe');},
 saveName(){const v=($('#nm',cur.el)?.value||'').trim();S.profile.name=v;save();if(!S.onboarded){go('add');return;}toast(v?`Plot will call you ${v}.`:'Name cleared.');go('settings','back');},
 async togglePref(k,btn){const on=!S.prefs[k];
  if(on&&(k==='checkinNudge'||k==='trialAlerts'||k==='dealAlerts')){if(!('Notification' in window)){toast('On iPhone, add Plot to your Home Screen first.');return;}const p=await Notification.requestPermission().catch(()=>'denied');if(p!=='granted'){toast('Notifications are off in your phone’s settings.');return;}}
  S.prefs[k]=on;save();applyPrefs();if(k==='dealAlerts'&&on)notifyDeals();btn.setAttribute('aria-checked',on);btn.querySelector('.toggle').setAttribute('aria-checked',on);},
 cycleWarn(){S.prefs.trialWarn=S.prefs.trialWarn==='week'?'48':'week';S.trials.forEach(t=>t.warn=S.prefs.trialWarn);save();rerender();},
 cycleSort(){S.prefs.sort=S.prefs.sort==='price'?'least':'price';save();rerender();},
 exportData(){const blob=new Blob([JSON.stringify({exported:new Date().toISOString(),...S,bank:S.bank?{name:S.bank.name,mask:S.bank.mask,demo:!!S.bank.demo}:null},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`subscription-graveyard-${today()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);toast('Saved your data as a file.');},
 reopenCheckin(){delete S.checkins[monthKey()];save();T.introBack='settings';toast('This month’s check-in is open again.');go('intro','fade');},
 rate(k){rate(k);},
 remindTonight(){toast('Plot will ask again tonight.');go('home','back');},
 startSwitch(id){const t=allTips().find(x=>x.id===id);if(!t||!t.sw)return;T.sw=t;T.pendingReturn=false;T.swReturn=cur.id==='discounts'?'discounts':cur.id==='deals'?'deals':cur.id==='sub'?'sub':cur.id==='savings'?'savings':'home';go('switchto');},
 leftForSwitch(){T.pendingReturn=true;rememberReturn();setTimeout(()=>{if(cur.id==='switchto')rerender();},400);},
 confirmSwitch(){const v=parseFloat(($('#swPrice',cur.el)?.value||'').replace(/[^0-9.]/g,''));if(!(v>=0)||isNaN(v)){toast('Add the new price, like 6.99.');return;}
  const r=applySwitch(T.sw,v);if(!r)return;T.pendingReturn=false;T.swDone={...r,next:T.sw.sw.thenBury&&getSub(T.sw.sw.thenBury)?T.sw.sw.thenBury:null};T.flash=r.target.id;T.subId=r.target.id;go('switched','zoom');},
 switchLater(){const s=getSub(T.sw?.sw.subId);if(s){s.switchRemind={at:addDays(today(),3),tip:T.sw.id};save();}T.pendingReturn=false;toast('Plot will ask again in 3 days.');ACT.switchBack();},
 switchNever(){T.pendingReturn=false;toast('Nothing was changed.');ACT.switchBack();},
 switchBack(){const r=T.swReturn||'home';T.sw=null;go(r==='sub'&&!getSub(T.subId)?'home':r,'back');},
 checkSwitch(id){const s=getSub(id);if(!s||!s.switchRemind)return;const t=allTips().find(x=>x.id===s.switchRemind.tip);delete s.switchRemind;save();if(!t){toast('That deal isn’t available anymore.');rerender();return;}T.sw=t;T.swReturn='home';T.pendingReturn=true;go('switchto');},
 notASub(id){const s=getSub(id);if(!s)return;S.subs=S.subs.filter(x=>x.id!==id);S.removed[s.name]=true;save();toast(`Removed ${s.name}. Plot won’t add it again.`);go('home','back');},
 openSearch(){T.q='';T.prefill=null;T.customName='';go('search');},
 pickSvc(name){const v=SVC_LIST.find(x=>x.name===name);if(!v)return;T.prefill=v;T.customName='';go('byhand');},
 pickCustom(q){T.prefill=null;T.customName=q.replace(/\b\w/g,c=>c.toUpperCase());go('byhand');},
 toggleSec(k){const c={...(S.prefs.collapse||{})};c[k]=!c[k];S.prefs.collapse=c;save();rerender();},
 showMore(k){T.showAll={...(T.showAll||{}),[k]:!T.showAll?.[k]};rerender();},
 graveView(v){S.prefs.graveView=v;save();rerender();},
 toggleMonth(k){const o={...(T.logOpen||{})};o[k]=!monthOpen(k);T.logOpen=o;rerender();},
 toggleWho(k){const w=new Set(myWho());w.has(k)?w.delete(k):w.add(k);S.profile.discounts=[...w];save();rerender();},
 openSub(id){T.subId=id;T.addonForm=false;T.addonArmed=null;go('sub');},
 openTrialForm(){T.addonForm=true;T.addonTrial=true;rerender();setTimeout(()=>$('#aName',cur.el)?.focus({preventScroll:true}),50);},
 addonAsTrial(){T.addonTrial=true;rerender();},
 addonAsPaying(){T.addonTrial=false;rerender();},
 toggleAddonForm(){T.addonForm=!T.addonForm;T.addonTrial=false;rerender();if(T.addonForm)setTimeout(()=>$('#aName',cur.el)?.focus({preventScroll:true}),50);},
 saveAddon(){const s=getSub(T.subId);if(!s)return;const el=cur.el;const name=$('#aName',el).value.trim();const price=parseFloat($('#aPrice',el).value.replace(/[^0-9.]/g,''));
  if(!name){toast(T.addonTrial?'Name the trial, like MGM+.':'Name the add-on, like Starz.');$('#aName',el).focus();return;}if(!(price>0)){toast('Add the price, like 10.99.');$('#aPrice',el).focus();return;}
  if(T.addonTrial){const ends=$('#aEnds',el)?.value||addDays(today(),7);S.trials.push({id:uid(),name,parent:s.name,price,ends,warn:S.prefs.trialWarn||'48',started:today(),source:'manual'});T.addonForm=false;T.addonTrial=false;save();toast(`Plot will remind you before the ${name} trial charges.`);rerender();return;}
  (s.addons||=[]).push({id:uid(),name,price,cadence:s.cadence||'monthly',first:today(),charges:[],source:'manual'});T.addonForm=false;save();toast(`Added ${name} to ${s.name}.`);rerender();},
 armAddon(id){T.addonArmed=id||null;rerender();},
 buryAddon(id){const s=getSub(T.subId);const a=addonsOf(s||{}).find(x=>x.id===id);if(!a)return;s.addons=s.addons.filter(x=>x!==a);S.graves.unshift(addonGrave(a,s.name));logEvent('buried',a.name);bounce(a.name).buried++;T.addonArmed=null;save();toast(`${a.name} is buried. ${s.name} stays.`);rerender();},
 buryOne(id){startBury([id]);},
 buryAll(){const kept=T.keptNow||[];startBury(S.subs.filter(s=>s.rating==='barely'&&!kept.includes(s.id)).map(s=>s.id));},
 keepIt(){const id=T.target?.id;T.queue=[];if(T.fromVerdict){T.fromVerdict=false;if(id)(T.keptNow||=[]).push(id);toast('Kept for now.');go('verdict','back');return;}toast('Kept. Plot will ask again next month.');go('home','fade');},
 unkeep(id){T.keptNow=(T.keptNow||[]).filter(x=>x!==id);rerender();},
 undoRate(){if(rateLock)return;const u=(T.rateUndo||[]).pop();if(!u)return;const s=getSub(u.id);if(s){s.rating=u.rating;s.ratedAt=u.ratedAt;if(!u.rating)delete s.rating;save();}T.deckIndex=Math.max(0,T.deckIndex-1);const el=cur.el;const p=$('#prog',el),pt=$('#progTxt',el);if(p)p.style.width=(T.deckIndex/T.deck.length*100)+'%';if(pt)pt.textContent=`${T.deckIndex+1} of ${T.deck.length}`;const b=$('#undoRate',el);if(b)b.hidden=!T.rateUndo.length;drawCard(el);toast('Undone. Rate it again.');},
 leftForCancel(){T.pendingReturn=true;rememberReturn();setTimeout(()=>{if(cur.id==='handoff')rerender();},400);},
 neverMind(){T.queue=[];T.pendingReturn=false;toast('Nothing was cancelled.');if(T.fromVerdict){T.fromVerdict=false;go('verdict','back');return;}go('home','fade');},
 confirmBury(){doBury();T.pendingReturn=false;go('rip','zoom');},
 notYet(){const s=target();if(s){s.remindAt=remindFor(T.target.kind,s);save();}T.pendingReturn=false;go('reminder');},
 checkReminder(id){const t=getTrial(id);const s=t||getSub(id);if(!s)return;delete s.remindAt;save();T.target={kind:t?'trial':'sub',id};T.queue=[];go('didwork');},
 nextBury(){const id=T.queue.shift();T.target={kind:'sub',id};T.pendingReturn=false;go('sheet');},
 openTrial(id){T.trialId=id;go('trial','zoom');},
 openInbox(){S.seenDeals=[...new Set([...(S.seenDeals||[]),...bestTips().map(t=>t.id)])];save();go('inbox');},
 toggleGhost(id){const t=getTrial(id);if(!t)return;t.ghost=!t.ghost;T.justGhost=t.ghost?id:null;save();rerender();},
 // Leaving the onboarding list: trials you didn't ghost are kept, so they become paying (inside their parent if they're an add-on).
 finishTrials(){for(const t of S.trials.filter(x=>!x.ghost)){S.trials=S.trials.filter(x=>x!==t);const par=t.parent&&S.subs.find(x=>x.name===t.parent);
   if(par)(par.addons||=[]).push({id:uid(),name:t.name,price:t.price,cadence:'monthly',next:t.ends,first:t.started||today(),charges:[],source:'trial'});
   else S.subs.push({id:uid(),name:t.name,price:t.price,cadence:'monthly',next:t.ends,last:null,first:t.started||today(),charges:[],source:'trial',rating:null});}
  save();go('discounts');},
 cancelTrial(id){T.queue=[];T.target={kind:'trial',id};T.pendingReturn=false;go('handoff');},
 letCharge(id){const t=getTrial(id);if(!t)return;S.trials=S.trials.filter(x=>x.id!==id);
  const par=t.parent&&S.subs.find(x=>x.name===t.parent);if(par){(par.addons||=[]).push({id:uid(),name:t.name,price:t.price,cadence:'monthly',next:t.ends,first:t.started||today(),charges:[],source:'trial'});save();T.flash=par.id;toast(`${t.name} joins ${par.name} at ${m(t.price)}/mo on ${fmtDay(t.ends)}.`);go('home','fade');return;}const s={id:uid(),name:t.name,price:t.price,cadence:'monthly',next:t.ends,last:null,first:t.started||today(),charges:[],source:'trial',rating:null};S.subs.push(s);save();T.flash=s.id;toast(`${t.name}: ${m(t.price)}/mo from ${fmtDay(t.ends)}.`);go('home','fade');},
 snooze(id){const t=getTrial(id);if(t){t.snoozed=today();save();}toast('Plot will remind you tomorrow.');go('home','fade');},
 openTomb(id){T.tombId=id;go('tomb');},
 graveFilter(k){T.graveFilter=k;rerender();},
 logFilter(n){T.logFilter=n;rerender();},
 resurrect(id){const g=S.graves.find(x=>x.id===id);if(!g)return;T.reviveId=id;T.pendingReturn=false;go('rehandoff');},
 leftForResub(){T.pendingReturn=true;rememberReturn();setTimeout(()=>{if(cur.id==='rehandoff')rerender();},400);},
 resubNotYet(){T.pendingReturn=false;toast('Still resting. Resurrect it any time.');T.tombId=T.reviveId;go('tomb','back');},
 resubNever(){T.pendingReturn=false;toast('Left in peace.');ACT.tab('graveyard');},
 confirmResurrect(){const g=S.graves.find(x=>x.id===T.reviveId);T.pendingReturn=false;if(!g){go('graveyard');return;}S.graves=S.graves.filter(x=>x!==g);const b=bounce(g.name);b.res++;b.spent=g.price;
  logEvent('res',g.name);const parent=g.via&&S.subs.find(x=>x.name===g.via);if(parent){(parent.addons||=[]).push({id:uid(),name:g.name,price:g.price,cadence:g.cadence||'monthly',first:today(),last:today(),next:addDays(today(),30),charges:[],source:'resurrected'});save();T.revived=g;T.flash=parent.id;go('back','zoom');return;}const kids=graveKids(g);S.graves=S.graves.filter(x=>x.with!==g.id);const s={id:uid(),name:g.name,price:g.price,cadence:g.cadence||'monthly',next:addDays(today(),g.cadence==='yearly'?365:30),last:today(),first:today(),charges:[],addons:kids.filter(k=>!k.trial).map(k=>({id:uid(),name:k.name,price:k.price,cadence:k.cadence||'monthly',first:today(),last:today(),next:addDays(today(),30),charges:[],source:'resurrected'})),source:'resurrected',rating:null,back:true};S.subs.push(s);save();T.revived=g;T.flash=s.id;go('back','zoom');}
};

/* =========================================================================
   Router
   ========================================================================= */
let cur={id:null,el:null,cleanup:null};
const phone=$('#phone');
// Pin a screen's bottom buttons (everything after its last spacer) to the bottom while the page scrolls.
function dockActions(el){const c=el.querySelector(':scope > .content');if(!c||c.classList.contains('tabs'))return;const g=[...c.children].filter(x=>x.classList.contains('grow')).pop();if(!g)return;const after=[];for(let n=g.nextElementSibling;n;n=n.nextElementSibling)after.push(n);if(!after.some(x=>x.matches('.btn,button,a')||x.querySelector('.btn')))return;const bar=document.createElement('div');bar.className='actionbar';after.forEach(x=>bar.appendChild(x));c.appendChild(bar);}
// After setup, every screen gets the nav bar. The tab it lights up follows where the screen lives.
const TAB_OF={tomb:'graveyard',rehandoff:'graveyard',didres:'graveyard',back:'graveyard',rip:'graveyard',log:'graveyard',graveyard:'graveyard',
 settings:'settings',meet:'settings',editName:'settings',privacy:'settings',discounts:'settings',banksetup:'settings',found:'settings'};
function build(id){const sc=SCREENS[id];const el=document.createElement('section');el.className='screen'+(sc.night?' night':'');el.innerHTML=sc.render();
 if(S.onboarded&&id!=='welcome'&&!el.querySelector('.tabbar')){const tab=TAB_OF[id]||'home';el.querySelector(':scope > .content')?.classList.add('tabs');el.insertAdjacentHTML('beforeend',tabbar(tab));T.tab=tab;}
 dockActions(el);return el;}
function settlePill(el,animate){const pill=el.querySelector('.tabbar .pill');if(!pill)return;const set=()=>{pill.style.transform=`translateX(calc(${pill.dataset.to} * (100% + 4px)))`;};animate?requestAnimationFrame(()=>requestAnimationFrame(set)):set();}
function go(id,anim='push'){if(!SCREENS[id])id='home';if(!RET_SCREENS.includes(id))forgetReturn();const sc=SCREENS[id];if(cur.cleanup)cur.cleanup();const el=build(id);const old=cur.el;
 el.classList.add('enter-'+anim);phone.appendChild(el);
 if(old){old.classList.add('exit-'+anim);setTimeout(()=>old.remove(),anim==='tab'?220:420);}
 setTimeout(()=>el.classList.remove('enter-'+anim),520);
 settlePill(el,true);if(sc.tab)T.tab=sc.tab;
 cur={id,el,cleanup:sc.mount?sc.mount(el)||null:null};
 const c=el.querySelector('.content');if(c)c.scrollTop=0;
}
const RET_KEY='sg-return-v1',RET_SCREENS=['handoff','didwork','rehandoff','didres','switchto'];
function rememberReturn(){try{const keep={};for(const k of ['target','reviveId','sw','subId','tombId','returnTo'])keep[k]=T[k];localStorage.setItem(RET_KEY,JSON.stringify({id:cur.id,at:Date.now(),T:keep}));}catch{}}
function forgetReturn(){try{localStorage.removeItem(RET_KEY);}catch{}}
function rerender(){if(!cur.id)return;const sc=SCREENS[cur.id];const scroll=cur.el.querySelector('.content')?.scrollTop||0;if(cur.cleanup)cur.cleanup();const el=build(cur.id);cur.el.replaceWith(el);el.querySelectorAll('.stagger').forEach(s=>s.classList.remove('stagger'));const c=el.querySelector('.content');if(c)c.scrollTop=scroll;settlePill(el,false);cur={id:cur.id,el,cleanup:sc.mount?sc.mount(el)||null:null};}
phone.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||!phone.contains(t)||t.disabled)return;const f=ACT[t.dataset.act];if(!f)return;if(t.tagName!=='A')e.preventDefault();f(t.dataset.arg,t);});
// Coming back from a cancel page: ask whether it worked.
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&T.pendingReturn){if(cur.id==='handoff')setTimeout(()=>go('didwork','fade'),350);else if(cur.id==='rehandoff')setTimeout(()=>go('didres','fade'),350);}});

/* =========================================================================
   Phone frame on laptops, full screen on phones
   ========================================================================= */
const stage=$('#stage'),device=$('#device'),holder=$('#holder');
function layout(){const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;const full=standalone||innerWidth<600;
 stage.classList.toggle('full',full);stage.classList.toggle('framed',!full);
 if(full){scaleNow=1;device.style.transform='';holder.style.width=holder.style.height='';return;}
 scaleNow=Math.min(1,(innerHeight-90)/880,(innerWidth-32)/417);device.style.transform=`scale(${scaleNow})`;holder.style.width=417*scaleNow+'px';holder.style.height=880*scaleNow+'px';}
addEventListener('resize',layout);layout();
function applyPrefs(){document.documentElement.classList.toggle('calm',!!S.prefs.reduceMotion);}
applyPrefs();

/* =========================================================================
   Start
   ========================================================================= */
if(!S.onboarded){go('welcome','fade');}
else if((()=>{try{const r=JSON.parse(localStorage.getItem(RET_KEY)||'null');if(!r||Date.now()-r.at>6*3600e3)return false;Object.assign(T,r.T);T.pendingReturn=true;go({handoff:'didwork',rehandoff:'didres'}[r.id]||r.id,'fade');return true;}catch{return false;}})()){}
else{go('home','fade');
  // A trial inside its warning window gets the dramatic alert once a day.
  const due=S.prefs.trialAlerts&&S.trials.find(t=>{const left=(trialEnds(t)-Date.now())/DAY;return left<=(t.warn==='week'?7:2)&&t.snoozed!==today();});
  if(due&&S.lastAlert!==today()){S.lastAlert=today();save();setTimeout(()=>{T.trialId=due.id;go('trial','zoom');},900);}
}
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){navigator.serviceWorker.register('/graveyard-app/sw.js',{scope:'/graveyard-app/'}).catch(()=>{});}
// Pick up new versions in tabs that stay open: check when you come back to the tab, and once a
// new version has taken over, reload the next time the tab is hidden (so nothing jumps mid-tap).
if('serviceWorker' in navigator){let had=!!navigator.serviceWorker.controller,pending=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had){had=true;return;}pending=true;if(document.visibilityState==='hidden')location.reload();});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});else if(pending&&!T.pendingReturn)location.reload();});
 setInterval(()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}),30*60*1000);}
