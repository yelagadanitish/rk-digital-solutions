export const PHONE='917326954050', EMAIL='yelagadanitish@gmail.com'
export const CATS=['Healthcare Essentials','Wellness Products','Personal Care','Skin Care','Nutrition','Medical Accessories']
const P=(id,name,cat,price,mrp,stock,emoji,color,desc,specs)=>({id,name,cat,price,mrp,stock,emoji,color,desc,specs})
export const PRODUCTS=[
P(1,'Digital Thermometer','Medical Accessories',349,449,60,'🌡️','#d7f3ee','Fast-reading digital thermometer with a flexible tip and memory recall.',['Reading time: ~10 sec','Battery: LR41 included','Auto shut-off: Yes']),
P(2,'Fingertip Pulse Oximeter','Medical Accessories',1299,1799,24,'🩺','#dff1fb','Compact fingertip device with a clear OLED display for home use.',['Display: OLED','Power: 2 x AAA','Warranty: 1 year']),
P(3,'Daily Multivitamin (60 tabs)','Nutrition',499,599,120,'💊','#fdf1d6','Everyday multivitamin to support a balanced diet. Not a substitute for a varied diet.',['Count: 60 tablets','Serving: 1 per day','Vegetarian: Yes']),
P(4,'Immunity Herbal Tea','Wellness Products',299,349,80,'🍵','#e3f5dc','Blend of tulsi, ginger and green tea leaves for a soothing daily cup.',['Weight: 100 g','Caffeine: Low','Packs: 25 tea bags']),
P(5,'Hydrating Face Moisturiser','Skin Care',599,749,45,'🧴','#fde4ea','Lightweight daily moisturiser with hyaluronic acid for soft, hydrated skin.',['Volume: 100 ml','Skin type: All','Fragrance-free: Yes']),
P(6,'Gentle Sunscreen SPF 50','Skin Care',649,799,0,'☀️','#fff0c9','Broad-spectrum, non-greasy sunscreen suitable for daily use.',['Volume: 60 ml','SPF: 50 PA+++','Finish: Matte']),
P(7,'Antibacterial Hand Sanitiser','Healthcare Essentials',149,199,200,'🧼','#d9f0f7','Quick-drying sanitiser gel with moisturising aloe.',['Volume: 250 ml','Alcohol: 70%','Format: Gel']),
P(8,'Protein Powder (Vanilla)','Nutrition',1899,2299,35,'🥛','#f3eadb','Whey protein blend with 24 g protein per serving.',['Weight: 1 kg','Servings: 30','Flavour: Vanilla']),
P(9,'Herbal Pain Relief Balm','Wellness Products',179,210,90,'🌿','#dcf3e6','Cooling balm with menthol and eucalyptus for everyday muscle comfort.',['Weight: 25 g','Use: External only','Type: Balm']),
P(10,'Soft Bamboo Toothbrush Set','Personal Care',249,299,150,'🪥','#e6f4e8','Pack of 4 soft-bristle bamboo toothbrushes.',['Pack: 4','Bristles: Soft','Handle: Bamboo']),
P(11,'First Aid Kit (Home)','Healthcare Essentials',799,999,40,'🧰','#ffe3df','Compact 40-piece kit with dressings, tape, scissors and more.',['Pieces: 40','Case: Water-resistant','Size: 20 x 14 cm']),
P(12,'Digital BP Monitor','Medical Accessories',1999,2599,18,'❤️','#dbeef5','Upper-arm automatic blood pressure monitor with 90-reading memory.',['Cuff: 22-42 cm','Memory: 90 readings','Warranty: 2 years'])]
const O=(no,name,city,items,total,status,date)=>({no,name,phone:'98480 12345',email:name.split(' ')[0].toLowerCase()+'@example.com',address:'12, Demo Street',city,state:'Telangana',pin:'500001',items,total,status,date})
export const ORDERS=[
O('VC-100231','Ananya Rao','Hyderabad',[{id:1,q:2},{id:7,q:1}],847,'Delivered','2026-12-02'),
O('VC-100232','Karthik Reddy','Warangal',[{id:2,q:1}],1299,'Shipped','2026-12-05'),
O('VC-100233','Meera Nair','Hyderabad',[{id:5,q:1},{id:4,q:2}],1196,'Processing','2026-12-07'),
O('VC-100234','Sandeep Kumar','Vijayawada',[{id:12,q:1}],1999,'Pending','2026-12-09'),
O('VC-100235','Divya Sharma','Hyderabad',[{id:3,q:2}],998,'Pending','2026-12-10'),
O('VC-100236','Rahul Verma','Karimnagar',[{id:8,q:1},{id:9,q:1}],2078,'Delivered','2026-11-28'),
O('VC-100237','Priya Menon','Hyderabad',[{id:11,q:1}],848,'Cancelled','2026-11-25')]
export const STATUSES=['Pending','Processing','Shipped','Delivered','Cancelled']
export const inr=n=>'₹'+Number(n).toLocaleString('en-IN')
