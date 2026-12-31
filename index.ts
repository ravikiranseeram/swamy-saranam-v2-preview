// Deploy as Supabase Edge Function: admin-manage-devotee
// Set SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY as function secrets.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const authHeader = req.headers.get("Authorization") || "";
    const caller = createClient(url, anon, { global: { headers: { Authorization: authHeader } } });
    const { data: { user }, error: userErr } = await caller.auth.getUser();
    if (userErr || !user) throw new Error("Authentication required");
    const admin = createClient(url, service);
    const { data: profile, error: pErr } = await admin.from("profiles").select("role,status").eq("id", user.id).single();
    if (pErr || profile.role !== "admin" || profile.status !== "active") throw new Error("Active admin only");
    const body = await req.json();
    if (body.action === "create_devotee") {
      const name = String(body.full_name || "").trim();
      const phone = String(body.phone || "").replace(/\D/g, "");
      const password = String(body.password || "");
      if (!name || phone.length < 10 || phone.length > 15 || password.length < 8) throw new Error("Invalid name, phone or password");
      const email = `devotee-${phone}@swamysaranam.local`;
      const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { display_name: name, mobile_number: phone } });
      if (error) throw error;
      const { error: upErr } = await admin.from("profiles").update({ display_name: name, mobile_number: phone, role: "devotee", status: "active" }).eq("id", data.user.id);
      if (upErr) throw upErr;
      await admin.from("admin_audit").insert({ admin_id: user.id, action: "create_devotee", target_user_id: data.user.id, details: { phone } });
      return new Response(JSON.stringify({ ok: true, user_id: data.user.id, login_email: email }), { headers: { ...cors, "Content-Type": "application/json" } });
    }
    if (body.action === "reset_password") {
      const phone = String(body.phone || "").replace(/\D/g, "");
      const password = String(body.new_password || "");
      if (phone.length < 10 || phone.length > 15 || password.length < 8) throw new Error("Invalid phone or password");
      const { data: p, error: findErr } = await admin.from("profiles").select("id").eq("mobile_number", phone).eq("role", "devotee").single();
      if (findErr || !p) throw new Error("Devotee not found");
      const { error } = await admin.auth.admin.updateUserById(p.id, { password });
      if (error) throw error;
      await admin.from("admin_audit").insert({ admin_id: user.id, action: "reset_devotee_password", target_user_id: p.id, details: { phone } });
      return new Response(JSON.stringify({ ok: true }), { headers: { ...cors, "Content-Type": "application/json" } });
    }
    throw new Error("Unsupported action");
  } catch (e) {
    return new Response(JSON.stringify({ error: e?.message || "Request failed" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
  }
});
