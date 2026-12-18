// Set to false to hide generic stock photos and show a clean placeholder until you add your own images/
const STOCK_FALLBACK=true;
// [name, category, price, mrp, rating, reviews, emoji/image URL, description, tint]
const RAW=[
["boAt Rockerz 450 Bluetooth Headphones","Electronics",1299,3990,4.2,84210,"🎧","15-hour battery|40mm drivers|Soft padded ear cushions"],
["Redmi 13C 5G Smartphone (6GB/128GB)","Electronics",10999,14999,4.1,52300,"📱","6.74\" 90Hz display|50MP camera|5000mAh battery"],
["Noise ColorFit Pro Smartwatch","Electronics",1799,5999,4.0,31200,"⌚","1.85\" display|Heart-rate & SpO2|7-day battery"],
["Portable Bluetooth Speaker 20W","Electronics",1499,3499,4.3,19400,"🔊","IPX7 waterproof|12h playtime|Deep bass"],
["HP 15s Laptop (i5, 16GB, 512GB SSD)","Electronics",47990,62000,4.4,9800,"💻","15.6\" FHD|Intel i5 12th Gen|Windows 11"],
["Wireless Gaming Mouse","Electronics",699,1999,4.2,22100,"🖱️","2.4GHz|6 buttons|Rechargeable"],
["Men's Cotton Casual Shirt","Fashion",599,1999,4.0,15200,"👔","100% cotton|Regular fit|Machine washable"],
["Women's Floral Kurti","Fashion",449,1499,4.1,27800,"👗","Soft rayon|3/4 sleeves|Everyday wear"],
["Running Shoes for Men","Fashion",1199,3299,4.2,40100,"👟","Breathable mesh|Cushioned sole|Lightweight"],
["Unisex Sunglasses UV400","Fashion",349,1299,3.9,9100,"🕶️","UV400 protection|Polarised|Durable frame"],
["Leather Wallet for Men","Fashion",399,1299,4.1,18800,"👛","Genuine leather|6 card slots|RFID safe"],
["Canvas Backpack 30L","Fashion",799,2499,4.3,33500,"🎒","Laptop sleeve|Water resistant|Padded straps"],
["Non-stick Cookware Set (3 pcs)","Home & Kitchen",1399,3200,4.2,17600,"🍳","Induction base|PFOA free|Cool-touch handles"],
["Electric Kettle 1.5L","Home & Kitchen",649,1495,4.1,48700,"🫖","Stainless steel|Auto shut-off|1500W"],
["Cotton Bedsheet – Double Bed","Home & Kitchen",549,1799,4.0,21400,"🛏️","144 TC cotton|2 pillow covers|Fade resistant"],
["LED Desk Lamp with USB Port","Home & Kitchen",799,1999,4.3,12600,"💡","3 colour modes|Touch dimmer|Flexible neck"],
["Mixer Grinder 750W (3 Jars)","Home & Kitchen",2799,5490,4.2,36200,"🥤","Copper motor|Overload protection|2-yr warranty"],
["Insulated Steel Water Bottle 1L","Home & Kitchen",399,999,4.4,60300,"🧴","Hot 12h, cold 24h|Leakproof|BPA free"],
["Atomic Habits – James Clear","Books",399,799,4.7,120500,"📘","Bestselling self-help|Paperback|English"],
["The Psychology of Money","Books",279,399,4.6,98400,"📗","Morgan Housel|Paperback|Personal finance"],
["Rich Dad Poor Dad","Books",249,350,4.5,87200,"📙","Robert Kiyosaki|Paperback|Finance classic"],
["Ikigai: The Japanese Secret","Books",229,399,4.4,45100,"📕","Hector Garcia|Paperback|Life & purpose"],
["Yoga Mat 6mm Anti-slip","Sports",499,1499,4.2,29300,"🧘","Eco-friendly TPE|Carry strap|Non-slip"],
["Adjustable Dumbbell Set 20kg","Sports",1999,4500,4.1,11800,"🏋️","Anti-rust|Chrome finish|Home gym"],
["Cricket Bat – Kashmir Willow","Sports",1299,2999,4.0,6400,"🏏","Full size|Premium grip|Light pickup"],
["Badminton Racquet Pair","Sports",699,1599,4.1,14900,"🏸","Graphite shaft|2 racquets + cover|Beginner-pro"],
["Vitamin C Face Serum 30ml","Beauty",399,899,4.2,38200,"🧪","Brightening|Hyaluronic acid|All skin types"],
["Hair Dryer 1600W","Beauty",799,1899,4.0,16700,"💇","2 heat settings|Cool shot|Foldable"],
["Men's Grooming Kit (Trimmer)","Beauty",1099,2495,4.3,52600,"🧔","60-min runtime|USB charging|Waterproof"],
["Kids Building Blocks (500 pcs)","Toys",599,1499,4.4,13200,"🧱","Non-toxic ABS|Creative play|Age 4+"],
["Remote Control Car","Toys",899,2299,4.1,8700,"🚗","2.4GHz|Rechargeable|Off-road tyres"],
["Plush Teddy Bear 60cm","Toys",449,999,4.5,19800,"🧸","Super soft|Washable|Great gift"]
];
const CATS=["All",...new Set(RAW.map(r=>r[1]))];
const CATKW={"Electronics":"gadgets","Fashion":"fashion","Home & Kitchen":"kitchen","Books":"books","Sports":"fitness","Beauty":"cosmetics","Toys":"toys"};
const TINTS=["#e8f0fe","#fde7e0","#e6f4ea","#fff4d6","#f3e8ff","#e0f7fa"];
const KW=["headphones", "smartphone", "smartwatch", "speaker", "laptop", "computermouse", "shirt", "dress", "sneakers", "sunglasses", "wallet", "backpack", "cookware", "kettle", "bedsheet", "desklamp", "blender", "waterbottle", "book", "book", "book", "book", "yogamat", "dumbbell", "cricketbat", "badminton", "skincare", "hairdryer", "trimmer", "toyblocks", "toycar", "teddybear"];
const PRODUCTS=RAW.map((r,i)=>({kw:KW[i],id:i+1,name:r[0],cat:r[1],price:r[2],mrp:r[3],rating:r[4],reviews:r[5],img:r[6],desc:r[7].split("|"),tint:TINTS[i%6],off:Math.round((1-r[2]/r[3])*100)}));

