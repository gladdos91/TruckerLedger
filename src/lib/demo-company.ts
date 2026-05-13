import { prisma } from "@/lib/prisma";

export async function getDemoCompanyId() {
  const email = "demo@truckledger.local";

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Matt Wright",
      company: {
        create: {
          name: "M Wright Logistics LLC"
        }
      }
    },
    include: { company: true }
  });

  if (!user.company) {
    const company = await prisma.company.create({
      data: {
        name: "M Wright Logistics LLC",
        ownerId: user.id
      }
    });
    return company.id;
  }

  return user.company.id;
}
