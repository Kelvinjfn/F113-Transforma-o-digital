const app =
  document.getElementById("app");

const loginBtn =
  document.getElementById("login-btn");

const logoutBtn =
  document.getElementById("logout-btn");

const userInfo =
  document.getElementById("user-info");

const menuToggle =
  document.getElementById("menu-toggle");

const menu =
  document.getElementById("menu");

let currentFontSize = 100;

const mockVacancies = [

  {
    id: 1,
    title:
      "Estágio em Engenharia de Software",

    company: "Tech Solutions",

    desc:
      "Atuação full-stack com Python.",

    salary: "R$ 1.500",

    modality: "Híbrido",

    requirements:
      "Git e lógica.",

    lat: -3.7319,
    lng: -38.5267
  },

  {
    id: 2,
    title:
      "Marketing Digital",

    company: "Startup X",

    desc:
      "Gestão de campanhas.",

    salary: "R$ 1.200",

    modality: "Remoto",

    requirements:
      "Google Ads.",

    lat: -3.7600,
    lng: -38.5700
  }

];

document.addEventListener(
  "DOMContentLoaded",
  () => {

    if (menuToggle) {

      menuToggle.addEventListener(
        "click",
        () => {

          menu.classList.toggle(
            "show"
          );

        }
      );

    }

    loadPreferences();

    const user =
      JSON.parse(
        localStorage.getItem(
          "uniconUser"
        )
      );

    if (user) {

      showUser(user);

    }

    navigate("home");

  }
);

function loadPreferences() {

  const dark =
    localStorage.getItem(
      "darkMode"
    ) === "true";

  const contrast =
    localStorage.getItem(
      "contrastMode"
    ) === "true";

  if (dark) {

    document.body.classList.add(
      "dark"
    );

  }

  if (contrast) {

    document.body.classList.add(
      "high-contrast"
    );

  }

}

function navigate(view) {

  setActive(view);

  if (
    menu.classList.contains(
      "show"
    )
  ) {

    menu.classList.remove(
      "show"
    );

  }

  switch (view) {

    case "home":
      renderHome();
      break;

    case "vacancies":
      renderVacancies();
      break;

    case "mentors":
      renderMentors();
      break;

    case "resume":
      renderResume();
      break;

    case "simulator":
      renderSimulator();
      break;

    case "company":
      renderCompany();
      break;

    case "assistant":
      renderAssistant();
      break;

    case "login":
      renderLogin();
      break;

    case "applications":
      renderApplications();
      break;

    default:
      renderHome();

  }

}

function setActive(view) {

  document
    .querySelectorAll(
      'button[id^="nav-"]'
    )
    .forEach(btn => {

      btn.classList.remove(
        "active"
      );

    });

  const active =
    document.getElementById(
      `nav-${view}`
    );

  if (active) {

    active.classList.add(
      "active"
    );

  }

}

function renderHome() {

  app.innerHTML = `
    <section class="card center">

      <h1>
        Bem-vindo ao Conecta Uni
      </h1>

      <p class="small">
        Plataforma universitária moderna e acessível.
      </p>

      <div class="home-buttons">

        <button
          class="primary"
          onclick="navigate('vacancies')"
        >
          Explorar Vagas
        </button>

        <button
          class="secondary"
          onclick="getLocation()"
        >
          📍 Vagas Próximas
        </button>

      </div>

    </section>
  `;

}

function renderVacancies() {

  app.innerHTML = `
    <section class="card">

      <h1>
        Vagas Disponíveis
      </h1>

    </section>
  `;

  mockVacancies.forEach(v => {

    app.innerHTML += `
      <section class="card">

        <h2>
          ${v.title}
        </h2>

        <p>
          <strong>
            ${v.company}
          </strong>
        </p>

        <p class="small">
          ${v.salary}
        </p>

        <button
          class="primary"
          onclick="applyVacancy(${v.id})"
        >
          Candidatar-se
        </button>

      </section>
    `;

  });

}

function applyVacancy(id) {

  const user =
    JSON.parse(
      localStorage.getItem(
        "uniconUser"
      )
    );

  if (!user) {

    alert(
      "Faça login primeiro."
    );

    navigate("login");

    return;

  }

  const vacancy =
    mockVacancies.find(
      v => v.id === id
    );

  let applications =
    JSON.parse(
      localStorage.getItem(
        `applications_${user.email}`
      )
    ) || [];

  applications.push(vacancy);

  localStorage.setItem(
    `applications_${user.email}`,
    JSON.stringify(applications)
  );

  alert(
    "Candidatura enviada."
  );

}

function renderApplications() {

  const user =
    JSON.parse(
      localStorage.getItem(
        "uniconUser"
      )
    );

  if (!user) {

    navigate("login");

    return;

  }

  const applications =
    JSON.parse(
      localStorage.getItem(
        `applications_${user.email}`
      )
    ) || [];

  app.innerHTML = `
    <section class="card">

      <h1>
        Minhas Candidaturas
      </h1>

    </section>
  `;

  if (
    applications.length === 0
  ) {

    app.innerHTML += `
      <section class="card center">

        <p>
          Nenhuma candidatura.
        </p>

      </section>
    `;

    return;

  }

  applications.forEach(v => {

    app.innerHTML += `
      <section class="card">

        <h2>
          ${v.title}
        </h2>

        <p>
          ${v.company}
        </p>

      </section>
    `;

  });

}

function renderMentors() {

  app.innerHTML = `
    <section class="card">

      <h1>
        Mentoria
      </h1>

      <p>
        Professores e especialistas disponíveis.
      </p>

    </section>
  `;

}