// Free photos via Unsplash (Unsplash License). If one fails to load, a placeholder shows; swap the id here.
const U=(id,w=600,i=0)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`+(i?`&crop=focalpoint&fp-x=${i==1?.35:.65}&fp-y=${i==1?.4:.6}&fp-z=1.8`:"");
const UID=["1505740420928-5e560c06d30e","1511707171634-5f897ff02aa9","1546868871-704179b76c81","1608043152269-423dbba4e7e1","1496181133206-80ce9b88a853","1527864550417-7fd91fc51a46","1596755094514-f87e34085b2c","1572804013309-59a88b7e92f1","1542291026-7eec264c27ff","1572635196237-14b3f281503f","1627123424574-724758594e93","1553062407-98eeb64c6a62","1556909114-f6e7ad7d3136","1556909172-54557c7e4fb7","1522771739844-6a9f6d5f14af","1507473885765-e6ed057f782c","1570222094114-d054a817e56b","1602143407151-7111542de6e8","1544947950-fa07a98d237f","1589998059171-988d887df646","1512820790803-83ca734da794","1495446815901-a7297e633e8d","1544367567-0f2fcb009e0b","1534438327276-14e5300c3a48","1531415074968-036ba1b575da","1626224583764-f87db24ac4ea","1620916566398-39f1143ab7be","1522338242992-e1a54906a8da","1621607512214-68297480165e","1587654780291-39c9404d746b","1594787318286-3d835c1d207f","1559454403-b8fb88521f11"];
const CATID={"Electronics":"1498049794561-7780e7231661","Fashion":"1445205170230-053b83016050","Home & Kitchen":"1556909114-f6e7ad7d3136","Books":"1512820790803-83ca734da794","Sports":"1517836357463-d25dfeac3438","Beauty":"1596462502278-27bfdc403348","Toys":"1558060370-d644479cb6f7"};
