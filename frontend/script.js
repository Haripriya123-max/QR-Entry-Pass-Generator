async function login() {
  const res = await fetch("http://localhost:5000/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  });

  if (!res.ok) return alert("Invalid Login");

  const data = await res.json();
  localStorage.setItem("role", data.role);

  if (data.role === "admin") location.href = "admin.html";
  else if (data.role === "security") location.href = "security.html";
  else location.href = "student.html";
}

function logout() {
  localStorage.clear();
  location.href = "login.html";
}

async function generateQR() {
  const res = await fetch("http://localhost:5000/pass/generate", {
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({ userId:"S101" })
  });
  const data = await res.json();
  qrImage.src = data.qrImage;
}

async function generateVisitorQR() {
  const res = await fetch("http://localhost:5000/pass/generate", {
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({ userId:"VISITOR" })
  });
  const data = await res.json();
  qrImage.src = data.qrImage;
}

function toggleStudent(id) {
  fetch("http://localhost:5000/admin/toggle",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({ id })
  }).then(()=>alert("Student status updated"));
}

function viewLogs() {
  fetch("http://localhost:5000/admin/logs")
    .then(res=>res.json())
    .then(logs=>{
      alert(logs.map(l =>
        `${l.name} - ${l.time} - ${l.status}`
      ).join("\n"));
    });
}
