// BODY
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial";
document.body.style.background = "#121212";
document.body.style.color = "#eaeaea";

// TOP HEADER MENU
const topMenu = document.createElement("div");
topMenu.style.display = "flex";
topMenu.style.gap = "25px";
topMenu.style.justifyContent = "center";
topMenu.style.flex = "1";

const topPages = ["Home", "Service", "About", "Contact"];

topPages.forEach(page => {
  const link = document.createElement("span");
  link.innerText = page.toUpperCase();
  link.style.cursor = "pointer";
  link.style.color = "white";
  link.style.fontWeight = "bold";

  link.onclick = () => showPage(page);
  topMenu.appendChild(link);
});
// HEADER
const header = document.createElement("div");
header.style.background = "#1f1f1f";
header.style.color = "white";
header.style.padding = "15px";
header.style.display = "flex";
header.style.alignItems = "center";
header.style.position = "sticky";
header.style.top = "0";
header.style.zIndex = "1000";

// Hamburger
const menuBtn = document.createElement("button");
menuBtn.innerText = "☰";
menuBtn.style.fontSize = "24px";
menuBtn.style.cursor = "pointer";
menuBtn.style.background = "transparent";
menuBtn.style.color = "white";
menuBtn.style.border = "none";
menuBtn.style.marginRight = "15px";

// Title
const title = document.createElement("h2");
title.innerText = "Abdishakur JavaScript Website";
title.style.margin = "0";
title.style.whiteSpace = "nowrap";

header.append(menuBtn, title, topMenu);
document.body.appendChild(header);

// SIDE MENU
const menu = document.createElement("div");
menu.style.position = "fixed";
menu.style.top = "0";
menu.style.left = "-220px";
menu.style.width = "200px";
menu.style.height = "100%";
menu.style.background = "#2a2a2a";
menu.style.color = "white";
menu.style.paddingTop = "60px";
menu.style.transition = "0.3s";
document.body.appendChild(menu);

["Home", "Service", "About", "Contact"].forEach(page => {
  const item = document.createElement("div");
  item.innerText = page;
  item.style.padding = "15px";
  item.style.cursor = "pointer";
  item.style.borderBottom = "1px solid #444";
  item.onclick = () => {
    showPage(page);
    menu.style.left = "-220px";
    menuOpen = false;
  };
  menu.appendChild(item);
});

// MAIN CONTENT
const main = document.createElement("div");
main.style.padding = "20px";
main.style.textAlign = "center";
document.body.appendChild(main);