function renderResume() {

  app.innerHTML = `
    <section class="card">

      <h1>
        Currículo
      </h1>

      <label for="name">
        Nome
      </label>

      <input id="name" />

      <label for="email">
        E-mail
      </label>

      <input id="email" />

      <label for="skills">
        Habilidades
      </label>

      <textarea id="skills"></textarea>

      <button
        class="primary"
        onclick="generatePDF()"
      >
        Gerar PDF
      </button>

    </section>
  `;

}

function generatePDF() {

  const { jsPDF } =
    window.jspdf;

  const doc =
    new jsPDF();

  const name =
    document.getElementById(
      "name"
    ).value;

  const email =
    document.getElementById(
      "email"
    ).value;

  const skills =
    document.getElementById(
      "skills"
    ).value;

  doc.text(
    "Currículo",
    20,
    20
  );

  doc.text(
    `Nome: ${name}`,
    20,
    40
  );

  doc.text(
    `E-mail: ${email}`,
    20,
    55
  );

  doc.text(
    `Habilidades: ${skills}`,
    20,
    70
  );

  doc.save(
    "curriculo.pdf"
  );

}

function renderSimulator() {

  app.innerHTML = `
    <section class="card">

      <h1>
        Simulador de Entrevista
      </h1>

      <p>
        Treine perguntas comuns.
      </p>

    </section>
  `;

}

function renderCompany() {

  app.innerHTML = `
    <section class="card">

      <h1>
        Área da Empresa
      </h1>

      <p>
        Gerencie vagas e candidatos.
      </p>

    </section>
  `;

}

function renderAssistant() {

  app.innerHTML = `
    <section class="card">

      <h1>
        Assistente IA 🤖
      </h1>

      <div
        id="chat-box"
        class="chat-box"
      ></div>

      <div class="chat-input">

        <input
          id="chat-input"
          placeholder="Digite..."
        />

        <button
          class="primary"
          onclick="sendMessage()"
        >
          Enviar
        </button>

      </div>

    </section>
  `;

}

function sendMessage() {

  const input =
    document.getElementById(
      "chat-input"
    );

  const box =
    document.getElementById(
      "chat-box"
    );

  const msg =
    input.value.trim();

  if (!msg) return;

  box.innerHTML += `
    <div class="user-msg">
      ${msg}
    </div>
  `;

  setTimeout(() => {

    box.innerHTML += `
      <div class="bot-msg">
        Estou aqui para ajudar 😊
      </div>
    `;

    box.scrollTop =
      box.scrollHeight;

  }, 500);

  input.value = "";

}

function renderLogin() {

  app.innerHTML = `
    <section class="card">

      <h1>
        Entrar
      </h1>

      <input
        id="login-name"
        placeholder="Nome"
      />

      <input
        id="login-email"
        placeholder="E-mail"
      />

      <button
        class="primary"
        onclick="login()"
      >
        Entrar
      </button>

    </section>
  `;

}

function login() {

  const name =
    document.getElementById(
      "login-name"
    ).value;

  const email =
    document.getElementById(
      "login-email"
    ).value;

  if (!name || !email) {

    alert(
      "Preencha os campos."
    );

    return;

  }

  const user = {
    name,
    email
  };

  localStorage.setItem(
    "uniconUser",
    JSON.stringify(user)
  );

  showUser(user);

  navigate("home");

}

function showUser(user) {

  loginBtn.classList.add(
    "hidden"
  );

  logoutBtn.classList.remove(
    "hidden"
  );

  userInfo.classList.remove(
    "hidden"
  );

  userInfo.textContent =
    `Olá, ${user.name}`;

}

function logout() {

  localStorage.removeItem(
    "uniconUser"
  );

  loginBtn.classList.remove(
    "hidden"
  );

  logoutBtn.classList.add(
    "hidden"
  );

  userInfo.classList.add(
    "hidden"
  );

  navigate("home");

}

function toggleTheme() {

  const dark =
    document.body.classList.toggle(
      "dark"
    );

  localStorage.setItem(
    "darkMode",
    dark
  );

}

function toggleContrast() {

  const contrast =
    document.body.classList.toggle(
      "high-contrast"
    );

  localStorage.setItem(
    "contrastMode",
    contrast
  );

}

function increaseFontSize() {

  if (
    currentFontSize >= 150
  ) return;

  currentFontSize += 10;

  document.body.style.fontSize =
    currentFontSize + "%";

}

function decreaseFontSize() {

  if (
    currentFontSize <= 80
  ) return;

  currentFontSize -= 10;

  document.body.style.fontSize =
    currentFontSize + "%";

}

function readPageContent() {

  const text =
    document.getElementById(
      "app"
    ).innerText;

  const speech =
    new SpeechSynthesisUtterance(
      text
    );

  speech.lang = "pt-BR";

  speech.rate = 1;

  speech.pitch = 1;

  speechSynthesis.cancel();

  speechSynthesis.speak(
    speech
  );

}

function stopReading() {

  speechSynthesis.cancel();

}

function getLocation() {

  if (
    !navigator.geolocation
  ) {

    alert(
      "Geolocalização não suportada."
    );

    return;

  }

  navigator.geolocation.getCurrentPosition(
    position => {

      showNearbyVacancies(
        position.coords.latitude,
        position.coords.longitude
      );

    },
    () => {

      alert(
        "Permissão negada."
      );

    }
  );

}

function showNearbyVacancies(
  lat,
  lng
) {

  app.innerHTML = `
    <section class="card">

      <h1>
        Vagas Próximas
      </h1>

    </section>
  `;

  mockVacancies.forEach(v => {

    app.innerHTML += `
      <section class="card">

        <h2>
          ${v.title}
        </h2>

        <p>
          ${v.company}
        </p>

      </section>
    `;

  });

}