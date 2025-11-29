document.addEventListener('DOMContentLoaded', () => {
    // 1. กำหนดตัวแปรสำหรับองค์ประกอบต่างๆ
    const button = document.getElementById('surprise-button');
    const message = document.getElementById('message');
    const h1 = document.querySelector('h1');
    const birthdayPhoto = document.querySelector('.birthday-photo'); // เพิ่ม: อ้างอิงถึงรูปภาพ

    // 2. กำหนดข้อความและรูปภาพเซอร์ไพรส์ที่ต้องการ
    // *** สำคัญ: เปลี่ยนชื่อไฟล์รูปภาพให้เป็นของแฟนคุณ และตรวจสอบให้แน่ใจว่าอยู่ในโฟลเดอร์เดียวกับ HTML/CSS ***
    const surpriseContent = [
        {
            message: "My dearest Aomsin, your smile brightens my every day.",
            image: "ออมสิน1.jpg" // รูปแรกหลังจากกดปุ่ม
        },
        {
            message: "With you, every moment is a beautiful memory.",
            image: "ออมสิน2.jpg" // รูปที่สอง
        },
        {
            message: "You are the most important person in my life.",
            image: "ออมสิน3.jpg" // รูปที่สาม
        },
        {
            message: "And here is a special video made just for you! Watch it till the end ❤️",
            image: "ออมสิน4.jpg", // รูปปกวิดีโอ หรือรูปสุดท้ายก่อนไปวิดีโอ
            isLast: true // ระบุว่านี่คือเนื้อหาสุดท้ายก่อนไปวิดีโอ
        }
    ];

    let clickCount = 0; // นับจำนวนครั้งที่กดปุ่ม

    // 3. ฟังก์ชันที่จะทำงานเมื่อกดปุ่ม
    button.addEventListener('click', () => {
        if (clickCount < surpriseContent.length) {
            const currentSurprise = surpriseContent[clickCount];

            // เปลี่ยนข้อความ
            message.textContent = currentSurprise.message;
            
            // เปลี่ยนรูปภาพ
            birthdayPhoto.src = currentSurprise.image;
            birthdayPhoto.alt = "Aomsin's Photo " + (clickCount + 1); // เปลี่ยน alt text ให้สื่อความหมาย

            // เพิ่ม animation ให้รูปภาพเมื่อเปลี่ยน (ถ้าต้องการ)
            birthdayPhoto.classList.add('fade-in');
            setTimeout(() => {
                birthdayPhoto.classList.remove('fade-in');
            }, 500); // 0.5 วินาที

            clickCount++;

            // ตรวจสอบว่าถึงเนื้อหาสุดท้ายแล้วหรือยัง
            if (currentSurprise.isLast) {
                h1.textContent = "I Love You, My Aomsin! 💖"; // เปลี่ยน H1 ให้พิเศษขึ้น
                button.textContent = "Click for Your Special Video! 🎬"; // เปลี่ยนข้อความบนปุ่ม
                
                // เปลี่ยนการทำงานของปุ่มให้เปิดลิงก์ใหม่เมื่อกดครั้งสุดท้าย
                button.onclick = () => {
                    // *** สำคัญ: เปลี่ยน YOUR_YOUTUBE_LINK_HERE เป็นลิงก์วิดีโอจริงของคุณ ***
                    window.open('ออมสิน5.mp4', '_blank'); 
                };
                
                // เพิ่มสีสันและเอฟเฟกต์ให้ปุ่มสุดท้าย
                button.style.backgroundColor = '#4CAF50'; // สีเขียว
                button.style.fontSize = '1.2em';
                button.style.boxShadow = '0 4px #2E7D32';
                button.style.transform = 'translateY(0)'; // รีเซ็ตการขยับจากการ hover
            }
        }
        // หากกดเกินจำนวนเซอร์ไพรส์แล้ว จะไม่เกิดอะไรขึ้นอีก (หรือจะเพิ่มแจ้งเตือนก็ได้)
    });

    // **ไอเดียเพิ่มเติม: เพิ่ม CSS สำหรับ animation รูปภาพ (ใน style.css) **
    // @keyframes fadeIn {
    //     from { opacity: 0; transform: scale(0.9); }
    //     to { opacity: 1; transform: scale(1); }
    // }
    // .birthday-photo.fade-in {
    //     animation: fadeIn 0.5s ease-out;
    // }
});