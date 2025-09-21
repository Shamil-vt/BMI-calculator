function calculateBMI() {
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const age = document.getElementById("age").value;

  const bmiValue = document.getElementById("bmi-value");
  const bmiCategory = document.getElementById("bmi-category");
  const genderOutput = document.getElementById("gender-output");
  const ageOutput = document.getElementById("age-output");

  const gender = document.querySelector('input[name="gender"]:checked').value;

  if (height === "" || weight === "" || age === "" || height <= 0 || weight <= 0 || age <= 0) {
    bmiValue.innerText = "Please enter valid values!";
    bmiCategory.innerText = "";
    genderOutput.innerText = "";
    ageOutput.innerText = "";
    return;
  }

  // BMI formula: weight (kg) / (height (m) * height (m))
  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

  bmiValue.innerText = `Your BMI: ${bmi}`;
  genderOutput.innerText = `Gender: ${gender.charAt(0).toUpperCase() + gender.slice(1)}`;
  ageOutput.innerText = `Age: ${age}`;

  if (bmi < 18.5) {
    bmiCategory.innerText = "Category: Underweight";
    bmiCategory.style.color = "#dd8808ff";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    bmiCategory.innerText = "Category: Normal weight";
    bmiCategory.style.color = "#10c016ff";
  } else if (bmi >= 25 && bmi <= 29.9) {
    bmiCategory.innerText = "Category: Overweight";
    bmiCategory.style.color = "#ef2819ff";
  } else {
    bmiCategory.innerText = "Category: Obese";
    bmiCategory.style.color = "#a30707ff";
  }
}
