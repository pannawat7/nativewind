const product = [
    {
        id: '1',
        name: 'Aurora Classic 38',
        description: 'ตัวเรือนสแตนเลสทรงคลาสสิก หน้าปัดขาว แสดงวันที่',
        price: 2490,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5kjInkbZjp_g9_PLsD63EnKV64ePisCtMTQ&s'
    },
    {
        id: '2',
        name: 'Mariner Diver 200',
        description: 'นาฬิกาดำน้ำกันน้ำ 200m พร้อมสายยางคุณภาพสูง',
        price: 5290,
        image: 'https://cdn.myshoptet.com/usr/www.tisellwatch.com/user/shop/big/1040_tisell-marine-diver-16610--sw200-automatic--200m-1681464986495.jpg?643d04e9'
    },
    {
        id: '3',
        name: 'Heritage Chrono',
        description: 'จับเวลาโครโนกราฟ หรูหราด้วยเข็มสีทอง',
        price: 6890,
        image: 'https://www.watchguynyc.com/cdn/shop/products/WatchGuyNYC_TUD002_Tudor_Watch_4_0_70330b-95740_a3ad16ca-0a81-432f-a1e2-f51cf997f5b1.jpg?v=1729117712'
    },
    {
        id: '4',
        name: 'Urban Minimal 40',
        description: 'ดีไซน์มินิมอล บางเบา ใส่สบายทุกวัน',
        price: 1990,
        image: 'https://watch-connection.com/cdn/shop/files/2_b2d795fc-7665-40d2-b5a0-04c3ac5f45f7_1024x1024.jpg?v=1701360006'
    },
    {
        id: '5',
        name: 'SolarTech 42',
        description: 'ชาร์จพลังงานด้วยแสงอาทิตย์ แบตอึดทนนาน',
        price: 7590,
        image: 'https://down-th.img.susercontent.com/file/th-11134207-7qul4-lhxmmibmssdf3e'
    },
    {
        id: '6',
        name: 'Pilot GMT',
        description: 'ฟังก์ชัน GMT สำหรับนักเดินทาง พร้อมสายหนัง',
        price: 8990,
        image: 'https://oris.rokka.io/fe_vuepal_crop/variables-w-780-h-439/52e0ad46fec76b1192897b5664ac651bd9a1e26b/01%20798%207773%204268-07%203%2020%2014GLC%20-%20ProPilot%20GMT_LowRes_18312-v1.jpg'
    },
    {
        id: '7',
        name: 'SportRunner 5K',
        description: 'นาฬิกาสปอร์ตพร้อมโหมดจับเวลา เหมาะสำหรับวิ่ง',
        price: 3290,
        image: 'https://itcorner.co.th/wp-content/uploads/2025/06/Forerunner570_42mm_RaspberryMango_OF_Front-Left-12-scaled.png'
    },
    {
        id: '8',
        name: 'Classic Mesh 36',
        description: 'สายเมชสแตนเลส หน้าปัดเรียบสวย',
        price: 2190,
        image: 'https://watch-connection.com/cdn/shop/files/DW00100346-1_800x800.jpg?v=1717454534'
    },
    {
        id: '9',
        name: 'Explorer Field',
        description: 'ทนทาน เหมาะกับกิจกรรมเอาต์ดอร์ พร้อมเข็มเรืองแสง',
        price: 2590,
        image: 'https://www.siamswiss.co.th/wp-content/uploads/2025/04/rolex-explorer-cover-m226570-0001_2210jva_001_r-portrait.webp'
    },
    {
        id: '10',
        name: 'Elegance Diamond',
        description: 'แทรกคริสตัลที่มาร์กเกอร์ เพิ่มความหรู',
        price: 12990,
        image: 'https://down-th.img.susercontent.com/file/sg-11134201-825ad-mgep80d1e5fx22_tn.webp'
    },
    {
        id: '11',
        name: 'Titanium Sport 44',
        description: 'เบาและแข็งแรงด้วยไทเทเนียม ทนต่อการขีดข่วน',
        price: 10490,
        image: 'https://www.avarinshop.com/wp-content/uploads/2024/10/Suunto-Race-S-Titanium-Graphite-1.jpg'
    },
    {
        id: '12',
        name: 'Heritage Leather',
        description: 'สายหนังวัวแท้ ให้ความรู้สึกคลาสสิก',
        price: 2890,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb3KahKCKvT19C9oSX4tT6RegmoTm_n_5uyw&s'
    },
    {
        id: '13',
        name: 'Digital Retro',
        description: 'หน้าจอดิจิทัลย้อนยุค ฟังก์ชันตั้งปลุก',
        price: 990,
        image: 'https://inwfile.com/s-d/7zi5ct.png'
    },
    {
        id: '14',
        name: 'Ceramic Pearl',
        description: 'ตัวเรือนเซรามิกเงางาม มีความทนทานสูง',
        price: 13990,
        image: 'https://watch-connection.com/cdn/shop/products/1_e8ffdc90-3b03-42d4-a445-abdf55ce4e8d-244955_1024x1024.jpg?v=1687263516'
    },
    {
        id: '15',
        name: 'Navigator Compass',
        description: 'มาพร้อมเข็มทิศในตัว เหมาะสำหรับผจญภัย',
        price: 3490,
        image: 'https://pic.watchclicker.com/wp-content/uploads/2023/11/30085416/Sangin-Navigator-Compass-6-1920x1024.jpg'
    },
    {
        id: '16',
        name: 'Solar Minimal',
        description: 'พลังงานแสงอาทิตย์ ในบอดี้ที่บางเฉียบ',
        price: 5790,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaRq0mf-Ub4s3vze1PaY7Z3zW-funCFxagpQ&s'
    },
    {
        id: '17',
        name: 'Carbon Automatic',
        description: 'กลไกอัตโนมัติและหน้าปัดเคฟลาร์',
        price: 18990,
        image: 'https://winner-time.com/sites/11043/files/s/products/o_1fj5uhuqf1ahunbs5utdb5h8p2s.JPG'
    },
    {
        id: '18',
        name: 'Minimal Gold 32',
        description: 'ขนาดเล็กสำหรับข้อมือเรียว หน้าปัดทองอ่อน',
        price: 2190,
        image: 'https://www.central.co.th/_next/image?url=https%3A%2F%2Fassets.central.co.th%2Ffile-assets%2FCDSPIM%2Fweb%2FImage%2FCDS9527%2FMICHAELKORS-WatchWomenMK7323GoldGold-CDS95270005-1.webp&w=1080&q=75'
    },
    {
        id: '19',
        name: 'Racer Tachy',
        description: 'ฟังก์ชันทาชีมิเตอร์สำหรับวัดความเร็ว',
        price: 7490,
        image: 'https://watch-connection.com/cdn/shop/products/359129884254_1_1024x1024.jpg?v=1675639104'
    },
    {
        id: '20',
        name: 'Blue Horizon',
        description: 'หน้าปัดสีน้ำเงินไล่โทน สายผ้านาโต้',
        price: 1990,
        image: 'https://watch-connection.com/cdn/shop/files/51lcTg2YcLL_1024x1024.jpg?v=1711573363'
    }
]

export default product