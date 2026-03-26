const User = require("./models/User");
const bcrypt = require("bcryptjs");

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    name,
    email,
    password: hashedPassword
  });

  await user.save();

  res.json({ message: "User registered" });
});
app.get("/users", authMiddleware, async (req, res) => {
  const users = await User.find();
  res.json(users);
});