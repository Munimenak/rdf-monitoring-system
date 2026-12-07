import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const deviceToken = process.env.DEVICE_API_TOKEN || "";

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${deviceToken}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    
    const { error } = await supabase.from("sensor_data").insert({
      device_id: body.device_id || "esp32-01",
      dirty_level: body.dirty_level,
      clean_level: body.clean_level,
      motor_status: body.motor_status,
      pump_status: body.pump_status,
      backwash_status: body.backwash_status,
      motor_current: body.motor_current,
      pump_current: body.pump_current,
      system_status: body.system_status,
    });

    if (error) throw error;

    await supabase.from("device_status").upsert({
      device_id: body.device_id || "esp32-01",
      is_online: true,
      rtc_status: body.rtc_status || "OK",
      sd_status: body.sd_status || "OK",
      last_sync: new Date().toISOString()
    }, { onConflict: 'device_id' });

    return NextResponse.json({ success: true, message: "Data received" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET() {
  const { data, error } = await supabase.from("sensor_data").select("*").order("created_at", { ascending: false }).limit(50);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
