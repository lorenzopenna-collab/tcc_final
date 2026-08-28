import express from "express";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, senha, tipo } = req.body;

  console.log("Tentativa de login:", {
    email,
    senha,
    tipo
  });

  // Aqui posteriormente vamos consultar o banco

  return res.json({
    mensagem: "Login realizado",
    token: "token-temporario",
    usuario: {
      email,
      tipo
    }
  });
});

export default router;