// PAGE FUNCTION
function showPage(page) {
  main.innerHTML = "";

  const h = document.createElement("h3");
  h.innerText = page;
  main.appendChild(h);

  if (page === "Home") {
    if (page === "Home") {
  const p = document.createElement("p");
  p.innerText = "Welcome to my JavaScript final assignment";
  main.appendChild(p);

    }
  }
  if (page === "Service") {
// CHAPTER 7,8,9
//CHAPTER 7:OBJECTS
const ch7 = document.createElement("div");
ch7.style.background = "#1f1f1f";
ch7.style.padding = "20px";
ch7.style.margin = "20px auto";
ch7.style.borderRadius = "10px";
ch7.style.maxWidth = "650px";

const ch7Title = document.createElement("h3");
ch7Title.innerText = "Chapter 7: JavaScript Objects";

const ch7Btn = document.createElement("button");
ch7Btn.innerText = "Show Object Examples";
ch7Btn.style.padding = "10px 20px";
ch7Btn.style.cursor = "pointer";
ch7Btn.style.transition = "0.3s";

ch7Btn.onmouseenter = () => ch7Btn.style.transform = "scale(1.1)";
ch7Btn.onmouseleave = () => ch7Btn.style.transform = "scale(1)";

const ch7Res = document.createElement("div");

ch7Btn.onclick = () => {
  ch7Res.innerHTML = "";

  // Example 1: Object Literal
  const p1 = document.createElement("p");
  const student = { name: "Ali", age: 20, major: "IT" };
  p1.innerText = "Object Literal → " + student.name + ", " + student.major;

  // Example 2: Add & Modify
  student.age = 22;
  student.city = "Mogadishu";
  const p2 = document.createElement("p");
  p2.innerText = "Modified → Age: " + student.age + ", City: " + student.city;

  // Example 3: Method
  const car = {
    brand: "Toyota",
    start: function () {
      return "Car Started";
    }
  };
  const p3 = document.createElement("p");
  p3.innerText = "Method → " + car.start();

  // Example 4: Constructor
  function Person(name, age) {
    this.name = name;
    this.age = age;
  }
  const p4 = document.createElement("p");
  const pObj = new Person("Muna", 21);
  p4.innerText = "Constructor → " + pObj.name + ", Age: " + pObj.age;

  ch7Res.append(p1, p2, p3, p4);
};

ch7.append(ch7Title, ch7Btn, ch7Res);
main.appendChild(ch7);


// CHAPTER 8:DOM 
const ch8 = document.createElement("div");
ch8.style.background = "#1f1f1f";
ch8.style.padding = "20px";
ch8.style.margin = "20px auto";
ch8.style.borderRadius = "10px";
ch8.style.maxWidth = "650px";

const ch8Title = document.createElement("h3");
ch8Title.innerText = "Chapter 8: DOM Manipulation";

const ch8Btn = document.createElement("button");
ch8Btn.innerText = "Show DOM Examples";
ch8Btn.style.padding = "10px 20px";
ch8Btn.style.cursor = "pointer";
ch8Btn.style.transition = "0.3s";

ch8Btn.onmouseenter = () => ch8Btn.style.transform = "scale(1.1)";
ch8Btn.onmouseleave = () => ch8Btn.style.transform = "scale(1)";

const ch8Res = document.createElement("div");

ch8Btn.onclick = () => {
  ch8Res.innerHTML = "";

  // Example 1: Change Text
  const e1 = document.createElement("p");
  e1.innerText = "Text changed using DOM";

  // Example 2: Create Element
  const e2Btn = document.createElement("button");
  e2Btn.innerText = "Create Paragraph";
  const e2Res = document.createElement("div");

  e2Btn.onclick = () => {
    const p = document.createElement("p");
    p.innerText = "New element created!";
    e2Res.appendChild(p);
  };

  // Example 3: Style Change
  const e3 = document.createElement("p");
  e3.innerText = "Change my color";
  const e3Btn = document.createElement("button");
  e3Btn.innerText = "Change Color";
  e3Btn.onclick = () => e3.style.color = "orange";

  // Example 4: Remove Element
  const e4 = document.createElement("p");
  e4.innerText = "Remove this text";
  const e4Btn = document.createElement("button");
  e4Btn.innerText = "Remove";
  e4Btn.onclick = () => e4.remove();

  ch8Res.append(e1, e2Btn, e2Res, e3Btn, e3, e4Btn, e4);
};

ch8.append(ch8Title, ch8Btn, ch8Res);
main.appendChild(ch8);


// CHAPTER 9:EVENTS 
const ch9 = document.createElement("div");
ch9.style.background = "#1f1f1f";
ch9.style.padding = "20px";
ch9.style.margin = "20px auto";
ch9.style.borderRadius = "10px";
ch9.style.maxWidth = "650px";

const ch9Title = document.createElement("h3");
ch9Title.innerText = "Chapter 9: JavaScript Events";

const ch9Btn = document.createElement("button");
ch9Btn.innerText = "Show Event Examples";
ch9Btn.style.padding = "10px 20px";
ch9Btn.style.cursor = "pointer";
ch9Btn.style.transition = "0.3s";

ch9Btn.onmouseenter = () => ch9Btn.style.transform = "scale(1.1)";
ch9Btn.onmouseleave = () => ch9Btn.style.transform = "scale(1)";

const ch9Res = document.createElement("div");

ch9Btn.onclick = () => {
  ch9Res.innerHTML = "";

  // Click Event
  const c1Btn = document.createElement("button");
  c1Btn.innerText = "Click Me";
  const c1Res = document.createElement("p");
  c1Btn.onclick = () => c1Res.innerText = "Button Clicked";

  // Mouse Event
  const box = document.createElement("div");
  box.innerText = "Hover Me";
  box.style.padding = "10px";
  box.style.background = "#333";
  box.onmouseover = () => box.innerText = "Mouse Over";
  box.onmouseout = () => box.innerText = "Hover Me";

  // Keyboard Event
  const input = document.createElement("input");
  input.placeholder = "Type here";
  const keyRes = document.createElement("p");
  input.onkeyup = () => keyRes.innerText = "You typed: " + input.value;

  ch9Res.append(c1Btn, c1Res, box, input, keyRes);
};

ch9.append(ch9Title, ch9Btn, ch9Res);
main.appendChild(ch9);

    const t = document.createElement("h4");
    t.innerText = "JavaScript Objects Assignments";
    main.appendChild(t);

// ASSIGNMENT 1 : OBJECT BASICS
const asg1Box = document.createElement("div");
asg1Box.style.background = "#1f1f1f";
asg1Box.style.padding = "20px";
asg1Box.style.margin = "20px auto";
asg1Box.style.borderRadius = "10px";
asg1Box.style.maxWidth = "650px";

const asg1Title = document.createElement("h3");
asg1Title.innerText = "Assignment 1: JavaScript Objects Basics";

const asg1Btn = document.createElement("button");
asg1Btn.innerText = "Show Assignment 1";
asg1Btn.style.padding = "10px 20px";
asg1Btn.style.cursor = "pointer";
asg1Btn.style.transition = "0.3s";

asg1Btn.onmouseenter = () => asg1Btn.style.transform = "scale(1.1)";
asg1Btn.onmouseleave = () => asg1Btn.style.transform = "scale(1)";

const asg1Res = document.createElement("div");

asg1Btn.onclick = () => {
  asg1Res.innerHTML = "";

  const student = {
    name: "Abdishakur",
    age: 20,
    city: "Mogadishu"
  };

  student.age = 22;
  student.city = "kismayo";
  student.phone = "614746448";
  student.nationality = "Somali";

  const p1 = document.createElement("p");
  p1.innerText =
    "Student Object → " +
    student.name +
    ", Age: " +
    student.age +
    ", City: " +
    student.city +
    ", Phone: " +
    student.phone +
    ", Nationality: " +
    student.nationality;

  const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2019,
    start: function () {
      return "Car is starting";
    }
  };

  const p2 = document.createElement("p");
  p2.innerText =
    "Car Object → " +
    car.brand +
    " " +
    car.model +
    " (" +
    car.year +
    ") - " +
    car.start();

  const person = {
    name: "Muna",
    age: 19,
    country: "Somalia"
  };

  const ul1 = document.createElement("ul");
  for (let key in person) {
    const li = document.createElement("li");
    li.innerText = key + ": " + person[key];
    ul1.appendChild(li);
  }

  const jsonP = document.createElement("p");
  jsonP.innerText =
    "Object to JSON → " +
    JSON.stringify({ name: "Ali", age: 27, skill: "JavaScript" });

  asg1Res.append(p1, p2, ul1, jsonP);
};

asg1Box.append(asg1Title, asg1Btn, asg1Res);
main.appendChild(asg1Box);

// ASSIGNMENT 2 : OBJECT CREATION METHODS
const asg2Box = document.createElement("div");
asg2Box.style.background = "#1f1f1f";
asg2Box.style.padding = "20px";
asg2Box.style.margin = "20px auto";
asg2Box.style.borderRadius = "10px";
asg2Box.style.maxWidth = "650px";

const asg2Title = document.createElement("h3");
asg2Title.innerText = "Assignment 2: Object Creation Methods";

const asg2Btn = document.createElement("button");
asg2Btn.innerText = "Show Assignment 2";
asg2Btn.style.padding = "10px 20px";
asg2Btn.style.cursor = "pointer";
asg2Btn.style.transition = "0.3s";

asg2Btn.onmouseenter = () => asg2Btn.style.transform = "scale(1.1)";
asg2Btn.onmouseleave = () => asg2Btn.style.transform = "scale(1)";

const asg2Res = document.createElement("div");

asg2Btn.onclick = () => {
  asg2Res.innerHTML = "";

  let student1 = new Object();
  student1.name = "Ali";
  student1.age = 20;
  student1.major = "IT";

  const a1 = document.createElement("p");
  a1.innerText =
    "Student1 (new Object)  " +
    student1.name +
    ", Age: " +
    student1.age +
    ", Major: " +
    student1.major;

  let student2 = {
    name: "Amina",
    age: 22,
    major: "Computer Science"
  };

  const a2 = document.createElement("p");
  a2.innerText =
    "Student2 (Literal)  " +
    student2.name +
    ", Age: " +
    student2.age +
    ", Major: " +
    student2.major;

  function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
  }

  let student3 = new Student(
    "Mohamed",
    21,
    "Software Engineering"
  );

  const a3 = document.createElement("p");
  a3.innerText =
    "Student3 (Constructor)  " +
    student3.name +
    ", Age: " +
    student3.age +
    ", Major: " +
    student3.major;

  let students = [];
  for (let i = 1; i <= 10; i++) {
    students.push(
      new Student("Student" + i, 18 + i, "Major" + i)
    );
  }

  const ul2 = document.createElement("ul");
  students.forEach(s => {
    const li = document.createElement("li");
    li.innerText =
      s.name + " | Age: " + s.age + " | Major: " + s.major;
    ul2.appendChild(li);
  });

  asg2Res.append(a1, a2, a3, ul2);
};

