import { NextResponse } from "next/server"

/** Reports the git SHA this build was made from (NEXT_PUBLIC_GIT_SHA, set at build time). */
export async function GET() {
  return NextResponse.json({
    sha: process.env.NEXT_PUBLIC_GIT_SHA || "unknown",
    builtAt: process.env.NEXT_PUBLIC_BUILT_AT || "unknown",
  })
}
