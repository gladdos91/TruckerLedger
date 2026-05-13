import { prisma } from "@/lib/prisma";

export async function getDemoCompanyId() {
  const email = "demo@truckledger.local";

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Demo Driver",
      company: {
        create: {
          name: "Demo Trucking Company"
        }
      }
    },
    include: { company: true }
  });

  if (!user.company) {
    const company = await prisma.company.create({
      data: {
        name: "Demo Trucking Company",
        ownerId: user.id
      }
    });
    return company.id;
  }

  return user.company.id;
}
