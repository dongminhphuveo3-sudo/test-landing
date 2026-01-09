const DEFAULT_CONFIG = {
    title: { vi: "DMP AI Dev - Giải Pháp Công Nghệ Tương Lai", en: "DMP AI Dev - Future Tech Solutions" },
    heroTitle: { vi: "Xây Dựng Tương Lai Cùng AI", en: "Building Future Together with AI" },
    heroDesc: { vi: "Giải pháp phát triển AI toàn diện, từ ứng dụng thực tế đến đào tạo lập trình thế hệ mới - Vibe Coding.", en: "Comprehensive AI development solutions, from real-world apps to next-gen coding training - Vibe Coding." },
    btnStart: { vi: "Bắt Đầu Ngay", en: "Get Started" },
    btnLearn: { vi: "Tìm Hiểu Thêm", en: "Learn More" },
    navHome: { vi: "Trang Chủ", en: "Home" },
    navAbout: { vi: "Nhà Phát Triển", en: "Developer" },
    navApps: { vi: "Ứng Dụng AI", en: "AI Apps" },
    navCourse: { vi: "Khóa Học", en: "Course" },
    navContact: { vi: "Liên Hệ", en: "Contact" },
    aboutTag: { vi: "NHÀ PHÁT TRIỂN", en: "THE DEVELOPER" },
    aboutTitle: { vi: "Đồng Minh Phú", en: "Dong Minh Phu" },
    aboutContent: { vi: "Với hơn 5 năm kinh nghiệm trong lĩnh vực AI và phát triển phần mềm, tôi tập trung vào việc tạo ra các giải pháp công nghệ thông minh, tối ưu hóa quy trình làm việc và đem lại giá trị thực tế cho doanh nghiệp.", en: "With over 5 years of experience in AI and software development, I focus on creating intelligent technology solutions, optimizing workflows, and delivering real value to businesses." },
    stat1: { vi: "Dự Án Hoàn Thành", en: "Completed Projects" },
    stat2: { vi: "Học Viên", en: "Students" },
    appsTitle: { vi: "Giải Pháp AI Đột Phá", en: "Breakthrough AI Solutions" },
    appsSubtitle: { vi: "Chúng tôi cung cấp hệ sinh thái ứng dụng AI chuyên sâu cho doanh nghiệp và cá nhân.", en: "We provide an intensive AI application ecosystem for businesses and individuals." },
    app1Title: { vi: "AI Automation", en: "AI Automation" },
    app1Desc: { vi: "Tự động hóa quy trình kinh doanh bằng đại lý AI thông minh.", en: "Automate business processes with intelligent AI agents." },
    app2Title: { vi: "Vision Processing", en: "Vision Processing" },
    app2Desc: { vi: "Nhận diện và xử lý hình ảnh dựa trên mô hình Deep Learning mới nhất.", en: "Image recognition and processing based on latest Deep Learning models." },
    app3Title: { vi: "LLM Customization", en: "LLM Customization" },
    app3Desc: { vi: "Xây dựng Chatbot chuyên gia huấn luyện trên dữ liệu riêng của bạn.", en: "Build expert chatbots trained on your own data." },
    courseTag: { vi: "KHOÁ HỌC ĐẶC BIỆT", en: "SPECIAL COURSE" },
    courseTitle: { vi: "Lập Trình Theo Phong Cách \"Vibe Coding\"", en: "Programming in 'Vibe Coding' Style" },
    courseDesc: { vi: "Học cách kết hợp tư duy sáng tạo cùng trợ lý AI để xây dựng ứng dụng trong thời gian kỷ lục. Không cần biết code sâu, chỉ cần biết cách \"Vibe\".", en: "Learn to combine creative thinking with AI assistants to build apps in record time. No deep coding required, just know how to 'Vibe'." },
    courseBtn: { vi: "Đăng Ký Ngay", en: "Register Now" },
    contactTitle: { vi: "Kết Nối Với Chúng Tôi", en: "Connect With Us" },
    contactDesc: { vi: "Để lại lời nhắn, đội ngũ DMP AI Dev sẽ liên hệ với bạn trong vòng 24 giờ.", en: "Leave a message, the DMP AI Dev team will contact you within 24 hours." },
    labelName: { vi: "Họ và tên", en: "Full Name" },
    labelEmail: { vi: "Email", en: "Email" },
    labelMsg: { vi: "Lời nhắn", en: "Message" },
    btnSend: { vi: "Gửi Thông Tin", en: "Send Information" }
};

const DEFAULT_MEDIA = {
    logo: "https://img.icons8.com/fluency/96/artificial-intelligence.png",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200"
};

let currentLang = localStorage.getItem('siteLang') || 'vi';
if(!localStorage.getItem('siteConfig')) localStorage.setItem('siteConfig', JSON.stringify(DEFAULT_CONFIG));
if(!localStorage.getItem('siteMedia')) localStorage.setItem('siteMedia', JSON.stringify(DEFAULT_MEDIA));

const config = JSON.parse(localStorage.getItem('siteConfig'));
const media = JSON.parse(localStorage.getItem('siteMedia'));

function render() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(config[key]) el.innerText = config[key][currentLang];
    });
    document.getElementById('site-logo').src = media.logo;
    document.getElementById('hero-banner').src = media.banner;
    
    document.getElementById('social-facebook').href = "https://www.facebook.com/profile.php?id=61585771779201";
    document.getElementById('social-youtube').href = "https://www.youtube.com/@ai.studio-dongminhphu";
    document.getElementById('social-tiktok').href = "https://www.tiktok.com/explore";
    document.getElementById('social-zalo').href = "https://zalo.me/0766771509";
}

window.setLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('siteLang', lang);
    render();
};

const leadForm = document.getElementById('leadForm');
if(leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(leadForm);
        const leads = JSON.parse(localStorage.getItem('siteLeads')) || [];
        leads.push(Object.fromEntries(formData.entries()));
        localStorage.setItem('siteLeads', JSON.stringify(leads));
        
        const notif = document.getElementById('notification');
        notif.classList.remove('translate-y-20', 'opacity-0');
        setTimeout(() => {
            notif.classList.add('translate-y-20', 'opacity-0');
        }, 3000);
        leadForm.reset();
    });
}

window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if(window.scrollY > 50) header.classList.add('bg-slate-950/90', 'py-2');
    else header.classList.remove('bg-slate-950/90', 'py-2');
});

render();