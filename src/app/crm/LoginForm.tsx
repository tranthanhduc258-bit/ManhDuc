"use client";
import { useActionState } from "react";
import { login } from "./actions";
import { LockIcon } from "@/components/Icons";

export default function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mx-auto max-w-sm rounded-3xl bg-white p-6 shadow-xl ring-1 ring-pg-blue/10 sm:p-8">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-pg-blue text-white">
        <LockIcon width={26} height={26} />
      </div>
      <h1 className="text-center text-2xl font-extrabold text-pg-blue">Quản trị CRM</h1>
      <p className="mb-6 mt-1 text-center text-sm text-slate-500">Chỉ dành cho người có tài khoản quản trị.</p>
      <label className="label mb-1 block font-semibold" htmlFor="crm-user">ID</label>
      <input id="crm-user" name="user" className="field mb-4" autoComplete="username" required />
      <label className="label mb-1 block font-semibold" htmlFor="crm-pass">Mật khẩu</label>
      <input id="crm-pass" name="pass" type="password" className="field" autoComplete="current-password" required />
      {error && <p className="mt-3 text-sm font-medium text-pg-red">{error}</p>}
      <button className="btn btn-red mt-6 w-full" disabled={pending}>{pending ? "Đang kiểm tra…" : "Đăng nhập"}</button>
    </form>
  );
}
