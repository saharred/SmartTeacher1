// Fill the form with demo values
function fillDemo() {
  document.getElementById("subject").value = "علوم";
  document.getElementById("grade").value = "الأول";
  document.getElementById("lessonTitle").value = "حالات المادة";
  document.getElementById("standards").value =
    "يستكشف الطالب خصائص المواد وتصنيفها وفق حالات المادة.";
  document.getElementById("duration").value = 45;
  document.getElementById("level").value = "متوسط";
}

// Update status badge text
function setStatus(text) {
  document.getElementById("status").textContent = text;
}

// Make API request to generate plan
async function generatePlan() {
  const btn = document.getElementById("btn");
  btn.disabled = true;
  setStatus("جارٍ التوليد...");

  const payload = {
    subject: document.getElementById("subject").value.trim(),
    grade: document.getElementById("grade").value.trim(),
    lesson_title: document.getElementById("lessonTitle").value.trim(),
    standards: document.getElementById("standards").value.trim(),
    duration_minutes: Number(document.getElementById("duration").value),
    level: document.getElementById("level").value
  };

  try {
    const res = await fetch("/api/plan/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const t = await res.text();
      throw new Error(`API Error ${res.status}: ${t}`);
    }
    const data = await res.json();
    document.getElementById("output").textContent = JSON.stringify(data, null, 2);
    setStatus("تم ✅");
  } catch (err) {
    document.getElementById("output").textContent = JSON.stringify(
      { error: String(err.message || err) },
      null,
      2
    );
    setStatus("فشل ❌");
  } finally {
    btn.disabled = false;
  }
}