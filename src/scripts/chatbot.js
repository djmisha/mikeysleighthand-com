window.setupOwlChatbot = function () {
  let messageCount = 0;

  const genericResponses = [
    "Intriguing question. Mikey's performances blend refined charm with impossible moments—perfect for elevating any gathering.",
    "Ah, you're curious. That's how all great mysteries begin. Mikey specializes in sleight of hand that defies explanation.",
    "A wise inquiry. What makes Mikey's magic unique is the intimacy—cards and coins transforming right before your eyes.",
    "Hmm, let me conjure an answer for you: Mikey brings wonder to private events, weddings, and distinguished gatherings across San Diego or any destination. Travel arrangements available.",
    "Excellent timing for such a question. Mikey's close-up illusions are crafted for those who appreciate artistry over spectacle.",
    "I see you're drawn to the mysterious. Mikey's sleight of hand turns ordinary moments into unforgettable experiences.",
    "A thoughtful question indeed. Every performance is tailored—no two events witness the same impossibilities.",
    "You ask well. Mikey's magic isn't about tricks; it's about creating moments your guests will recount for years.",
    "Interesting... What you're really asking is how to bring true wonder to your event. The answer is simpler than you think.",
    "I sense you're planning something special. Mikey's performances transform gatherings into occasions people remember forever."
  ];

  const farewellResponses = [
    "Ah, I must vanish now—much like one of Mikey's cards. For bookings and genuine mysteries, use the inquiry form. *disappears in a shimmer*",
    "Three exchanges... time for me to pull my disappearing act. Ready to witness real magic? Book Mikey. *fades into shadow*",
    "And with that, I take my leave—a proper magician never overstays. Your next impossible moment awaits... book your event. *vanishes*",
    "Three questions answered, and now I must fly. For Mikey's artistry at your event, you know what to do. *dissolves into moonlight*"
  ];

  const owlResponses = {
    hello: "Good evening. Ready to witness the impossible?",
    hi: "Greetings, seeker of wonder.",
    booking: "To reserve Mikey for your event, simply click the 'Inquire About Your Event' button at the bottom of the page. Fill out the form with your event details—date, venue, and vision. Mikey will follow up personally.",
    pricing: "Investment: $5000 per event. For what you receive—two hours of impossible moments, conversations your guests will repeat for years, and artistry honed over decades—it's exceptional value. True wonder is priceless.",
    price: "Investment: $5000 per event. For what you receive—two hours of impossible moments, conversations your guests will repeat for years, and artistry honed over decades—it's exceptional value. True wonder is priceless.",
    cost: "Investment: $5000 per event. For what you receive—two hours of impossible moments, conversations your guests will repeat for years, and artistry honed over decades—it's exceptional value. True wonder is priceless.",
    magic:
      "True magic isn't about secrets—it's about creating moments that linger. Mikey's sleight of hand does exactly that, right before your eyes.",
    joke: function () {
      const jokes = [
        "Why don't magicians reveal their secrets? They're afraid no one will conjure up a laugh!",
        "What do you call a magician who lost their magic? Ian.",
        "Did you hear about the magician who was walking down the stairs? He tripped and fell into a trick!",
        "Why did the magician become a gardener? They wanted to try their hand at plant-based magic.",
        "How do magicians pay their bills? With trick-le down economics!",
        "A magician was driving down the road... then he turned into a driveway.",
        "What did the magician say when his rabbit disappeared? 'Hare today, gone tomorrow!'",
        "Why did the magician join the construction crew? To learn about building suspense.",
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    },
  };

  const owl = document.querySelector(".owl-chatbot");
  const avatar = document.querySelector(".owl-avatar");
  const chatWindow = document.querySelector(".chat-window");
  const closeChat = document.querySelector(".close-chat");
  const sendBtn = document.querySelector(".send-btn");
  const chatInput = document.querySelector(".chat-input input");
  const chatMessages = document.querySelector(".chat-messages");
  const suggestionTags = document.querySelector(".suggestion-tags");
  const owlEmoji = document.querySelector(".owl-emoji");
  if (!owl || !avatar || !chatWindow || !chatMessages || !chatInput) return;

  if (window.__owlAbort) window.__owlAbort.abort();
  const abort = new AbortController();
  window.__owlAbort = abort;
  const signal = abort.signal;

  function show(el) {
    if (el) el.style.display = "";
  }

  function hide(el) {
    if (el) el.style.display = "none";
  }

  function fade(el, showEl, ms, done) {
    if (!el) return;
    el.dataset.open = showEl ? "true" : "false";
    el.style.transition = "opacity " + ms + "ms ease";
    if (showEl) {
      el.style.display = "block";
      el.style.opacity = "0";
      void el.offsetWidth;
      el.style.opacity = "1";
      if (done) setTimeout(done, ms);
    } else {
      el.style.opacity = "0";
      setTimeout(function () {
        if (el.dataset.open === "true") return;
        el.style.display = "none";
        if (done) done();
      }, ms);
    }
  }

  function scrollMessages() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function appendMessage(className, text) {
    const message = document.createElement("div");
    message.className = "message " + className;
    message.textContent = text;
    chatMessages.appendChild(message);
    scrollMessages();
  }

  avatar.addEventListener("click", function (e) {
    e.stopPropagation();
    fade(chatWindow, chatWindow.dataset.open !== "true", 300);
    pulseOwl();
    show(suggestionTags);
  }, { signal: signal });

  if (closeChat) {
    closeChat.addEventListener("click", function (e) {
      e.stopPropagation();
      fade(chatWindow, false, 300, function () {
        chatMessages.querySelectorAll(".message:not(:first-child)").forEach(function (el) {
          el.remove();
        });
        show(suggestionTags);
        messageCount = 0;
      });
    }, { signal: signal });
  }

  if (sendBtn) sendBtn.addEventListener("click", sendMessage, { signal: signal });
  chatInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") sendMessage();
  }, { signal: signal });

  function sendMessage() {
    const userInput = chatInput.value.trim();
    if (userInput === "") return;

    messageCount++;
    appendMessage("user", userInput);
    chatInput.value = "";
    hide(suggestionTags);

    setTimeout(function () {
      let botResponse;

      if (messageCount >= 3) {
        botResponse = farewellResponses[Math.floor(Math.random() * farewellResponses.length)];
        appendMessage("bot", botResponse);
        setTimeout(function () {
          owlDisappear();
        }, 4000);
      } else {
        botResponse = getBotResponse(userInput.toLowerCase());
        appendMessage("bot", botResponse);
        if (
          botResponse.includes("inquiry form") ||
          botResponse.includes("anything else")
        ) {
          setTimeout(function () {
            show(suggestionTags);
            scrollMessages();
          }, 500);
        }
      }

      pulseOwl();
    }, 800);
  }

  function getBotResponse(input) {
    for (let keyword in owlResponses) {
      if (input.includes(keyword)) {
        return typeof owlResponses[keyword] === "function"
          ? owlResponses[keyword]()
          : owlResponses[keyword];
      }
    }
    return genericResponses[Math.floor(Math.random() * genericResponses.length)];
  }

  function tween(el, props, duration) {
    return new Promise(function (resolve) {
      const from = {};
      const to = {};
      Object.keys(props).forEach(function (key) {
        from[key] = getComputedStyle(el)[key];
        to[key] = props[key];
      });
      const anim = el.animate([from, to], { duration: duration, easing: "ease" });
      anim.onfinish = function () {
        Object.keys(props).forEach(function (key) {
          el.style[key] = props[key];
        });
        anim.cancel();
        resolve();
      };
    });
  }

  function owlDisappear() {
    fade(chatWindow, false, 300);
    tween(owl, { right: "-100px", opacity: "0" }, 800).then(function () {
      owl.style.display = "none";
    });
  }

  function pulseOwl() {
    if (!owlEmoji) return;
    owlEmoji.style.transform = "scale(1.2)";
    setTimeout(function () {
      owlEmoji.style.transform = "scale(1)";
    }, 200);
  }

  if (window.owlPulseInterval) clearInterval(window.owlPulseInterval);
  if (window.owlShakeTimeout) clearTimeout(window.owlShakeTimeout);

  pulseOwl();

  window.owlPulseInterval = setInterval(function () {
    if (Math.random() < 0.2) pulseOwl();
  }, 5000);

  function shakeOwl() {
    if (getComputedStyle(chatWindow).display !== "none") return;
    const shakeSequence = ["15px", "25px", "15px", "25px", "20px"];
    let sequenceIndex = 0;
    function nextShake() {
      if (sequenceIndex < shakeSequence.length) {
        tween(owl, { right: shakeSequence[sequenceIndex] }, 100).then(function () {
          sequenceIndex++;
          nextShake();
        });
      } else {
        tween(owl, { right: "18px" }, 150).then(function () {
          return tween(owl, { right: "20px" }, 150);
        }).then(function () {
          setTimeout(pulseOwl, 100);
        });
      }
    }
    nextShake();
  }

  function setupRandomMovements() {
    function scheduleNextShake() {
      const minDelay = 8000;
      const maxDelay = 15000;
      const randomDelay = Math.floor(Math.random() * (maxDelay - minDelay)) + minDelay;
      window.owlShakeTimeout = setTimeout(function () {
        shakeOwl();
        scheduleNextShake();
      }, randomDelay);
    }
    if (!owl.dataset.randomMovementsSetup) {
      owl.style.bottom = "20px";
      owl.style.right = "20px";
      owl.style.opacity = "1";
      owl.dataset.randomMovementsSetup = "true";
      scheduleNextShake();
    }
  }
  setupRandomMovements();

  owl.addEventListener("mouseenter", function () {
    owl.classList.add("owl-hover");
  }, { signal: signal });
  owl.addEventListener("mouseleave", function () {
    owl.classList.remove("owl-hover");
  }, { signal: signal });

  document.querySelectorAll(".tag").forEach(function (tag) {
    tag.addEventListener("click", function () {
      chatInput.value = tag.textContent;
      sendMessage();
      hide(suggestionTags);
    }, { signal: signal });
  });
};
