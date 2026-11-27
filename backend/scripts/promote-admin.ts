import "dotenv/config";
import prismaClient from "../src/prisma/index";

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) {
    console.error("Uso: npm run admin:promote -- email@dominio.com");
    process.exitCode = 1;
    return;
  }
  const user = await prismaClient.user.update({
    where: { email },
    data: { role: "ADMIN" },
    select: { name: true, email: true, role: true },
  });
  console.log(`Perfil atualizado: ${user.name} (${user.email}) -> ${user.role}`);
}

main().catch((error) => {
  console.error("Não foi possível promover o utilizador. Confirme se a conta existe e se a base de dados está acessível.", error);
  process.exitCode = 1;
}).finally(async () => {
  await prismaClient.$disconnect();
});
