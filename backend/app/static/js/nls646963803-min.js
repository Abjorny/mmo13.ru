document.addEventListener("click", clickEventDropdownCancel, true);


setEventDropdown();
setEventSpoiler();
lazyCreate();
var menuDropdown = null;
function zajax(settings) {
  var type = settings.type;
  var url = settings.url;
  var data = null;
  if (settings.data !== undefined) data = settings.data;
  var async = true;
  if (settings.async !== undefined) async = settings.async;
  var dataType = false;
  if (settings.dataType !== undefined) dataType = settings.dataType;
  var success = null;
  if (settings.success !== undefined) success = settings.success;
  var error = null;
  if (settings.error !== undefined) error = settings.error;
  var xhr = new XMLHttpRequest();
  xhr.open(type, url, async);
  xhr.setRequestHeader("X-Requested-With", "XMLHttpRequest");
  if (type == "POST" || type == "DELETE") {
    let csrfParam = getCsrfParam();
    let csrfToken = getCsrfToken();
    if (csrfToken !== null) {
      data[csrfParam] = csrfToken;
    }
  }
  xhr.onload = function () {
    if (xhr.status != 200) {
      if (error !== null) error(xhr.statusText);
    } else {
      try {
        let resp = JSON.parse(xhr.response);
        if (resp.error !== undefined) {
          if (error !== null) error(resp.error);
        } else {
          if (success !== null) success(xhr.response);
        }
      } catch (e) {
        if (success !== null) success(xhr.response);
      }
    }
  };
  xhr.onerror = function () {
    if (error !== null) error("Запрос не удался");
  };
  if (dataType == "json") {
    JSON.stringify(data);
    var fd = new FormData();
    for (var key in data) {
      fd.append(key, data[key]);
    }
    xhr.send(fd);
    return;
  }
  if (Array.isArray(data)) {
    var fd = new FormData();
    for (var key in data) {
      fd.append(key, data[key]);
    }
    xhr.send(fd);
    return;
  }
  xhr.send(data);
}
function getUserId() {
  var user = document.querySelector('meta[name="id_user"]');
  if (user === null) {
    return null;
  }
  if (typeof user != "undefined") {
    const number = parseInt(user.content);
    if (!isNaN(number)) {
      return number;
    }
  }
  return null;
}
function getUserIsModerator() {
  var moderator = document.querySelector('meta[name="moderator"]');
  if (moderator === null) {
    return false;
  }
  if (typeof moderator != "undefined") {
    if (moderator.content == 1) {
      return true;
    }
  }
  return false;
}
function getMetaSAD() {
  var m = document.querySelector('meta[name="sad"]');
  if (m === null) {
    return null;
  }
  if (typeof m != "undefined") {
    return m.content;
  }
  return null;
}
function getMetaM() {
  var m = document.querySelector('meta[name="m"]');
  if (m === null) {
    return null;
  }
  if (typeof m != "undefined") {
    return m.content;
  }
  return null;
}
function getMetaId() {
  var m = document.querySelector('meta[name="id"]');
  if (m === null) {
    return null;
  }
  if (typeof m != "undefined") {
    return m.content;
  }
  return null;
}
function getMetaIdCreator() {
  var m = document.querySelector('meta[name="id_creator"]');
  if (m === null) {
    return null;
  }
  if (typeof m != "undefined") {
    return m.content;
  }
  return null;
}
function getCsrfParam() {
  var m = document.querySelector('meta[name="csrf-param"]');
  if (m === null) {
    return null;
  }
  if (typeof m != "undefined") {
    return m.content;
  }
  return null;
}
function getCsrfToken() {
  var m = document.querySelector('meta[name="csrf-token"]');
  if (m === null) {
    return null;
  }
  if (typeof m != "undefined") {
    return m.content;
  }
  return null;
}
function prepareUserButtons(id) {
  if (getUserId() == id) {
    document.getElementById("b_addmessage").classList.add("hide");
  } else {
    document.getElementById("b_edit").classList.add("hide");
  }
}
function social_copy_href(url) {
  let dummy = document.createElement("input");
  document.body.appendChild(dummy);
  dummy.value = url;
  dummy.select();
  try {
    document.execCommand("copy");
  } catch (err) {
    console.log("Копирование не удалось");
  }
  document.body.removeChild(dummy);
}
function menu_show_social_mobile(e) {
  var title = document.title;
  var url = window.location.href;
  var text = "";
  if (navigator.share !== undefined) {
    navigator.share({ title, text, url });
  } else {
    toggleDropdown(e);
  }
  return false;
}
function social_group_close_click() {
  localStorage.setItem("social_group_close", "1");
  document.getElementById("social_menu").classList.remove("guest");
  return true;
}
function setEventDropdown(el = null) {
  var b;
  if (el === null) {
    b = document.getElementsByClassName("ddbutton");
  } else {
    b = el.getElementsByClassName("ddbutton");
  }
  for (let i = 0; i < b.length; i++) {
    setEventDropdownEl(b[i]);
  }
}
function setEventDropdownEl(el) {
  el.addEventListener("click", clickEventDropdown);
}
function clickEventDropdownCancel(e) {
  if (menuDropdown) {
    menuDropdown.classList.remove("active");
  }
}
function clickEventDropdown(e) {
  var el = e.target;
  while (!el.classList.contains("ddbutton")) {
    el = el.parentNode;
    if (!el) return;
  }
  toggleDropdown(el);
}
function toggleDropdown(el) {
  do {
    el = el.parentNode;
    if (!el) return;
  } while (!el.classList.contains("dropdown"));
  el.classList.toggle("active");
  if (el.classList.contains("active")) {
    menuDropdown = el;
  } else {
    menuDropdown = null;
  }
}
function setEventSpoiler() {
  var b = document.getElementsByClassName("spbutton");
  var i;
  for (i = 0; i < b.length; i++) {
    b[i].addEventListener("click", clickEventSpoiler, true);
  }
}
function clickEventSpoiler(e) {
  var el = e.target;
  while (!el.classList.contains("spbutton")) {
    el = el.parentNode;
    if (!el) return;
  }
  toggleSpoiler(el);
}
function toggleSpoiler(el) {
  do {
    el = el.parentNode;
    if (!el) return;
  } while (!el.classList.contains("spoiler"));
  el.classList.toggle("active");
}
function lazyCreate() {
  var lazyloadImages;
  if ("IntersectionObserver" in window) {
    lazyloadImages = document.querySelectorAll(".lazy");
    var imageObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var image = entry.target;
          image.src = image.dataset.src;
          image.classList.remove("lazy");
          imageObserver.unobserve(image);
        }
      });
    });
    lazyloadImages.forEach(function (image) {
      imageObserver.observe(image);
    });
  } else {
    var lazyloadThrottleTimeout;
    lazyloadImages = document.querySelectorAll(".lazy");
    function lazyload() {
      if (lazyloadThrottleTimeout) {
        clearTimeout(lazyloadThrottleTimeout);
      }
      lazyloadThrottleTimeout = setTimeout(function () {
        var scrollTop = window.pageYOffset;
        lazyloadImages.forEach(function (img) {
          if (img.offsetTop < window.innerHeight + scrollTop) {
            img.src = img.dataset.src;
            img.classList.remove("lazy");
          }
        });
        if (lazyloadImages.length == 0) {
          document.removeEventListener("scroll", lazyload);
          window.removeEventListener("resize", lazyload);
          window.removeEventListener("orientationChange", lazyload);
        }
      }, 20);
    }
    document.addEventListener("scroll", lazyload);
    window.addEventListener("resize", lazyload);
    window.addEventListener("orientationChange", lazyload);
  }
}
function getCookie(name) {
  let matches = document.cookie.match(
    new RegExp(
      "(?:^|; )" +
        name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, "\\$1") +
        "=([^;]*)",
    ),
  );
  return matches ? decodeURIComponent(matches[1]) : null;
}
function setCookie(name, value, options = {}) {
  options = { path: "/", ...options };
  if (options.expires instanceof Date) {
    options.expires = options.expires.toUTCString();
  }
  let updatedCookie =
    encodeURIComponent(name) + "=" + encodeURIComponent(value);
  for (let optionKey in options) {
    updatedCookie += "; " + optionKey;
    let optionValue = options[optionKey];
    if (optionValue !== true) {
      updatedCookie += "=" + optionValue;
    }
  }
  document.cookie = updatedCookie;
}
function getRandom(min, max) {
  let rand = Math.floor(
    Math.random() * Math.floor(parseInt(max) - parseInt(min) + 1),
  );
  return parseInt(rand) + parseInt(min);
}
function WordSuffix(number, titles) {
  cases = [2, 0, 1, 1, 1, 2];
  number = Math.abs(number);
  return titles[
    number % 100 > 4 && number % 100 < 20
      ? 2
      : cases[number % 10 < 5 ? number % 10 : 5]
  ];
}
function escapeHtml(text) {
  var map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, function (m) {
    return map[m];
  });
}
if (document.getElementById("scrollable_container") !== null) {
  if (document.getElementById("sidebar").offsetTop < 100) {
    window.addEventListener("scroll", function () {
      scrollableBlockScroll();
    });
    scrollableBlockScroll();
  }
}
function scrollableBlockScroll() {
  let sidebarTop = document.getElementById("sidebar").offsetTop;
  let scrollable = document.getElementById("scrollable");
  let top = document.documentElement.scrollTop;
  let pip = document.getElementById("after_content").offsetTop;
  let pips = document.getElementById("scrollable_container").offsetTop;
  let height = document.getElementById("scrollable").offsetHeight;
  let content = document.getElementById("content_container");
  let rect = content.getBoundingClientRect();
  let offset = rect.top + window.scrollY;
  if (sidebarTop < 100 && top - offset > pips && top < pip - height - offset) {
    scrollable.classList.add("scr_fixed");
    scrollable.classList.remove("scr_fixed_bottom");
  } else if (sidebarTop < 100 && top >= pip - height - offset - sidebarTop) {
    scrollable.classList.remove("scr_fixed");
    scrollable.classList.add("scr_fixed_bottom");
  } else {
    scrollable.classList.remove("scr_fixed");
    scrollable.classList.remove("scr_fixed_bottom");
  }
}
let g_ias_element = null;
let g_ias_pause = false;
function isElementInViewport(el, start_name) {
  if (el === null) {
    g_ias_element = getIasElement(start_name);
    return false;
  }
  let rect = el.getBoundingClientRect();
  return (
    rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom > 0
  );
}
function getIasElement(item_name) {
  let elements = document.getElementsByClassName(item_name);
  let el = null;
  if (elements.length > 0) {
    el = elements[0];
  }
  return el;
}
function replaceIasList(item_name, a_name) {
  if (g_ias_pause === false) {
    let el = g_ias_element;
    if (isElementInViewport(el, item_name) === true) {
      g_ias_pause = true;
      let a = el.getElementsByClassName(a_name);
      let url = a[0].href;
      let title = a[0].textContent;
      let data = { ias: 1 };
      zajax({
        type: "POST",
        url: url,
        cache: false,
        data: data,
        dataType: "json",
        success: function (html) {
          el.outerHTML = html;
          g_ias_pause = false;
          setEventDropdown();
          lazyCreate();
          g_ias_element = getIasElement(item_name);
        },
        error: function (msg) {
          g_ias_pause = false;
        },
      });
    }
  }
}
window.addEventListener(
  "load",
  function () {
    if (document.documentElement.clientWidth > 1320) {
      document.getElementById("toplink").innerHTML =
        '<svg viewBox="0 0 9 7" width="100%" height="100%"><path d="M1 6l3.5-4L8 6"></path></svg>';
      document.getElementById("toplink").onclick = function () {
        topLinkClick();
      };
      window.addEventListener("scroll", function () {
        topLinkScroll();
      });
      topLinkScroll();
    }
  },
  true,
);
function topLinkClick() {
  window.scrollTo(0, 0);
}
function topLinkScroll() {
  let toplink = document.getElementById("toplink");
  let totalContentWidth = document.getElementById("content").clientWidth;
  let totalTopLinkWidth = 40;
  let h =
    document.documentElement.clientWidth / 2 -
    totalContentWidth / 2 -
    totalTopLinkWidth;
  toplink.classList.toggle;
  if (pageYOffset < document.documentElement.clientHeight || h < 0) {
    toplink.classList.add("hide");
  } else {
    toplink.classList.remove("hide");
  }
}
window.addEventListener("load", function () {});
function colorThemeOpen() {
  colorThemeDarkClick();
}
function colorThemeGetData() {
  var ct = JSON.parse(localStorage.getItem("m13_color_theme"));
  if (ct === null || !ct.hasOwnProperty("dark")) {
    ct = { dark: 0, s: 0 };
  }
  return ct;
}
function colorThemeDarkClick() {
  let ct = colorThemeGetData();
  if (ct.dark === 1) {
    ct.dark = 0;
  } else {
    ct.dark = 1;
  }
  localStorage.setItem("m13_color_theme", JSON.stringify(ct));
  colorThemeDarkShow();
  return true;
}
function colorThemeSClick() {
  var ct = colorThemeGetData();
  if (ct.s === 1) {
    ct.s = 0;
  } else {
    ct.s = 1;
  }
  localStorage.setItem("m13_color_theme", JSON.stringify(ct));
  colorThemeDarkShow();
  return true;
}
function colorThemeDarkShow() {
  var ct = colorThemeGetData();
  var body = document.body;
  if (ct.dark === 1) {
    body.classList.add("dark");
  } else {
    body.classList.remove("dark");
  }
  if (ct.s === 1) {
    body.classList.add("s");
  } else {
    body.classList.remove("s");
  }
}
bnrShowBranding();
function bnrIsShowAd() {
  let b = document.getElementById("yandex_rtb_R-A-333444");
  if (b === null) return true;
  return !(b.offsetHeight === 0);
}
function bnrShowBranding() {
  if (document.getElementById("container3") === null) return;
  if (
    document.location.href === "http://mmo13.local/news?local_test" ||
    document.location.href === "https://mmo13.ru/news?local_test"
  ) {
    zajax({
      type: "GET",
      url: "/action/branding/gettesturl",
      dataType: "json",
      success: function (data) {
        bnrFull(
          6,
          "/images/b/f/test/full_d.jpg?" + Date.now(),
          "/images/b/f/test/full_p.jpg?" + Date.now(),
          "/images/b/f/test/full_m.jpg?" + Date.now(),
          data,
          "pr",
        );
      },
    });
  }
}
function bnrFull(type, image_d, image_p, image_m, href, classname = "default") {
  if (document.documentElement.clientWidth >= 1024) {
    if (type === 6) {
      let el_into;
      el_into = document.getElementById("container3");
      let el_shift = document.getElementById("bnr-background-shift");
      el_shift.setAttribute("style", "padding-top:200px");
      let block = document.createElement("div");
      block.classList.add("bnr-background-" + classname);
      block.id = "bnr-background-" + classname;
      block.classList.add("type6");
      block.classList.add(classname);
      block.setAttribute(
        "style",
        'background-image:url("' +
          image_d +
          '");background-repeat: no-repeat; background-position: 50% 0px;position: fixed;overflow: hidden;top: 0;width: 100%;height: 100%;left: 0;cursor:pointer;margin-top: 64px;',
      );
      el_into.outerHTML =
        '<div id="container3" class="fjdeur"></div>' + block.outerHTML;
      document
        .getElementById("bnr-background-" + classname)
        .addEventListener("click", function (e) {
          bnrFullClick(href, classname);
        });
      document
        .getElementById("top")
        .setAttribute("style", "position:fixed;top:0;left:0;right:0;");
      el_shift.classList.add("type6");
      el_shift.classList.add(classname);
    }
    if (type === 7) {
      let el_into;
      el_into = document.getElementById("container3");
      let el_shift = document.getElementById("bb-shift");
      let block = document.createElement("div");
      block.classList.add("bb");
      block.id = "bb";
      block.classList.add("type7");
      block.classList.add(classname);
      block.setAttribute(
        "style",
        'background-image:url("' +
          image_d +
          '");background-repeat: no-repeat; background-position: 50% 0px;position: fixed;overflow: hidden;top: 0;width: 100%;height: 100%;left: 0;cursor:pointer;margin-top: 64px;',
      );
      el_into.outerHTML =
        '<div id="container3" class="fjdeur"></div>' + block.outerHTML;
      document.getElementById("bb").addEventListener("click", function (e) {
        bnrFullClick(href, classname);
      });
      document
        .getElementById("top")
        .setAttribute("style", "position:fixed;top:0;left:0;right:0;");
      el_shift.classList.add("type7");
      el_shift.classList.add(classname);
    }
    if (type == 0) {
      let bnr = document.getElementById("page");
      bnr.addEventListener(
        "click",
        function (e) {
          if (e.target.id == "page" || e.target.id == "container3") {
            bnrFullClick(href);
          } else {
            e.stopPropagation();
          }
        },
        false,
      );
      bnr.classList.add("bnr");
      bnr.classList.add("type" + type);
      bnr.setAttribute(
        "style",
        'background-image:url("' + image_d + '");cursor: pointer;',
      );
      console.log(document.location.href);
    }
  } else {
    if (image_p != null && image_m != null) {
      if (type == 1 || type == 3) {
        var bnr = document.getElementById("container3");
        bnr.onclick = function () {
          bnrFullClick(href);
        };
        bnr.classList.toggle("bnr");
        if (document.documentElement.clientWidth > 512) {
          bnr.setAttribute(
            "style",
            'background-image:url("' + image_p + '");cursor: pointer;',
          );
        } else {
          bnr.setAttribute(
            "style",
            'background-image:url("' + image_m + '");cursor: pointer;',
          );
        }
      }
      if (type == 2 || type == 4 || type == 6) {
        var bnr = document.getElementById("bnr-background-shift");
        bnr.onclick = function () {
          bnrFullClick(href);
        };
        bnr.classList.toggle("bnr");
        if (document.documentElement.clientWidth > 512) {
          bnr.setAttribute(
            "style",
            'background-image:url("' +
              image_p +
              '");cursor: pointer;height: 200px;background-position-x: center;',
          );
        } else {
          bnr.setAttribute(
            "style",
            'background-image:url("' +
              image_m +
              '");cursor: pointer;height: 200px;background-position-x: center;',
          );
        }
      }
    }
  }
}
function bnrFullClick(href, classname = "none") {
  let link;
  link = href;
  var local = document.getElementById("local");
  if (local !== null) {
    alert("Переход по ссылке " + link);
  } else {
    var win = window.open(link, "_blank");
    win.focus();
    ga("send", "event", "outbound", "click", link);
    yaCounter23288863.reachGoal("outbound_click");
    ym(23288863, "reachGoal", "outbound_click_" + classname);
  }
}
