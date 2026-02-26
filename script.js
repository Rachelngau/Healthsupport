const healthData = {
    underweight: {
        status: "Thiếu cân (Cần tăng cơ)",
        color: "#3498db",
        diet: ["🍱 Ăn thêm 1 bữa phụ mỗi ngày", "🥩 Tăng cường Protein (thịt, cá, trứng)", "🥛 Uống sữa hạt hoặc sinh tố bơ"],
        workout: ["🏋️ Tập kháng lực với tạ nhẹ", "🧘 Tập Yoga tăng dẻo dai", "🚫 Hạn chế Cardio cường độ mạnh"]
    },
    normal: {
        status: "Tuyệt vời! Cơ thể cân đối",
        color: "#2ecc71",
        diet: ["🥗 Duy trì chế độ ăn nhiều rau xanh", "🍎 Hạn chế đường tinh luyện", "💧 Uống đủ 2L nước mỗi ngày"],
        workout: ["🏃 Chạy bộ/Đạp xe 30 phút", "💪 Plank 3 hiệp mỗi sáng", "🏊 Đi bơi cuối tuần"]
    },
    overweight: {
        status: "Thừa cân (Cần thâm hụt calo)",
        color: "#e67e22",
        diet: ["🥦 Thay cơm trắng bằng khoai lang/gạo lứt", "🥗 Ăn rau xanh trước bữa chính", "🍵 Uống trà xanh giúp đốt mỡ"],
        workout: ["🚶 Đi bộ nhanh ít nhất 45 phút", "🏊 Bơi lội (tốt cho khớp gối)", "🚴 Đạp xe tốc độ trung bình"]
    }
};

function calculateHealth() {
    const w = parseFloat(document.getElementById('weight').value);
    const h = parseFloat(document.getElementById('height').value) / 100;

    if (!w || !h || h <= 0) {
        alert("Vui lòng nhập cân nặng và chiều cao hợp lệ!");
        return;
    }

    const bmi = (w / (h * h)).toFixed(1);
    let category = (bmi < 18.5) ? "underweight" : (bmi < 24.9) ? "normal" : "overweight";
    const data = healthData[category];

    document.getElementById('result-section').classList.remove('hidden');
    const bmiDisplay = document.getElementById('bmi-value');
    bmiDisplay.innerText = bmi;
    bmiDisplay.style.color = data.color;

    const statusDisplay = document.getElementById('bmi-status');
    statusDisplay.innerText = data.status;
    statusDisplay.style.color = data.color;

    document.getElementById('diet-advice').innerHTML = `<ul>${data.diet.map(i => `<li>${i}</li>`).join('')}</ul>`;
    document.getElementById('workout-advice').innerHTML = `<ul>${data.workout.map(i => `<li>${i}</li>`).join('')}</ul>`;

    document.getElementById('result-section').scrollIntoView({ behavior: 'smooth' });
}