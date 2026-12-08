document.addEventListener("DOMContentLoaded", () => {
  const gatekeeper = document.getElementById("gatekeeper");
  const gateBtns = document.querySelectorAll(".gate-btn");
  const gateAlert = document.getElementById("gateAlert");
  const alertGif = document.getElementById("alertGif");
  const alertMsg = document.getElementById("alertMsg");

  const correctGif =
    "https://i.pinimg.com/originals/b7/c6/4a/b7c64aca651271c52087f58276bd1de1.gif";
  const wrongGif =
    "https://i.pinimg.com/originals/59/4f/99/594f995748f0463a8c61c1c593510815.gif";

  // SFX for verification
  const correctSfx = new Audio("style/question/correct.mp3");
  const wrongSfx = new Audio("style/question/wrong.mp3");

  if (gatekeeper && gateAlert) {
    gateBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const answer = btn.getAttribute("data-answer");
        const card = gatekeeper.querySelector(".gate-card");

        if (answer === "D") {
          btn.classList.add("correct");
          if (card) card.classList.add("blur-all");
          if (alertGif) alertGif.src = correctGif;
          alertMsg.innerText = "Chào mừng trở lại!";
          gateAlert.className = "gate-alert success show";

          // SFX and Music Start
          correctSfx.play();
          playSongAtIndex(0); // Start the first song in bgMusic

          setTimeout(() => {
            gatekeeper.classList.add("fade-out");
            document.body.style.overflow = "auto";
            setTimeout(() => gatekeeper.remove(), 1000);
          }, 1800);
        } else {
          btn.classList.add("wrong");
          if (card) card.classList.add("blur-all");
          if (alertGif) alertGif.src = wrongGif;
          alertMsg.innerText = "Bạn không phải là thành viên của lớp này";
          gateAlert.className = "gate-alert error show";

          // Play Wrong SFX
          wrongSfx.play();

          setTimeout(() => {
            gateAlert.classList.remove("show");
            btn.classList.remove("wrong");
            if (card) card.classList.remove("blur-all");
          }, 2000);
        }
      });
    });
  }
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");

  burger.addEventListener("click", () => {
    navLinks.classList.toggle("nav-active");
    burger.classList.toggle("toggle");
  });

  const links = document.querySelectorAll(".nav-links li a");
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("nav-active");
      burger.classList.remove("toggle");
    });
  });

  const memberGrid = document.getElementById("memberGrid");
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  const members = [
    {
      name: "Lê Văn Đức Anh",
      nickname: "Đức Lương",
      quote: "Tuổi trẻ đẹp nhất khi dám theo đuổi điều mình tin tưởng.",
      img: "style/img/ThanhVien/1-LeVanDucAnh.jpg",
      hobbies: "Âm nhạc, Du lịch",
      message: "Chúc cả lớp thành công!",
    },
    {
      name: "Nguyễn Vũ Quốc Bảo",
      nickname: "Bảo béo",
      quote: "Mỗi ngày là một cơ hội mới.",
      img: "style/img/ThanhVien/2-NguyenVuQuocBao.jpg",
      hobbies: "Bóng đá, Game",
      message: "Mãi nhớ những ngày tháng học trò!",
    },
    {
      name: "Đỗ Mạnh Cường",
      nickname: "Cường Tuy",
      quote: "Không ngừng cố gắng.",
      img: "style/img/ThanhVien/3-DoManhCuong.jpg",
      hobbies: "Đọc sách, Thể thao",
      message: "Chúc mọi người đạt được ước mơ!",
    },
    {
      name: "Nguyễn Đình Duy",
      nickname: "Duy A",
      quote: "Sống hết mình cho tuổi trẻ.",
      img: "style/img/ThanhVien/4-NguyenDinhDuy.jpg",
      hobbies: "Du lịch, Game",
      message: "Hẹn gặp lại ở những chặng đường mới!",
    },
    {
      name: "Nguyễn Đình Duy",
      nickname: "Duy B",
      quote: "Nỗ lực hôm nay, thành công ngày mai.",
      img: "style/img/ThanhVien/5-NguyenDinhDuy.jpg",
      hobbies: "Bóng đá, Âm nhạc",
      message: "Mãi là một phần của thanh xuân!",
    },
    {
      name: "Lê Đại Dương",
      nickname: "Dương Vật",
      quote: "Đi xa để trưởng thành.",
      img: "style/img/ThanhVien/6-LeDaiDuong.jpg",
      hobbies: "Cafe, Chụp ảnh",
      message: "Chúc lớp mình luôn vui vẻ!",
    },
    {
      name: "Phùng Trọng Đại",
      nickname: "Đại Khái",
      quote: "Kiên trì sẽ dẫn đến thành công.",
      img: "style/img/ThanhVien/7-PhungTrongDai.jpg",
      hobbies: "Đá bóng, Đọc sách",
      message: "Đừng quên nhau nhé!",
    },
    {
      name: "Đặng Quang Đạo",
      nickname: "Đạo Dụ",
      quote: "Hôm nay tốt hơn hôm qua.",
      img: "style/img/ThanhVien/8-DangQuangDao.jpg",
      hobbies: "Nghe nhạc, Du lịch",
      message: "Thanh xuân thật đẹp!",
    },
    {
      name: "Nguyễn Công Đạt",
      nickname: "Đạt",
      quote: "Nỗ lực tạo nên khác biệt.",
      img: "style/img/ThanhVien/9-NguyenCongDat.jpg",
      hobbies: "Bóng rổ, Chụp ảnh",
      message: "Chúc các bạn thi thật tốt!",
    },
    {
      name: "Nguyễn Tiến Đông",
      nickname: "Đông Biển",
      quote: "Tin vào bản thân mình.",
      img: "style/img/ThanhVien/10-NguyenTienDong.jpg",
      hobbies: "Game, Âm nhạc",
      message: "Mong mọi người luôn hạnh phúc!",
    },
    {
      name: "Nguyễn Thành Đức",
      nickname: "Đức Cớp",
      quote: "Không gì là không thể.",
      img: "style/img/ThanhVien/11-NguyenThanhDuc.jpg",
      hobbies: "Bóng đá, Chụp ảnh",
      message: "Mãi là bạn tốt nhé!",
    },
    {
      name: "Nguyễn Thị Hương Giang",
      nickname: "Giang Bự",
      quote: "Hãy luôn mỉm cười.",
      img: "style/img/ThanhVien/12-NguyenThiHuongGiang.jpg",
      hobbies: "Đọc sách, Cafe",
      message: "Chúc cả lớp thành công!",
    },
    {
      name: "Phạm Hương Giang",
      nickname: "Hương bé",
      quote: "Thanh xuân là những kỷ niệm đẹp.",
      img: "style/img/ThanhVien/13-PhamHuongGiang.jpg",
      hobbies: "Nghe nhạc, Vẽ",
      message: "Hẹn gặp lại mọi người!",
    },
    {
      name: "Phạm Hải Hà",
      nickname: "Hà béo",
      quote: "Sống trọn từng phút giây.",
      img: "style/img/ThanhVien/14-PhamHaiHa.jpg",
      hobbies: "Du lịch, Chụp ảnh",
      message: "Cảm ơn vì tất cả!",
    },
    {
      name: "Hoàng Minh Hải",
      nickname: "Hải cường",
      quote: "Ước mơ là để thực hiện.",
      img: "style/img/ThanhVien/15-HoangMinhHai.jpg",
      hobbies: "Bóng đá, Game",
      message: "Chúc mọi người thành công!",
    },
    {
      name: "Nguyễn Trọng Hiếu",
      nickname: "Hiếu",
      quote: "Cố gắng không bao giờ thừa.",
      img: "style/img/ThanhVien/16-NguyenTrongHieu.jpg",
      hobbies: "Thể thao, Âm nhạc",
      message: "Mãi nhớ lớp mình!",
    },
    {
      name: "Phạm Trọng Hiếu",
      nickname: "Hiếu Toi",
      quote: "Tin tưởng vào chính mình.",
      img: "style/img/ThanhVien/17-PhamTrongHieu.jpg",
      hobbies: "Game, Đá bóng",
      message: "Chúc cả lớp đỗ NV1!",
    },
    {
      name: "Nguyễn Đức Hùng",
      nickname: "Hùng Quảng",
      quote: "Luôn tiến về phía trước.",
      img: "style/img/ThanhVien/18-NguyenDucHung.jpg",
      hobbies: "Công nghệ, Du lịch",
      message: "Hẹn ngày gặp lại!",
    },
    {
      name: "Nguyễn Quang Huy",
      nickname: "Huy Vụ",
      quote: "Đừng bỏ cuộc.",
      img: "style/img/ThanhVien/19-NguyenQuangHuy.jpg",
      hobbies: "Bóng đá, Cafe",
      message: "Chúc mọi người thành công!",
    },
    {
      name: "Nguyễn Thị Huyền",
      nickname: "Huyền",
      quote: "Mỗi ngày đều đáng giá.",
      img: "style/img/ThanhVien/20-NguyenThiHuyen.jpg",
      hobbies: "Đọc sách, Vẽ",
      message: "Thanh xuân thật tuyệt vời!",
    },
    {
      name: "Nguyễn Duy Khánh",
      nickname: "Khánh Quyết",
      quote: "Tuổi trẻ là hành trình trải nghiệm.",
      img: "style/img/ThanhVien/21-NguyenDuyKhanh.jpg",
      hobbies: "Đá bóng, Du lịch",
      message: "Chúc cả lớp luôn thành công!",
    },
    {
      name: "Phạm Quốc Khánh",
      nickname: "Khiến Khanh",
      quote: "Kiên trì tạo nên thành công.",
      img: "style/img/ThanhVien/22-PhamQuocKhanh.jpg",
      hobbies: "Game, Âm nhạc",
      message: "Mãi nhớ những ngày tháng này!",
    },
    {
      name: "Nguyễn Phạm Thùy Linh",
      nickname: "Thùy Linh",
      quote: "Hãy sống như điều mình mong muốn.",
      img: "style/img/ThanhVien/23-NguyenPhamThuyLinh.jpg",
      hobbies: "Vẽ tranh, Nghe nhạc",
      message: "Chúc mọi người đạt được ước mơ!",
    },
    {
      name: "Nguyễn Thùy Linh",
      nickname: "Linh",
      quote: "Mỗi ngày là một cơ hội mới.",
      img: "style/img/ThanhVien/24-NguyenThuyLinh.jpg",
      hobbies: "Đọc sách, Cafe",
      message: "Hẹn gặp lại ở tương lai!",
    },
    {
      name: "Phạm Khánh Linh",
      nickname: "Khánh Linh",
      quote: "Luôn mỉm cười với cuộc sống.",
      img: "style/img/ThanhVien/25-PhamKhanhLinh.jpg",
      hobbies: "Du lịch, Chụp ảnh",
      message: "Thanh xuân thật đẹp!",
    },
    {
      name: "Lê Minh Lợi",
      nickname: "Lợi Miss",
      quote: "Không gì quý hơn sự cố gắng.",
      img: "style/img/ThanhVien/26-LeMinhLoi.jpg",
      hobbies: "Thể thao, Công nghệ",
      message: "Chúc lớp mình luôn may mắn!",
    },
    {
      name: "Nguyễn Thị Tuyết Mai",
      nickname: "Tuyết Mai",
      quote: "Hạnh phúc đến từ những điều giản dị.",
      img: "style/img/ThanhVien/27-NguyenThiTuyetMai.jpg",
      hobbies: "Nghe nhạc, Đọc sách",
      message: "Cảm ơn vì đã đồng hành cùng nhau!",
    },
    {
      name: "Ngô Quang Minh",
      nickname: "Minh",
      quote: "Dám nghĩ, dám làm.",
      img: "style/img/ThanhVien/28-NgoQuangMinh.jpg",
      hobbies: "Game, Bóng đá",
      message: "Mãi là bạn tốt nhé!",
    },
    {
      name: "Nguyễn Ngọc Tuấn Minh",
      nickname: "Minh Thẫm",
      quote: "Chặng đường nào cũng có ý nghĩa riêng.",
      img: "style/img/ThanhVien/29-NguyenNgocTuanMinh.jpg",
      hobbies: "Cafe, Du lịch",
      message: "Chúc mọi người luôn thành công!",
    },
    {
      name: "Vũ Thái Minh",
      nickname: "Minh Paris",
      quote: "Hãy tin vào bản thân.",
      img: "style/img/ThanhVien/30-VuThaiMinh.jpg",
      hobbies: "Bóng rổ, Âm nhạc",
      message: "Đừng quên nhau nhé!",
    },
    {
      name: "Nguyễn Hiếu Nghĩa",
      nickname: "Nghĩa",
      quote: "Mọi nỗ lực đều được đền đáp.",
      img: "style/img/ThanhVien/31-NguyenHieuNghia.jpg",
      hobbies: "Công nghệ, Game",
      message: "Hẹn gặp lại ở những thành công mới!",
    },
    {
      name: "Bùi Tiến Phát",
      nickname: "Phát Food",
      quote: "Tiến lên phía trước mỗi ngày.",
      img: "style/img/ThanhVien/32-BuiTienPhat.jpg",
      hobbies: "Đá bóng, Du lịch",
      message: "Chúc cả lớp đạt nguyện vọng mong muốn!",
    },
    {
      name: "Nguyễn Văn Thành",
      nickname: "Thành Công",
      quote: "Ước mơ sẽ thành hiện thực nếu đủ quyết tâm.",
      img: "style/img/ThanhVien/33-NguyenVanThanh.jpg",
      hobbies: "Âm nhạc, Chụp ảnh",
      message: "Thanh xuân mãi là ký ức đẹp!",
    },
    {
      name: "Phạm Thị Phương Thảo",
      nickname: "Phương Thảo",
      quote: "Sống tích cực mỗi ngày.",
      img: "style/img/ThanhVien/34-PhamThiPhuongThao.jpg",
      hobbies: "Đọc sách, Vẽ tranh",
      message: "Chúc mọi người luôn hạnh phúc!",
    },
    {
      name: "Nguyễn Đình Thiện",
      nickname: "Thiện Thiều",
      quote: "Kiên trì là chìa khóa thành công.",
      img: "style/img/ThanhVien/36-NguyenDinhThien.jpg",
      hobbies: "Đá bóng, Cafe",
      message: "Chúc cả lớp thành công trên con đường mới!",
    },
    {
      name: "Đặng Văn Toản",
      nickname: "Toản",
      quote: "Hãy sống một cuộc đời rực rỡ.",
      img: "style/img/ThanhVien/37-DangVanToan.jpg",
      hobbies: "Công nghệ, Du lịch",
      message: "Chúc mọi người đỗ nguyện vọng 1!",
    },
    {
      name: "Trần Phương Trang",
      nickname: "Trang",
      quote: "Mỉm cười với cuộc sống.",
      img: "style/img/ThanhVien/38-TranPhuongTrang.jpg",
      hobbies: "Đọc sách, Cafe",
      message: "Cảm ơn vì đã là thanh xuân của nhau!",
    },
    {
      name: "Vũ Phan Huyền Trang",
      nickname: "Huyền Trang",
      quote: "Thanh xuân là những chuyến đi.",
      img: "style/img/ThanhVien/39-VuPhanHuyenTrang.jpg",
      hobbies: "Du lịch, Chụp ảnh",
      message: "Hẹn gặp lại mọi người ở một ngày gần nhất!",
    },
    {
      name: "Phạm Nguyễn Anh Tú",
      nickname: "Tú Đội",
      quote: "Luôn tiến về phía trước.",
      img: "style/img/ThanhVien/40-PhamNguyenAnhTu.jpg",
      hobbies: "Thể thao, Âm nhạc",
      message: "Chúc các bạn luôn thành công!",
    },
    {
      name: "Nguyễn Thị Khánh Vân",
      nickname: "Khánh Vân",
      quote: "Mỗi ngày đều là một món quà.",
      img: "style/img/ThanhVien/41-NguyenThiKhanhVan.jpg",
      hobbies: "Vẽ tranh, Nghe nhạc",
      message: "Mãi nhớ tuổi học trò!",
    },
    {
      name: "Phạm Hà Vi",
      nickname: "Vi Cá",
      quote: "Sống hết mình với đam mê.",
      img: "style/img/ThanhVien/42-PhamHaVi.jpg",
      hobbies: "Đọc sách, Du lịch",
      message: "Chúc mọi người luôn vui vẻ và thành công!",
    },
  ];

  let currentIndex = 0;
  let isShowingAll = false;

  function getInitialItemsCount() {
    return window.innerWidth <= 768 ? 3 : 6;
  }

  function createMemberCard(m) {
    const card = document.createElement("div");
    card.className = "member-card animate-up";
    card.innerHTML = `
            <div class="member-img-wrapper">
                <img src="${m.img}" alt="${m.name}" loading="lazy">
                <div class="member-overlay">
                    <p class="quote">"${m.quote}"</p>
                    <div class="view-more">Xem chi tiết <i class="fas fa-arrow-right"></i></div>
                </div>
            </div>
            <div class="member-info">
                <div class="name-container">
                    <h3 class="member-name">${m.name}</h3>
                    <h3 class="member-nickname">${m.nickname}</h3>
                </div>
            </div>
        `;
    card.addEventListener("click", () => openProfile(m));
    return card;
  }

  function renderMembers(count, isReset = false) {
    if (isReset) {
      memberGrid.innerHTML = "";
      currentIndex = 0;
      isShowingAll = false;
    }

    const nextItems = members.slice(currentIndex, currentIndex + count);
    nextItems.forEach((m) => {
      const card = createMemberCard(m);
      memberGrid.appendChild(card);
    });

    currentIndex += nextItems.length;
    const initialCount = getInitialItemsCount();
    if (members.length <= initialCount) {
      loadMoreBtn.style.display = "none";
    } else {
      loadMoreBtn.style.display = "inline-block";
      if (currentIndex >= members.length) {
        isShowingAll = true;
        loadMoreBtn.innerHTML = 'Ẩn bớt <i class="fas fa-chevron-up"></i>';
      } else {
        isShowingAll = false;
        loadMoreBtn.innerHTML = 'Xem thêm <i class="fas fa-chevron-down"></i>';
      }
    }
  }

  if (loadMoreBtn) {
    renderMembers(getInitialItemsCount());

    loadMoreBtn.addEventListener("click", () => {
      if (isShowingAll) {
        renderMembers(getInitialItemsCount(), true);
        const membersSection = document.getElementById("members");
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = membersSection.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      } else {
        renderMembers(3);
      }
    });
  }

  function program(delay = 200) {
    (function () {
      const _b = (s) => decodeURIComponent(escape(atob(s)));
      const _d = [
        "QuG6o24gcXV54buBbiB0aHXhu5ljIHbhu4IgRHIuR2lmdGVy",
        "VGlrdG9rOiBodHRwczovL3d3dy50aWt0b2suY29tL0Bkci5naWZ0ZXIzMDY=",
        "R2l0aHViOiBodHRwczovL2dpdGh1Yi5jb20vRHJHaWZ0ZXI=",
      ];

      setTimeout(() => {
        _d.forEach((x) => console.log(_b(x)));
      }, delay);
    })();
  }

  const profileModal = document.getElementById("profileModal");
  const closeProfile = document.querySelector(".close-profile");
  const modalCard = profileModal.querySelector(".modal-card");

  function openProfile(m) {
    document.getElementById("profileImg").src = m.img;
    document.getElementById("profileName").innerText = m.name;
    document.getElementById("profileNickname").innerText = m.nickname;
    document.getElementById("profileHobbies").innerText = m.hobbies;
    document.getElementById("profileMessage").innerText = m.message;

    profileModal.style.display = "flex";
    setTimeout(() => modalCard.classList.add("show"), 10);
  }

  closeProfile.addEventListener("click", () => {
    modalCard.classList.remove("show");
    setTimeout(() => (profileModal.style.display = "none"), 300);
  });

  const galleryGrid = document.getElementById("galleryGrid");
  const galleryImages = [];
  const layoutClasses = ["", "wide", "tall", ""];

  for (let i = 1; i <= 46; i++) {
    const randomClass =
      layoutClasses[Math.floor(Math.random() * layoutClasses.length)];
    galleryImages.push({
      src: `style/img/AnhTapThe/Anh (${i}).jpg`,
      class: randomClass,
    });
  }

  galleryImages.forEach((img) => {
    const item = document.createElement("div");
    item.className = `gallery-item ${img.class}`;
    item.innerHTML = `<img src="${img.src}" alt="Gallery image" loading="lazy">`;
    item.addEventListener("click", () => openLightbox(img.src));
    galleryGrid.appendChild(item);
  });

  setInterval(() => {
    const grid = document.getElementById("galleryGrid");
    const items = document.querySelectorAll(".gallery-item");

    grid.style.opacity = "0";
    grid.style.transform = "scale(0.98)";
    grid.style.transition = "all 0.6s ease-in-out";

    setTimeout(() => {
      items.forEach((item) => {
        item.classList.remove("wide", "tall");
        const newLayout =
          layoutClasses[Math.floor(Math.random() * layoutClasses.length)];
        if (newLayout) item.classList.add(newLayout);
      });

      grid.style.opacity = "1";
      grid.style.transform = "scale(1)";
    }, 600); // Match this with the transition time
  }, 15000);

  // 6. Gallery Lightbox & Reactions
  const modal = document.getElementById("galleryModal");
  const modalImg = document.getElementById("modalImg");
  const closeModal = document.querySelector(".close-modal");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  let currentImgIndex = 0;

  function openLightbox(src) {
    currentImgIndex = galleryImages.findIndex((img) => img.src === src);
    updateModalImage();
    modal.style.display = "flex";
    document.body.style.overflow = "hidden"; // Prevent scrolling
  }

  function updateModalImage() {
    modalImg.style.opacity = "0";
    setTimeout(() => {
      modalImg.src = galleryImages[currentImgIndex].src;
      modalImg.style.opacity = "1";
    }, 150);
  }

  function showNext() {
    currentImgIndex = (currentImgIndex + 1) % galleryImages.length;
    updateModalImage();
  }

  function showPrev() {
    currentImgIndex =
      (currentImgIndex - 1 + galleryImages.length) % galleryImages.length;
    updateModalImage();
  }

  if (nextBtn)
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showNext();
    });
  if (prevBtn)
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showPrev();
    });

  closeModal.onclick = () => {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  };

  window.onclick = (e) => {
    if (e.target == modal) {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }
    if (e.target == profileModal) {
      modalCard.classList.remove("show");
      setTimeout(() => (profileModal.style.display = "none"), 300);
    }
  };

  // Reaction System
  const reactionItems = document.querySelectorAll(".reaction-item");
  let clickCounts = {};
  let holdTimers = {};

  program();

  reactionItems.forEach((item) => {
    const emoji = item.getAttribute("data-emoji");
    clickCounts[emoji] = 0;

    const startContinuousFloating = (x, y) => {
      // Initial one
      createFloatingEmoji(emoji, x, y);
      // Continuous
      item.floatInterval = setInterval(() => {
        createFloatingEmoji(emoji, x, y);
      }, 100);
    };

    const stopContinuousFloating = () => {
      clearInterval(item.floatInterval);
      clearTimeout(holdTimers[emoji]);
    };

    item.addEventListener("mousedown", (e) => {
      startContinuousFloating(e.clientX, e.clientY);

      // Rapid click logic
      clickCounts[emoji]++;
      if (clickCounts[emoji] >= 10) {
        createEmojiRain(emoji);
        clickCounts[emoji] = 0;
      }
      clearTimeout(item.clickTimeout);
      item.clickTimeout = setTimeout(() => {
        clickCounts[emoji] = 0;
      }, 2000);

      // Long press rain logic
      holdTimers[emoji] = setTimeout(() => {
        createEmojiRain(emoji);
      }, 800);
    });

    item.addEventListener("mouseup", stopContinuousFloating);
    item.addEventListener("mouseleave", stopContinuousFloating);

    // Touch support
    item.addEventListener("touchstart", (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      startContinuousFloating(touch.clientX, touch.clientY);
      holdTimers[emoji] = setTimeout(() => {
        createEmojiRain(emoji);
      }, 800);
    });
    item.addEventListener("touchend", stopContinuousFloating);
  });

  function createFloatingEmoji(emoji, x, y) {
    const span = document.createElement("span");
    span.innerText = emoji;
    span.className = "floating-emoji";
    span.style.left = x + "px";
    span.style.top = y + "px";
    span.style.setProperty("--random-x", Math.random() * 100 - 50 + "px");
    span.style.setProperty("--random-rotate", Math.random() * 40 - 20 + "deg");
    document.body.appendChild(span);
    setTimeout(() => span.remove(), 1500);
  }

  function createEmojiRain(emoji) {
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const rain = document.createElement("span");
        rain.innerText = emoji;
        rain.className = "rain-emoji";
        rain.style.left = Math.random() * 100 + "vw";
        rain.style.animationDelay = Math.random() * 1.5 + "s";
        document.body.appendChild(rain);
        setTimeout(() => rain.remove(), 4000);
      }, i * 60);
    }
  }
  const stickyNotes = document.getElementById("stickyNotes");
  const loadMoreGuestbook = document.getElementById("loadMoreGuestbook");
  let guestbookData = [];
  let mobilePageIdx = 0;
  let isDesktopExpanded = false;
  let mobileInterval;

  function getGuestbookMode() {
    return window.innerWidth <= 768 ? "mobile" : "desktop";
  }

  function addNoteDOM(text, isNew = false) {
    const note = document.createElement("div");
    const randomColorIdx = Math.floor(Math.random() * 6) + 1;
    note.className = `sticky-note color-${randomColorIdx} note-appear`;

    let contentHTML = "";
    const trimmedText = text.trim();
    const lastDashIdx = trimmedText.lastIndexOf("-");

    if (lastDashIdx !== -1 && lastDashIdx > trimmedText.length - 25) {
      const content = trimmedText.substring(0, lastDashIdx).trim();
      const signature = trimmedText.substring(lastDashIdx + 1).trim();
      contentHTML = `<p>${content}</p><span class="signature">- ${signature}</span>`;
    } else {
      contentHTML = `<p>${trimmedText}</p>`;
    }

    note.innerHTML = `
            ${contentHTML}
            <i class="fas fa-thumbtack" style="position:absolute; top:10px; right:10px; color:rgba(0,0,0,0.1);"></i>
        `;
    const randomRotate = Math.floor(Math.random() * 20) - 10;
    note.style.transform = `rotate(${randomRotate}deg)`;

    if (isNew) stickyNotes.prepend(note);
    else stickyNotes.appendChild(note);
  }

  function renderGuestbook() {
    if (!stickyNotes) return;
    const mode = getGuestbookMode();
    stickyNotes.innerHTML = "";

    if (mode === "mobile") {
      stickyNotes.classList.remove("collapsed");
      const start = mobilePageIdx % guestbookData.length;
      const note1 = guestbookData[start];
      const note2 = guestbookData[(start + 1) % guestbookData.length];

      if (note1) addNoteDOM(note1);
      if (note2) addNoteDOM(note2);

      loadMoreGuestbook.innerHTML =
        'Thêm lời nhắn khác <i class="fas fa-sync"></i>';
    } else {
      guestbookData.forEach((text) => addNoteDOM(text));
      if (isDesktopExpanded) {
        stickyNotes.classList.remove("collapsed");
        loadMoreGuestbook.innerHTML =
          'Ẩn bớt lời nhắn <i class="fas fa-chevron-up"></i>';
      } else {
        stickyNotes.classList.add("collapsed");
        loadMoreGuestbook.innerHTML =
          'Xem thêm lời nhắn <i class="fas fa-chevron-down"></i>';
      }
    }
  }

  function startMobileCycle() {
    clearInterval(mobileInterval);
    if (getGuestbookMode() === "mobile") {
      mobileInterval = setInterval(() => {
        mobilePageIdx = (mobilePageIdx + 2) % guestbookData.length;
        renderGuestbook();
      }, 5000);
    }
  }

  fetch("style/guestbook.txt")
    .then((res) => res.text())
    .then((data) => {
      guestbookData = data
        .trim()
        .split("\n")
        .filter((line) => line.trim());
      renderGuestbook();
      startMobileCycle();
    })
    .catch((err) => console.error("Could not load guestbook.txt", err));

  window.addEventListener("resize", () => {
    renderGuestbook();
    startMobileCycle();
  });

  if (loadMoreGuestbook) {
    loadMoreGuestbook.addEventListener("click", () => {
      if (getGuestbookMode() === "mobile") {
        mobilePageIdx = (mobilePageIdx + 2) % guestbookData.length;
        renderGuestbook();
        startMobileCycle();
      } else {
        isDesktopExpanded = !isDesktopExpanded;
        renderGuestbook();
      }
    });
  }

  const musicMenu = document.getElementById("musicMenu");
  const musicModal = document.getElementById("musicModal");
  const closeMusic = document.querySelector(".close-music");
  const musicOptions = document.querySelectorAll(".music-option");
  const bgMusic = document.getElementById("bg-music");
  const musicOptionsArray = Array.from(musicOptions);
  let currentSongIdx = 0;

  function playSongAtIndex(index) {
    if (index < 0) index = musicOptionsArray.length - 1;
    if (index >= musicOptionsArray.length) index = 0;

    currentSongIdx = index;
    const option = musicOptionsArray[currentSongIdx];
    const src = option.getAttribute("data-src");
    const img = option.getAttribute("data-img");
    const title = option.querySelector("strong")
      ? option.querySelector("strong").innerText
      : "";

    const currentAlbumArt = document.getElementById("currentAlbumArt");
    const currentSongTitle = document.getElementById("currentSongTitle");
    const mainPlayBtn = document.getElementById("mainPlayBtn");

    musicOptionsArray.forEach((opt) => opt.classList.remove("active"));
    option.classList.add("active");

    bgMusic.src = src;
    bgMusic
      .play()
      .then(() => {
        musicModal.classList.add("playing");
        mainPlayBtn.className = "fas fa-pause";
      })
      .catch((e) => console.log("Playback error:", e));

    if (currentAlbumArt && img) currentAlbumArt.src = img;
    if (currentSongTitle) {
      currentSongTitle.innerText = title;
      currentSongTitle.style.animation = "none";
      currentSongTitle.offsetHeight;
      currentSongTitle.style.animation = "";
    }
  }

  if (musicMenu) {
    musicMenu.addEventListener("click", () => {
      const card = musicModal.querySelector(".modal-card");
      musicModal.style.display = "flex";
      setTimeout(() => card.classList.add("show"), 10);
    });
  }

  if (closeMusic) {
    closeMusic.addEventListener("click", () => {
      const card = musicModal.querySelector(".modal-card");
      card.classList.remove("show");
      setTimeout(() => (musicModal.style.display = "none"), 300);
    });
  }

  musicOptionsArray.forEach((option, index) => {
    option.addEventListener("click", () => {
      playSongAtIndex(index);
    });
  });

  const mainPlayBtn = document.getElementById("mainPlayBtn");
  if (mainPlayBtn) {
    mainPlayBtn.addEventListener("click", () => {
      if (
        !bgMusic.src ||
        bgMusic.src === "" ||
        bgMusic.src.endsWith("index.html") ||
        bgMusic.getAttribute("src") === null
      ) {
        playSongAtIndex(0);
        return;
      }

      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          musicModal.classList.add("playing");
          mainPlayBtn.className = "fas fa-pause";
        });
      } else {
        bgMusic.pause();
        musicModal.classList.remove("playing");
        mainPlayBtn.className = "fas fa-play";
      }
    });
  }

  const prevSongBtn = document.getElementById("prevSongBtn");
  if (bgMusic) {
    bgMusic.addEventListener("ended", () => {
      playSongAtIndex(currentSongIdx + 1);
    });
  }

  const nextSongBtn = document.getElementById("nextSongBtn");

  if (prevSongBtn) {
    prevSongBtn.addEventListener("click", () => {
      playSongAtIndex(currentSongIdx - 1);
    });
  }

  if (nextSongBtn) {
    nextSongBtn.addEventListener("click", () => {
      playSongAtIndex(currentSongIdx + 1);
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === musicModal) {
      const card = musicModal.querySelector(".modal-card");
      card.classList.remove("show");
      setTimeout(() => (musicModal.style.display = "none"), 300);
    }
  });

  const timelineList = document.getElementById("timelineList");
  const loadMoreTimeline = document.getElementById("loadMoreTimeline");
  let timelineData = [];
  let displayedTimelineCount = 0;

  function renderTimelineChunk(count) {
    const nextItems = timelineData.slice(
      displayedTimelineCount,
      displayedTimelineCount + count,
    );
    nextItems.forEach((itemData, index) => {
      const actualIndex = displayedTimelineCount + index;
      const item = document.createElement("div");
      item.className = `timeline-item ${actualIndex % 2 === 0 ? "left" : "right"} animate-up`;
      item.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-card">
                    <span class="date">${itemData.date}</span>
                    <h3>${itemData.title}</h3>
                    <p>${itemData.desc}</p>
                </div>
            `;
      timelineList.appendChild(item);
    });

    displayedTimelineCount += nextItems.length;
    if (displayedTimelineCount >= timelineData.length) {
      loadMoreTimeline.style.display = "none";
    }
  }

  if (timelineList) {
    fetch("style/timeline.txt")
      .then((res) => res.text())
      .then((data) => {
        const lines = data.trim().split("\n");
        timelineData = lines
          .map((line) => {
            const parts = line.split("|").map((p) => p.trim());
            return parts.length >= 3
              ? { date: parts[0], title: parts[1], desc: parts[2] }
              : null;
          })
          .filter((i) => i);

        renderTimelineChunk(4);
      })
      .catch((err) => console.error("Could not load timeline.txt", err));

    loadMoreTimeline.addEventListener("click", () => {
      renderTimelineChunk(4);
    });
  }

  function createParticle() {
    const hero = document.getElementById("home");
    if (!hero) return;
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.background = "rgba(255, 255, 255, 0.4)";
    particle.style.width = Math.random() * 4 + "px";
    particle.style.height = particle.style.width;
    particle.style.borderRadius = "50%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.zIndex = "1";
    particle.style.pointerEvents = "none";

    hero.appendChild(particle);

    const animation = particle.animate(
      [
        { transform: "translateY(0) translateX(0)", opacity: 0 },
        {
          transform: `translateY(-${Math.random() * 100}px) translateX(${Math.random() * 50 - 25}px)`,
          opacity: 0.8,
        },
        {
          transform: `translateY(-${Math.random() * 200}px) translateX(${Math.random() * 100 - 50}px)`,
          opacity: 0,
        },
      ],
      {
        duration: Math.random() * 3000 + 2000,
        easing: "linear",
      },
    );

    animation.onfinish = () => particle.remove();
  }

  setInterval(createParticle, 300);
});
