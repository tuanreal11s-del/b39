const movies = [
  {id:1,title:"Thợ Săn Bóng Đêm",year:2023,genres:["Hành động","Kinh dị"],director:"Lê Minh Quân",cast:["Trần Hoàng","Ngọc Anh","Phạm Duy"],description:"Một cựu đặc nhiệm quay lại thành phố cũ để truy tìm tổ chức đã hủy hoại gia đình anh trong những đêm không ánh sáng.",poster:"images/movie1.svg"},
  {id:2,title:"Tình Yêu Mùa Thu",year:2022,genres:["Tình cảm","Chính kịch"],director:"Nguyễn Thu Hà",cast:["Lan Phương","Quốc Bảo"],description:"Hai người xa lạ gặp nhau trên chuyến tàu cuối thu và cùng khám phá những điều chưa nói với chính mình.",poster:"images/movie2.svg"},
  {id:3,title:"Tốc Độ Tử Thần",year:2024,genres:["Hành động","Phiêu lưu"],director:"Vũ Đức Thịnh",cast:["Hoàng Long","Mai Chi","Tuấn Kiệt"],description:"Một đội đua phải vượt qua 3.000 km sa mạc trong 48 giờ để cứu người đồng đội bị bắt giữ.",poster:"images/movie3.svg"},
  {id:4,title:"Trạm Dừng Vũ Trụ",year:2025,genres:["Khoa học viễn tưởng","Phiêu lưu"],director:"Đặng Khánh Linh",cast:["Minh Tâm","Gia Hưng"],description:"Phi hành đoàn của một trạm vũ trụ nhận được tín hiệu lạ phát ra từ chính hành tinh quê nhà.",poster:"images/movie4.svg"},
  {id:5,title:"Căn Nhà Số 13",year:2021,genres:["Kinh dị","Bí ẩn"],director:"Phan Quốc Việt",cast:["Thu Trang","Bích Ngọc","Văn Toàn"],description:"Gia đình nhỏ chuyển vào căn nhà giá rẻ và dần phát hiện lý do không ai muốn ở lại.",poster:"images/movie5.svg"},
  {id:6,title:"Hài Kịch Cuối Tuần",year:2023,genres:["Hài","Tình cảm"],director:"Bùi Anh Tú",cast:["Hồng Vân","Đức Thịnh"],description:"Ba người bạn thân cùng thuê một căn nhà ven biển và mọi kế hoạch nghỉ ngơi đều đổ vỡ theo cách khó tin.",poster:"images/movie6.svg"},
  {id:7,title:"Thám Tử Sương Mù",year:2020,genres:["Bí ẩn","Chính kịch"],director:"Hoàng Thị Mai",cast:["Văn Hậu","Kim Oanh"],description:"Một thám tử về hưu bị cuốn lại vào vụ án mất tích chưa có lời giải suốt hai mươi năm.",poster:"images/movie7.svg"},
  {id:8,title:"Tiếng Gọi Đại Ngàn",year:2024,genres:["Phiêu lưu","Chính kịch"],director:"Trương Hải Đăng",cast:["Y Linh","Tâm Nguyễn","Bảo Long"],description:"Một nhà sinh thái học theo dấu chân người dân bản địa để bảo vệ khu rừng nguyên sinh cuối cùng.",poster:"images/movie8.svg"},
  {id:9,title:"Tia Chớp Xanh",year:2022,genres:["Hành động","Khoa học viễn tưởng"],director:"Lý Gia Bảo",cast:["Hải Nam","Thảo Vy"],description:"Cô gái nhận được năng lực điều khiển điện và trở thành mục tiêu của một tập đoàn công nghệ.",poster:"images/movie9.svg"},
  {id:10,title:"Thanh Xuân Của Chúng Ta",year:2021,genres:["Tình cảm","Hài"],director:"Nguyễn Thu Hà",cast:["Khánh Vy","Đình Phong"],description:"Buổi họp lớp sau mười năm khiến những tình cảm tưởng đã ngủ yên bỗng thức dậy.",poster:"images/movie10.svg"}
];

const grid = document.getElementById("movieGrid");
const genreList = document.getElementById("genreList");
const searchInput = document.getElementById("search");
const countEl = document.getElementById("count");
const state = { keyword: "", genres: new Set() };

// Bỏ dấu để tìm kiếm tiếng Việt thân thiện hơn
const normalize = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

function renderMovies(list) {
  grid.innerHTML = "";
  countEl.textContent = `Hiển thị ${list.length}/${movies.length} phim`;
  if (!list.length) {
    grid.innerHTML = '<p class="empty">Không có phim phù hợp. Hãy thử đổi từ khóa hoặc bỏ bớt thể loại.</p>';
    return;
  }
  list.forEach(m => {
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.innerHTML = `<img src="${m.poster}" alt="Poster ${m.title}" loading="lazy">
      <div class="card-info"><h3>${m.title}</h3><span>${m.year}</span></div>`;
    card.addEventListener("click", () => openModal(m));
    grid.appendChild(card);
  });
}

function renderGenres() {
  const genres = [...new Set(movies.flatMap(m => m.genres))].sort((a, b) => a.localeCompare(b, "vi"));
  genres.forEach(g => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="checkbox" value="${g}"> ${g}`;
    label.querySelector("input").addEventListener("change", e => {
      e.target.checked ? state.genres.add(g) : state.genres.delete(g);
      applyFilters();
    });
    genreList.appendChild(label);
  });
}

// Lọc đồng thời: thể loại (thuộc ít nhất 1 thể loại đã chọn) VÀ tên chứa từ khóa
function applyFilters() {
  const kw = normalize(state.keyword.trim());
  const result = movies.filter(m =>
    (state.genres.size === 0 || m.genres.some(g => state.genres.has(g))) &&
    normalize(m.title).includes(kw)
  );
  renderMovies(result);
}

function debounce(fn, delay = 400) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}
searchInput.addEventListener("input", debounce(e => { state.keyword = e.target.value; applyFilters(); }, 400));

document.getElementById("clearBtn").addEventListener("click", () => {
  state.keyword = ""; state.genres.clear(); searchInput.value = "";
  genreList.querySelectorAll("input").forEach(c => c.checked = false);
  applyFilters();
});

// Modal
const modal = document.getElementById("modal");
let lastFocus = null;
function openModal(m) {
  lastFocus = document.activeElement;
  document.getElementById("mPoster").src = m.poster;
  document.getElementById("mPoster").alt = "Poster " + m.title;
  document.getElementById("mTitle").textContent = m.title;
  document.getElementById("mMeta").textContent = `${m.year} - ${m.genres.join(", ")}`;
  document.getElementById("mDesc").textContent = m.description;
  document.getElementById("mDir").textContent = m.director;
  document.getElementById("mCast").textContent = m.cast.join(", ");
  modal.hidden = false;
  document.getElementById("closeModal").focus();
}
function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// Light/Dark mode + localStorage
const toggle = document.getElementById("themeToggle");
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
if (saved === "dark") { document.body.classList.add("dark-mode"); toggle.checked = true; }
toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode", toggle.checked);
  try { localStorage.setItem("theme", toggle.checked ? "dark" : "light"); } catch (e) {}
});

renderGenres();
applyFilters();
