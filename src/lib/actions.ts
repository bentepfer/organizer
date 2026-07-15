"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { generateBoxCode } from "@/lib/code";

function str(formData: FormData, key: string): string {
  return (formData.get(key) as string | null)?.trim() ?? "";
}

function optionalStr(formData: FormData, key: string): string | null {
  const value = str(formData, key);
  return value.length > 0 ? value : null;
}

export async function createBox(formData: FormData) {
  const name = str(formData, "name");
  if (!name) throw new Error("Box name is required");
  const location = optionalStr(formData, "location");
  const description = optionalStr(formData, "description");

  let code = "";
  for (let attempt = 0; attempt < 5; attempt++) {
    code = generateBoxCode();
    const existing = await prisma.box.findUnique({ where: { code } });
    if (!existing) break;
  }

  const box = await prisma.box.create({
    data: { name, location, description, code },
  });

  revalidatePath("/");
  redirect(`/boxes/${box.code}`);
}

export async function updateBox(code: string, formData: FormData) {
  const name = str(formData, "name");
  if (!name) throw new Error("Box name is required");
  const location = optionalStr(formData, "location");
  const description = optionalStr(formData, "description");

  await prisma.box.update({
    where: { code },
    data: { name, location, description },
  });

  revalidatePath("/");
  revalidatePath(`/boxes/${code}`);
  redirect(`/boxes/${code}`);
}

export async function deleteBox(code: string) {
  await prisma.box.delete({ where: { code } });
  revalidatePath("/");
  redirect("/");
}

export async function createItem(boxCode: string, formData: FormData) {
  const name = str(formData, "name");
  if (!name) throw new Error("Item name is required");
  const description = optionalStr(formData, "description");
  const category = optionalStr(formData, "category");
  const quantityRaw = str(formData, "quantity");
  const quantity = quantityRaw ? Math.max(1, parseInt(quantityRaw, 10) || 1) : 1;

  const box = await prisma.box.findUnique({ where: { code: boxCode } });
  if (!box) throw new Error("Box not found");

  await prisma.item.create({
    data: { name, description, category, quantity, boxId: box.id },
  });

  revalidatePath(`/boxes/${boxCode}`);
}

export async function updateItem(
  itemId: string,
  boxCode: string,
  formData: FormData,
) {
  const name = str(formData, "name");
  if (!name) throw new Error("Item name is required");
  const description = optionalStr(formData, "description");
  const category = optionalStr(formData, "category");
  const quantityRaw = str(formData, "quantity");
  const quantity = quantityRaw ? Math.max(1, parseInt(quantityRaw, 10) || 1) : 1;

  await prisma.item.update({
    where: { id: itemId },
    data: { name, description, category, quantity },
  });

  revalidatePath(`/boxes/${boxCode}`);
}

export async function deleteItem(itemId: string, boxCode: string) {
  await prisma.item.delete({ where: { id: itemId } });
  revalidatePath(`/boxes/${boxCode}`);
}