asg2Box.append(asg2Title, asg2Btn, asg2Res);
main.appendChild(asg2Box);
  }
  // SERVICE
  if (page === "Service") {
    const t = document.createElement("h4");
    t.innerText = "JavaScript Objects Assignments";
    main.appendChild(t);
  }

  // ABOUT US
  if (page === "About") {
    const card = document.createElement("div");
    card.style.maxWidth = "400px";
    card.style.margin = "20px auto";
    card.style.padding = "20px";
    card.style.background = "#1f1f1f";
    card.style.borderRadius = "10px";
    card.style.textAlign = "center";

    const img = document.createElement("div");
    img.innerText = "👤";
    img.style.fontSize = "80px";

    const info = document.createElement("p");
    info.innerHTML = `
      <b>Name:</b> Abdishakur ibrahim<br>
      <b>ID:</b> c6240350<br>
      <b>Email:</b> abdishakur@gmail.com<br>
      <b>Phone:</b> 614746448<br>
      <b>Class:</b> CNS242<br>
      <b>University:</b> Jamhuriya university<br>
      <b>Skills:</b> HTML, CSS, JavaScript
    `;

    card.append(img, info);
    main.appendChild(card);
    
// PROJECT REFERENCES
const refBox = document.createElement("div");
refBox.style.marginTop = "20px";
refBox.style.padding = "15px";
refBox.style.background = "#2a2a2a";
refBox.style.borderRadius = "10px";

const refTitle = document.createElement("h4");
refTitle.innerText = "Project References";
refTitle.style.color = "white";

const refList = document.createElement("ul");
refList.style.listStyle = "none";
refList.style.padding = "0";

const ref1 = document.createElement("li");
ref1.innerHTML = `
  <a href="https://www.cdc.gov/bmi/index.html" 
     target="_blank" 
     style="color: lightblue; text-decoration: none;">
     CDC – Body Mass Index (BMI)
  </a>
`;

const ref2 = document.createElement("li");
ref2.innerHTML = `
  <a href="https://www.freecodecamp.org/news/javascript-projects-for-beginners/" 
     target="_blank" 
     style="color: lightblue; text-decoration: none;">
     Blog App Project (JavaScript)
  </a>
`;
refList.append(ref1, ref2);
refBox.append(refTitle, refList);
main.appendChild(refBox);

  }
  // CONTACT
  if (page === "Contact") contactForm();
}

