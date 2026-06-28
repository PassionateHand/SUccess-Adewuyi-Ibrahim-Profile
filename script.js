
    // mobile nav toggle
    const navToggle = document.getElementById("navToggle");
    const navMobile = document.getElementById("navMobile");
    navToggle.addEventListener("click", () => {
      const open = navMobile.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navMobile.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navMobile.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }),
    );

    // scroll reveal
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const revealEls = document.querySelectorAll(".reveal");
    if (reduceMotion) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 },
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // skill bar fill on view
    const fills = document.querySelectorAll(".skill-fill");
    if ("IntersectionObserver" in window) {
      const fillIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              el.style.width = el.dataset.fill + "%";
              fillIo.unobserve(el);
            }
          });
        },
        { threshold: 0.3 },
      );
      fills.forEach((el) => fillIo.observe(el));
    } else {
      fills.forEach((el) => (el.style.width = el.dataset.fill + "%"));
    }





    // practice 


    // for(i ) 