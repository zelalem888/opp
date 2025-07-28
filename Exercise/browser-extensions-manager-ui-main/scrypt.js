// dark toggle
      function darkMode() {
        document.body.classList.toggle("dark");
        document.querySelector("nav").classList.toggle("nav-dark");
        document.querySelector(".iconMoon").classList.toggle("iconMoon-dark");
        document
          .querySelectorAll("li")
          .forEach((all) => all.classList.toggle("li-dark"));
        document
          .querySelectorAll(".card")
          .forEach((all) => all.classList.toggle("card-dark"));
        document
          .querySelectorAll("button")
          .forEach((all) => all.classList.toggle("button-dark"));
      }
      // All Active Inactive
      let activeList = true;

      document.querySelector(".all").addEventListener("click", (all) => {
        activeList = false;
        all.target.setAttribute("class", "list-active");
        all.target.nextElementSibling.removeAttribute("class", "list-active");
        all.target.parentElement.lastElementChild.removeAttribute(
          "class",
          "list-active"
        );

        document.querySelectorAll("input").forEach((active) => {
          active.parentElement.parentElement.parentElement.style.display = "unset";
        });
      });
      document.querySelector(".active").addEventListener("click", (all) => {
        activeList = false;
        all.target.setAttribute("class", "list-active");
        all.target.nextElementSibling.removeAttribute("class", "list-active");
        all.target.previousElementSibling.removeAttribute(
          "class",
          "list-active"
        );

        document.querySelectorAll("input").forEach((active) => {
          if (active.checked !== true) {
            active.parentElement.parentElement.parentElement.style.display = "none";
          } else {
            active.parentElement.parentElement.parentElement.style.display = "unset";
          }
        });

        activeList = false;
      });
      document.querySelector(".inactive").addEventListener("click", (all) => {
        activeList = false;
        all.target.setAttribute("class", "list-active");
        all.target.previousElementSibling.removeAttribute(
          "class",
          "list-active"
        );
        all.target.parentElement.firstElementChild.removeAttribute(
          "class",
          "list-active"
        );

        document.querySelectorAll("input").forEach((active) => {
          if (active.checked == true) {
            active.parentElement.parentElement.parentElement.style.display = "none";
          } else {
            active.parentElement.parentElement.parentElement.style.display = "unset";
          }
        });
      });

      document.querySelectorAll("button").forEach((buttons)=>{
        buttons.addEventListener("click",()=>{
          buttons.parentElement.parentElement.remove()
        })
      })
      if (activeList == true) {
        document
          .querySelector("ul")
          .firstElementChild.setAttribute("class", "list-active");
      }