import { prisma } from './db';

export async function cleanup(cutoff: Date, id: number) {
  await prisma.auditEvent.deleteMany({ where: { createdAt: { lt: cutoff } } });
  await prisma.payment.deleteMany({ where: { id } });
}
