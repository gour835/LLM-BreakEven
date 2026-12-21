import { getReport } from "@/app/actions/action";
import { getAuditRun } from "@/app/actions/lead";
import { CostReportView } from "@/components/CostReportview";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Shared Cost Report — LLM-BreakEven",
  description: "View this shared LLM cost optimization and break-even report.",
  openGraph: {
    title: "Shared Cost Report — LLM-BreakEven",
    description: "View this shared LLM cost optimization and break-even report.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shared Cost Report — LLM-BreakEven",
    description: "View this shared LLM cost optimization and break-even report.",
  },
};

export default function page({ params }: { params: Promise<{ id: string }> }) {


    return (
        <Suspense fallback={<>loading share..</>}>
            <ShareReports params={params} />
        </Suspense>
    )
}

async function ShareReports({ params }: { params: Promise<{ id: string }> }) {
    await connection()
    const { id } = await params;

    const auditRunId_Response = await getAuditRun(id);
    
    if (!auditRunId_Response.success) {
        notFound();
    }
    
    const result = await getReport(auditRunId_Response.auditRunId ?? "", 'share');
    
    if (!result.success) {
        notFound();
    }

    return <CostReportView id={auditRunId_Response.auditRunId ?? ''} report={result.report} showShareButton={true} />;
}