// CONTACT FORM
function contactForm() {
  const form = document.createElement("form");
  form.style.maxWidth = "300px";
  form.style.margin = "0 auto";

  // NAME
  const name = document.createElement("input");
  name.placeholder = "Full Name";
  name.style.display = "block";
  name.style.margin = "10px auto";

  const nameErr = document.createElement("div");
  nameErr.style.color = "red";
  nameErr.style.fontSize = "12px";

  // EMAIL
  const email = document.createElement("input");
  email.placeholder = "Email";
  email.style.display = "block";
  email.style.margin = "10px auto";

  const emailErr = document.createElement("div");
  emailErr.style.color = "red";
  emailErr.style.fontSize = "12px";

  // MESSAGE
  const msg = document.createElement("textarea");
  msg.placeholder = "Your Message";
  msg.style.display = "block";
  msg.style.margin = "10px auto";

  const msgErr = document.createElement("div");
  msgErr.style.color = "red";
  msgErr.style.fontSize = "12px";

  // BUTTON
  const btn = document.createElement("button");
  btn.innerText = "Submit";
  btn.style.marginTop = "10px";

  form.append(
    name, nameErr,
    email, emailErr,
    msg, msgErr,
    btn
  );

  main.appendChild(form);

  form.onsubmit = e => {
    e.preventDefault();
    nameErr.innerText = "";
    emailErr.innerText = "";
    msgErr.innerText = "";

    let valid = true;

    if (!name.value.trim()) {
      nameErr.innerText = "Name is required";
      valid = false;
    }

    if (!email.value.trim()) {
      emailErr.innerText = "Email is required";
      valid = false;
    }

    if (!msg.value.trim()) {
      msgErr.innerText = "Message is required";
      valid = false;
    }

    if (!valid) return;

    // SUCCESS
    alert("Successfully sent, " + name.value);
    form.reset();
  };
}
// FOOTER
const footer = document.createElement("div");
footer.innerText = "Prepared Abdishakur";
footer.style.background = "#1f1f1f";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "10px";
footer.style.marginTop = "40px";
document.body.appendChild(footer);
// MENU TOGGLE
let menuOpen = false;
menuBtn.onclick = () => {
  menu.style.left = menuOpen ? "-220px" : "0";
  menuOpen = menuOpen;
};

// DEFAULT PAGE
showPage("Home");