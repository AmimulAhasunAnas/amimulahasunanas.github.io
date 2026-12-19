// All names fictional / original. Stats: top km/h, accel 0-10, handling 0-10.
const CARS=[
{id:'pico',name:'Vanta Pico GT',tier:1,price:0,top:172,acc:4.2,hnd:5.5,color:0x2e7dff,body:0},
{id:'lupo',name:'Kestrel Lupo S',tier:1,price:9000,top:184,acc:4.8,hnd:5.9,color:0xffd23e,body:0},
{id:'ondina',name:'Marlin Ondina',tier:1,price:14000,top:192,acc:5.2,hnd:6.2,color:0x27d3a2,body:1},
{id:'falco',name:'Raptor Falco R',tier:2,price:26000,top:212,acc:6.0,hnd:6.4,color:0xff5e3a,body:1},
{id:'tempesta',name:'Vanta Tempesta',tier:2,price:38000,top:224,acc:6.6,hnd:6.7,color:0xb44dff,body:2},
{id:'corsaro',name:'Marlin Corsaro V6',tier:2,price:52000,top:236,acc:7.1,hnd:6.9,color:0x18b7ff,body:2},
{id:'vipera',name:'Serpent Vipera',tier:3,price:78000,top:252,acc:7.8,hnd:7.3,color:0x8dff2e,body:3},
{id:'aquila',name:'Raptor Aquila GT-R',tier:3,price:105000,top:264,acc:8.3,hnd:7.6,color:0xf2f2f2,body:3},
{id:'notte',name:'Noctis Notte S',tier:3,price:140000,top:276,acc:8.7,hnd:7.9,color:0x14141c,body:3},
{id:'zephyr',name:'Zephyr Z9',tier:4,price:190000,top:292,acc:9.2,hnd:8.3,color:0xff2e88,body:4},
{id:'aurora',name:'Aurora Apex V12',tier:4,price:260000,top:308,acc:9.6,hnd:8.6,color:0xffb02e,body:4},
{id:'phantom',name:'Noctis Phantom X',tier:4,price:350000,top:326,acc:10,hnd:9.0,color:0x6a5cff,body:4}];
// 15 Blacklist racers #15 -> #1, signature cars (original aliases)
const BLACKLIST=[
{n:15,alias:'"Rookie" Renzo',car:'Kestrel Lupo Rookie-Spec',top:190,acc:5.4,hnd:6.0,color:0xff8c1a,bounty:4000,skill:.72,quote:'Everyone starts somewhere. Usually behind me.'},
{n:14,alias:'Mia "Mirage" Sol',car:'Marlin Ondina Mirage',top:198,acc:5.8,hnd:6.5,color:0xff4fd8,bounty:5500,skill:.75,quote:'Catch the mirage, win the car.'},
{n:13,alias:'Dex "Detour" Vale',car:'Vanta Pico Detour',top:204,acc:6.1,hnd:6.8,color:0x2ee6ff,bounty:7000,skill:.77,quote:'Shortcuts are just roads nobody mapped.'},
{n:12,alias:'"Baron" Bruno',car:'Raptor Falco Baron',top:216,acc:6.5,hnd:6.6,color:0x8a5a2b,bounty:9000,skill:.79,quote:'This pass collects a toll. Pay up.'},
{n:11,alias:'Yuki "Yokai" Mori',car:'Serpent Vipera Yokai',top:226,acc:7.0,hnd:7.4,color:0xe8e8ff,bounty:12000,skill:.81,quote:'You will hear my turbo before you see me.'},
{n:10,alias:'"Sable" Sara',car:'Noctis Notte Sable',top:234,acc:7.4,hnd:7.5,color:0x22222e,bounty:15000,skill:.83,quote:'Black car. Black list. Simple.'},
{n:9,alias:'Marco "Monsoon" Rey',car:'Vanta Tempesta Monsoon',top:242,acc:7.7,hnd:7.4,color:0x1a6cff,bounty:19000,skill:.85,quote:'I bring the weather with me.'},
{n:8,alias:'"Vandal" Vera',car:'Marlin Corsaro Vandal',top:250,acc:8.0,hnd:7.7,color:0xc21847,bounty:24000,skill:.87,quote:'Your paint job is about to be history.'},
{n:7,alias:'Kaito "Kamikaze" Ren',car:'Raptor Aquila Kamikaze',top:258,acc:8.4,hnd:7.9,color:0xff2222,bounty:30000,skill:.89,quote:'Brakes are for the other fourteen.'},
{n:6,alias:'"Duchess" Dana',car:'Zephyr Z9 Duchess',top:266,acc:8.7,hnd:8.2,color:0xffd700,bounty:38000,skill:.90,quote:'Royalty does not move over.'},
{n:5,alias:'Silas "Serpent" Crowe',car:'Serpent Vipera King',top:274,acc:9.0,hnd:8.4,color:0x39ff6a,bounty:47000,skill:.92,quote:'Fangs out, kid.'},
{n:4,alias:'"Avalanche" Aldo',car:'Aurora Apex Avalanche',top:284,acc:9.3,hnd:8.5,color:0xbfe9ff,bounty:58000,skill:.93,quote:'The mountain moves for me.'},
{n:3,alias:'Rhea "Reaper" Voss',car:'Noctis Phantom Reaper',top:294,acc:9.6,hnd:8.8,color:0x3a0a4a,bounty:72000,skill:.95,quote:'Number three is where hope dies.'},
{n:2,alias:'"Kingpin" Konrad',car:'Zephyr Z9 Kingpin',top:304,acc:9.8,hnd:9.0,color:0xffb02e,bounty:90000,skill:.97,quote:'I own this road. Rent is due.'},
{n:1,alias:'"The Phantom" — Vale',car:'Noctis Phantom Vale-1',top:318,acc:10,hnd:9.4,color:0x0a0a12,bounty:150000,skill:.99,quote:'Beat me and the list is yours.'}];
const PERF=[
{id:'engine',name:'Engine',tiers:['Stock','Sport','Pro','Race','Ultimate'],cost:[0,3000,7000,14000,26000],desc:'+top speed & power'},
{id:'trans',name:'Transmission',tiers:['Stock','Short-shift','Sport','Race','Sequential'],cost:[0,2500,6000,12000,22000],desc:'+acceleration'},
{id:'susp',name:'Suspension',tiers:['Stock','Sport','Pro','Race','Ultimate'],cost:[0,2200,5500,11000,20000],desc:'+handling'},
{id:'tires',name:'Tires',tiers:['Street','Sport','Semi-slick','Slick','Race slick'],cost:[0,2000,5000,10000,19000],desc:'+grip & drift control'},
{id:'brakes',name:'Brakes',tiers:['Stock','Sport','Big brake','Race','Carbon'],cost:[0,1800,4500,9000,17000],desc:'+braking'},
{id:'turbo',name:'Turbo / Supercharger',tiers:['None','Stage 1','Stage 2','Stage 3','Twin-charge'],cost:[0,5000,11000,20000,36000],desc:'++power'},
{id:'nitro',name:'Nitrous',tiers:['None','Bottle','Dual bottle','Pro shot','Race N₂O'],cost:[0,3500,8000,15000,28000],desc:'+boost power & tank'}];
const VISUAL=[
{id:'bodykit',name:'Body Kit',opts:['Stock','Street kit','Widebody','Race kit','Carbon GT'],cost:[0,2500,6000,12000,22000]},
{id:'spoiler',name:'Spoiler',opts:['None','Lip','GT wing','Race wing','Carbon blade'],cost:[0,1200,3000,6500,12000]},
{id:'rims',name:'Rims',opts:['Stock','5-spoke','Mesh','Forged','Carbon'],cost:[0,1500,3500,8000,15000]},
{id:'hood',name:'Hood',opts:['Stock','Vented','Carbon','Scoop','Race vent'],cost:[0,1000,2800,5500,10000]},
{id:'roof',name:'Roof Scoop',opts:['None','Small','Sport','Race'],cost:[0,900,2200,4500]}];
const PAINTS=[0xc21847,0xff5e3a,0xffb02e,0xffd23e,0x8dff2e,0x27d3a2,0x18b7ff,0x2e7dff,0x6a5cff,0xb44dff,0xff2e88,0xf2f2f2,0x9aa3ad,0x2b2b33,0x0a0a12,0x7a4a21];
const SECTORS=[{name:'Ember Lake',sky:0x3a2a6b,fog:0x5a3a7a},{name:'Cinder Pines',sky:0x2a1a55,fog:0x44306e},{name:'Vesper Village',sky:0x4a2358,fog:0x6e3560},{name:'Ashfall Tunnel',sky:0x1c1233,fog:0x2c1e4a},{name:'Widow Pass',sky:0x352060,fog:0x553a7a},{name:'Ember Coast',sky:0x5a2a55,fog:0x8a4a63}];
