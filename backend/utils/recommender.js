function recommendProduct(input) {
  const text = input.toLowerCase();

  if (text.includes("cheap")) {
    return "I recommend Samsung A12. It is affordable and reliable.";
  }

  if (text.includes("camera")) {
    return "I recommend iPhone 13. It has a very good camera.";
  }

  if (text.includes("battery")) {
    return "I recommend Tecno Pova. It has a strong battery.";
  }

  return "Can you tell me your budget or what you need (camera, battery, price)?";
}

module.exports = recommendProduct;