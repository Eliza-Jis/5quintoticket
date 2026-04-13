function checkAccess5() {
  let isPaid = document.getElementById("paid5").value === "true";
  let plan = document.getElementById("plan5").value;

  let access = "";

  if (!isPaid) {
    access = "blocked";
  } else if (plan === "premium") {
    access = "full";
  } else {
    access = "limited";
  }

  document.getElementById("res5").textContent = "Acceso: " + access;

  function checkAccess5() {
  try {
    let isPaid = document.getElementById("paid5").value === "true";
    let plan = document.getElementById("plan5").value;

    if (!plan) throw "Plan inválido";

    let access = "";

    if (!isPaid) {
      access = "blocked";
    } else if (plan === "premium") {
      access = "full";
    } else {
      access = "limited";
    }

    document.getElementById("res5").textContent =
      "Acceso: " + access;

  } catch (error) {
    document.getElementById("res5").textContent = "Error: " + error;
  }
}
}