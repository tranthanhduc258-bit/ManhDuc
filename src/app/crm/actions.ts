"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { CRM_COOKIE, checkLogin, newSession } from "@/lib/crm";
import { rateLimited } from "@/lib/guard";

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(`crm:${ip}`, 5)) return "Thử quá nhiều lần. Vui lòng đợi 1 phút.";
  if (!checkLogin(String(form.get("user") || ""), String(form.get("pass") || ""))) return "Sai ID hoặc mật khẩu.";
  const s = newSession();
  (await cookies()).set(CRM_COOKIE, s.value, { httpOnly: true, secure: true, sameSite: "strict", path: "/crm", maxAge: s.maxAge });
  redirect("/crm");
}

export async function logout() {
  (await cookies()).delete({ name: CRM_COOKIE, path: "/crm" });
  redirect("/crm");
}
