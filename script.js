const form = document.getElementById("skinForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const symptom = document.getElementById("symptom").value;
  const appearance = document.getElementById("appearance").value;
  const location = document.getElementById("location").value;
  const duration = document.getElementById("duration").value;
  const other = document.getElementById("other").value;

  const answers = `
    <h3>🌿 สรุปผลการประเมิน</h3>
    <p><strong>อาการ:</strong> ${symptom}</p>
    <p><strong>ลักษณะผื่น:</strong> ${appearance}</p>
    <p><strong>บริเวณ:</strong> ${location}</p>
    <p><strong>ระยะเวลา:</strong> ${duration}</p>
    <p><strong>อาการร่วม:</strong> ${other}</p>
  `;

  let advice = "";

  if (other === "มีไข้" || other === "ผื่นลามเร็ว") {
    advice = `
      <p>ควรได้รับการประเมินจากบุคลากรทางการแพทย์โดยเร็ว</p>
    `;
  } else {
    advice = `
      <p>หากอาการไม่ดีขึ้นหรือมีความกังวล
      ควรปรึกษาบุคลากรทางการแพทย์</p>
    `;
  }

  result.innerHTML = answers + `
    <div class="notice">
      <strong>คำแนะนำ:</strong>
      ${advice}
      <p>ข้อมูลนี้ไม่ใช่การวินิจฉัยโรค</p>
      <p>หากหายใจลำบากหรือใบหน้า ริมฝีปาก หรือลิ้นบวม
      ให้ขอความช่วยเหลือฉุกเฉินทันที โทร 1669</p>
    </div>
    <button class="button" onclick="resetForm()">
      ทำแบบประเมินอีกครั้ง
    </button>
  `;

  result.scrollIntoView({ behavior: "smooth" });
});

function resetForm() {
  form.reset();
  result.innerHTML = "";
}
