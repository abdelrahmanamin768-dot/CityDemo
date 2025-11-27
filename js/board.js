// ==== Board Members Data ====
const boardData = [
  {
    name: "أحمد محمد علي",
    role: "رئيس مجلس الإدارة والعضو المنتدب",
    category: "القيادة التنفيذية",
    img: "../assets/board members/1.jpg"
  },
  {
    name: "سارة أحمد حسن",
    role: "نائب رئيس مجلس الإدارة",
    category: "الإدارة العليا",
    img: "../assets/board members/1.jpg"
  },
  {
    name: "محمد حسين عمر",
    role: "المدير التنفيذي للعمليات",
    category: "العمليات",
    img: "../assets/board members/1.jpg"
  },
  {
    name: "نور الدين إبراهيم",
    role: "مدير التسويق والاتصالات",
    category: "التسويق",
    img: "../assets/board members/1.jpg"
  },
  {
    name: "خالد عبد الرحمن",
    role: "المدير المالي",
    category: "المالية",
    img: "../assets/board members/1.jpg"
  },
  {
    name: "ليلى محمود صالح",
    role: "مديرة الموارد البشرية",
    category: "الموارد البشرية",
    img: "../assets/board members/1.jpg"
  }
];

// ==== Render Members Dynamically ====
const boardWrapper = document.getElementById("boardWrapper");

boardWrapper.innerHTML = boardData
  .map(member => {
    return `
      <div class="swiper-slide">
        <div class="boardCard">
          <div class="boardImg">
            <img src="${member.img}" alt="${member.name}" />
          </div>
          <div class="boardText">
            <h2>${member.name}</h2>
            <h3>${member.role}</h3>
            <span class="role-badge">${member.category}</span>
          </div>
        </div>
      </div>
    `;
  })
  .join("");
