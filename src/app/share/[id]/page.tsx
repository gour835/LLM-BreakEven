import { getReport } from "@/app/actions/action";
import { getAuditRun } from "@/app/actions/lead";
import { CostReportView } from "@/components/CostReportview";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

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
    console.log('first')
    
    if (!auditRunId_Response.success) {
        console.log('first')
        notFound();
    }
    
    
    const result = await getReport(auditRunId_Response.auditRunId ?? "", 'share');
    
    if (!result.success) {
        console.log(result.reason);
        notFound();
    }

    return <CostReportView id={auditRunId_Response.auditRunId ?? ''} report={result.report} showShareButton={false} />;
}
