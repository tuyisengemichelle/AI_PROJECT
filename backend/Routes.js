app.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    res.json({ message: "User registered" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Register failed" });
  }
});